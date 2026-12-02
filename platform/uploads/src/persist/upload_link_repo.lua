-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
--
-- Uploads owns the relation ledger for cross-module content published from an
-- upload.  It is not a general reference API: a caller may reserve only an
-- upload it owns, and deletion sees a relation only after it has fenced that
-- upload.  `link_id` is the opaque capability passed to the consumer's narrow
-- delete handler; target fields are immutable once reserved.
local sql = require("sql")
local time = require("time")
local uuid = require("uuid")
local resources = require("uploads_resources")

local M = {}

local function invalid(message: string): error
    return errors.new({kind = errors.INVALID, retryable = false, message = message})
end

local function unavailable(message: string): error
    return errors.new({kind = errors.UNAVAILABLE, retryable = true, message = message})
end

local function nonempty(value: any, label: string): (string?, error?)
    if type(value) ~= "string" or value == "" then return nil, invalid(label .. " is required") end
    return value, nil
end

local function expected_head(value: any): (integer?, error?)
    if type(value) ~= "number" or value < 0 or value ~= math.floor(value) then
        return nil, invalid("expected_head must be a non-negative integer")
    end
    return value :: integer, nil
end

local function now(): string
    return time.now():utc():format_rfc3339()
end

local function lock_suffix(db: any): string
    return db:type() == sql.type.POSTGRES and " FOR UPDATE" or ""
end

local function rollback(db: any, tx: any, err: any): (nil, any)
    local _, rollback_err = tx:rollback()
    db:release()
    return nil, rollback_err or err
end

-- Reserve before the consumer appends its source event. Both this path and
-- fence_delete serialize on the same upload row, so either the reservation is
-- committed before deletion can enumerate it, or deletion wins and refuses it.
function M.reserve(upload_id: any, owner_id: any, consumer: any, target_id: any,
        external_id: any, external_version: any, head: any): (any?, any?)
    local source, source_err = nonempty(upload_id, "upload_id")
    if source_err then return nil, source_err end
    local owner, owner_err = nonempty(owner_id, "owner_id")
    if owner_err then return nil, owner_err end
    local kind, kind_err = nonempty(consumer, "consumer")
    if kind_err then return nil, kind_err end
    local target, target_err = nonempty(target_id, "target_id")
    if target_err then return nil, target_err end
    local external, external_err = nonempty(external_id, "external_id")
    if external_err then return nil, external_err end
    local version, version_err = nonempty(external_version, "external_version")
    if version_err then return nil, version_err end
    local guard, guard_err = expected_head(head)
    if guard_err then return nil, guard_err end

    local db, db_err = resources.get_db()
    if db_err or not db then return nil, unavailable("upload link storage unavailable: " .. tostring(db_err)) end
    local tx, begin_err = db:begin()
    if begin_err or not tx then db:release(); return nil, unavailable("could not begin upload link reservation: " .. tostring(begin_err)) end
    -- This row lock is paired with fence_delete. INSERT ... SELECT under READ
    -- COMMITTED is not enough: a concurrent fence can otherwise pass its
    -- predicate while the reservation is still invisible to deletion.
    local upload_rows, lock_err = tx:query("SELECT uuid, delete_fence FROM kickside_uploads WHERE uuid=$1 AND actor_id=$2"
        .. lock_suffix(db), {source, owner})
    if lock_err then return rollback(db, tx, unavailable("could not lock upload link source: " .. tostring(lock_err))) end
    if not upload_rows or not upload_rows[1] or tonumber(upload_rows[1].delete_fence) ~= 0 then
        return rollback(db, tx, errors.new({kind = errors.CONFLICT, retryable = false,
            message = "upload is unavailable for a new linked publication"}))
    end
    local existing, existing_err = tx:query([[SELECT link_id, state, expected_head FROM kickside_upload_links
        WHERE upload_id=$1 AND consumer=$2 AND target_id=$3 AND external_id=$4 AND external_version=$5]],
        {source, kind, target, external, version})
    if existing_err then return rollback(db, tx, unavailable("could not read upload link reservation: " .. tostring(existing_err))) end
    if existing and existing[1] then
        local _, commit_err = tx:commit(); db:release()
        if commit_err then return nil, unavailable("could not commit upload link reservation: " .. tostring(commit_err)) end
        local row = existing[1]
        return {link_id = row.link_id, upload_id = source, consumer = kind, target_id = target,
            external_id = external, external_version = version, expected_head = tonumber(row.expected_head), state = row.state}, nil
    end
    local link_id = uuid.v7()
    local result, insert_err = tx:execute([[INSERT INTO kickside_upload_links
        (link_id, upload_id, consumer, target_id, external_id, external_version, expected_head, state, created_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending', $8)]],
        {link_id, source, kind, target, external, version, guard, now()})
    if insert_err or not result or tonumber(result.rows_affected) ~= 1 then
        return rollback(db, tx, unavailable("could not reserve upload link: " .. tostring(insert_err or "insert returned no row")))
    end
    local _, commit_err = tx:commit(); db:release()
    if commit_err then return nil, unavailable("could not commit upload link reservation: " .. tostring(commit_err)) end
    return {link_id = link_id, upload_id = source, consumer = kind, target_id = target,
        external_id = external, external_version = version, expected_head = guard, state = "pending"}, nil
end

-- Marking is a separate, idempotent acknowledgement because the consumer's
-- event append is necessarily in its own database. A crash between append and
-- this acknowledgement remains safe: deletion still retains the opaque link.
function M.mark_published(link_id: any, upload_id: any, owner_id: any): (boolean?, any?)
    local id, id_err = nonempty(link_id, "link_id")
    if id_err then return nil, id_err end
    local source, source_err = nonempty(upload_id, "upload_id")
    if source_err then return nil, source_err end
    local owner, owner_err = nonempty(owner_id, "owner_id")
    if owner_err then return nil, owner_err end
    local db, db_err = resources.get_db()
    if db_err or not db then return nil, unavailable("upload link storage unavailable: " .. tostring(db_err)) end
    local result, update_err = db:execute([[UPDATE kickside_upload_links SET state='published'
        WHERE link_id=$1 AND upload_id=$2
          AND EXISTS (SELECT 1 FROM kickside_uploads WHERE uuid=$2 AND actor_id=$3)]], {id, source, owner})
    db:release()
    if update_err then return nil, unavailable("could not mark upload link published: " .. tostring(update_err)) end
    return result and tonumber(result.rows_affected) == 1 or false, nil
end

-- The producer re-reads only its own exact reservation before it uses the
-- stored head as a Core CAS precondition.  A caller cannot manufacture a link:
-- the source owner, consumer, destination and immutable external tuple all
-- have to match one Uploads-owned row, and a deletion fence refuses new work.
function M.get_for_publish(link_id: any, upload_id: any, owner_id: any, consumer: any,
        target_id: any, external_id: any, external_version: any): (any?, any?)
    local id, id_err = nonempty(link_id, "link_id")
    if id_err then return nil, id_err end
    local source, source_err = nonempty(upload_id, "upload_id")
    if source_err then return nil, source_err end
    local owner, owner_err = nonempty(owner_id, "owner_id")
    if owner_err then return nil, owner_err end
    local kind, kind_err = nonempty(consumer, "consumer")
    if kind_err then return nil, kind_err end
    local target, target_err = nonempty(target_id, "target_id")
    if target_err then return nil, target_err end
    local external, external_err = nonempty(external_id, "external_id")
    if external_err then return nil, external_err end
    local version, version_err = nonempty(external_version, "external_version")
    if version_err then return nil, version_err end
    local db, db_err = resources.get_db()
    if db_err or not db then return nil, unavailable("upload link storage unavailable: " .. tostring(db_err)) end
    local rows, query_err = db:query([[SELECT l.link_id, l.upload_id, l.consumer, l.target_id,
        l.external_id, l.external_version, l.expected_head, l.state
        FROM kickside_upload_links l
        JOIN kickside_uploads u ON u.uuid = l.upload_id
        WHERE l.link_id=$1 AND l.upload_id=$2 AND u.actor_id=$3 AND u.delete_fence=0
          AND l.consumer=$4 AND l.target_id=$5 AND l.external_id=$6 AND l.external_version=$7]],
        {id, source, owner, kind, target, external, version})
    db:release()
    if query_err then return nil, unavailable("could not validate upload link publication: " .. tostring(query_err)) end
    if not rows or not rows[1] then
        return nil, errors.new({kind = errors.CONFLICT, retryable = false,
            message = "upload link is no longer eligible for publication"})
    end
    return rows[1], nil
end

-- The maintenance delete consumer receives only this opaque ID.  It cannot
-- select a target or external document: those values are returned solely from
-- a relation whose source has already won Uploads' deletion fence.
function M.get_fenced(link_id: any): (any?, any?)
    local id, id_err = nonempty(link_id, "link_id")
    if id_err then return nil, id_err end
    local db, db_err = resources.get_db()
    if db_err or not db then return nil, unavailable("upload link storage unavailable: " .. tostring(db_err)) end
    local rows, query_err = db:query([[SELECT l.link_id, l.upload_id, l.consumer, l.target_id,
        l.external_id, l.external_version, l.expected_head, l.state
        FROM kickside_upload_links l
        JOIN kickside_uploads u ON u.uuid = l.upload_id
        WHERE l.link_id=$1 AND u.delete_fence=1]], {id})
    db:release()
    if query_err then return nil, unavailable("could not resolve fenced upload link: " .. tostring(query_err)) end
    return rows and rows[1] or nil, nil
end

-- A reservation can be released only while still pending. A consumer that has
-- committed a publication must acknowledge it, never delete its proof.
function M.release(link_id: any, upload_id: any, owner_id: any): (boolean?, any?)
    local id, id_err = nonempty(link_id, "link_id")
    if id_err then return nil, id_err end
    local source, source_err = nonempty(upload_id, "upload_id")
    if source_err then return nil, source_err end
    local owner, owner_err = nonempty(owner_id, "owner_id")
    if owner_err then return nil, owner_err end
    local db, db_err = resources.get_db()
    if db_err or not db then return nil, unavailable("upload link storage unavailable: " .. tostring(db_err)) end
    local result, delete_err = db:execute([[DELETE FROM kickside_upload_links
        WHERE link_id = $1 AND upload_id = $2 AND state = 'pending'
          AND EXISTS (SELECT 1 FROM kickside_uploads WHERE uuid = $2 AND actor_id = $3)]], {id, source, owner})
    db:release()
    if delete_err then return nil, unavailable("could not release upload link: " .. tostring(delete_err)) end
    return result and tonumber(result.rows_affected) == 1 or false, nil
end

-- Deletion consumers may resolve a relation only through a source already
-- fenced by Uploads.  This is intentionally not a public lookup by target.
function M.list_fenced(upload_id: any): ({any}?, any?)
    local source, source_err = nonempty(upload_id, "upload_id")
    if source_err then return nil, source_err end
    local db, db_err = resources.get_db()
    if db_err or not db then return nil, unavailable("upload link storage unavailable: " .. tostring(db_err)) end
    local rows, query_err = db:query([[SELECT l.link_id, l.upload_id, l.consumer, l.target_id,
        l.external_id, l.external_version, l.expected_head, l.state
        FROM kickside_upload_links l
        JOIN kickside_uploads u ON u.uuid = l.upload_id
        WHERE l.upload_id = $1 AND u.delete_fence = 1
        ORDER BY l.link_id]], {source})
    db:release()
    if query_err then return nil, unavailable("could not read fenced upload links: " .. tostring(query_err)) end
    return rows or {}, nil
end

return M
