-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Users owns cleanup of expired handoff nonces, expired auth tokens, and
-- expired orphaned session index rows. Legitimate durable records (app_users,
-- app_user_groups, app_user_bot_audit, active non-expired sessions/tokens,
-- and non-expiring expires_at IS NULL sessions) are strictly preserved.
local sql = require("sql")
local time = require("time")
local support = require("user_repo_support")

local M = {}
local BATCH = 500

local function affected_count(result: any, label: string): (integer?, error?)
    if type(result) ~= "table" and type(result) ~= "userdata" then
        return nil, (errors.new({ message = label .. " returned invalid exec metadata",
            kind = errors.INTERNAL, retryable = true }) :: error)
    end
    local n = tonumber((result :: any).rows_affected)
    if n == nil or n ~= n or n < 0 or math.floor(n) ~= n then
        return nil, (errors.new({ message = label .. " returned invalid rows_affected: " .. tostring((result :: any).rows_affected),
            kind = errors.INTERNAL, retryable = true }) :: error)
    end
    return math.floor(n) :: integer, nil
end

local function parse_rfc3339_ms(raw: any, label: string): (integer?, error?)
    if type(raw) ~= "string" or raw == "" then
        return nil, (errors.new({ message = label .. " returned invalid timestamp",
            kind = errors.INTERNAL, retryable = false }) :: error)
    end
    local parsed, err = time.parse(time.RFC3339, raw)
    if err or not parsed then
        return nil, (errors.new({ message = label .. " timestamp parse failed: " .. tostring(err),
            kind = errors.INTERNAL, retryable = false }) :: error)
    end
    return math.floor(parsed:unix_nano() / 1000000) :: integer, nil
end

local function min_deadline(left: integer?, right: integer?): integer?
    if left == nil then return right end
    if right == nil then return left end
    return math.min(left, right)
end

local function prune_handoff_nonces(db: any, now_unix: integer, limit: integer): (integer?, boolean, integer?, error?)
    local result, err = db:execute([[DELETE FROM app_user_handoff_nonces WHERE nonce IN (
        SELECT nonce FROM app_user_handoff_nonces WHERE expires_at <= $1 ORDER BY expires_at, nonce LIMIT $2
    ) AND expires_at <= $1]], { now_unix, limit })
    if err then
        return nil, false, nil, errors.wrap(err, "failed to prune expired handoff nonces")
    end
    local deleted, count_err = affected_count(result, "handoff nonce prune")
    if count_err then return nil, false, nil, count_err end
    local next_rows, next_err = db:query([[SELECT expires_at FROM app_user_handoff_nonces
        WHERE expires_at > $1 ORDER BY expires_at, nonce LIMIT 1]], { now_unix })
    if next_err or type(next_rows) ~= "table" then
        return nil, false, nil, errors.wrap(next_err or "no rows", "failed to read next handoff nonce deadline")
    end
    local deadline_ms: integer? = nil
    if next_rows[1] then
        local exp = tonumber(next_rows[1].expires_at)
        if exp == nil or exp ~= exp then
            return nil, false, nil, (errors.new({ message = "handoff nonce deadline is invalid",
                kind = errors.INTERNAL, retryable = false }) :: error)
        end
        deadline_ms = math.floor(exp * 1000) :: integer
    end
    return deleted :: integer, (deleted :: integer) >= limit, deadline_ms, nil
end

-- Prune expired auth tokens first (cascading to kickside_user_sessions via FK on
-- PostgreSQL and trigger on SQLite) so a live bearer token is never detached from
-- its session-index row, then clean any orphaned expired session rows by parsing
-- every RFC3339 timestamp explicitly (never relying on raw string order across
-- timezone offsets or malformed strings).
local function prune_expired_sessions(
    db: any,
    dbtype: string,
    now_unix: integer,
    now_ms: integer,
    limit: integer
): (integer?, boolean, integer?, error?)
    local tok_deleted: integer = 0
    local tok_deadline_ms: integer? = nil
    if dbtype == sql.type.POSTGRES then
        -- Use one consistent millisecond-precision UTC cutoff across both DELETE
        -- and next-deadline SELECT so mid-second expiries never produce an elapsed deadline.
        local tok_res, tok_err = db:execute([[DELETE FROM kickside_user_auth_tokens WHERE token_key IN (
            SELECT token_key FROM kickside_user_auth_tokens
            WHERE expires_at IS NOT NULL AND expires_at <= (to_timestamp($1 / 1000.0) AT TIME ZONE 'UTC')
            ORDER BY expires_at, token_key LIMIT $2
        ) AND expires_at IS NOT NULL AND expires_at <= (to_timestamp($1 / 1000.0) AT TIME ZONE 'UTC')]], { now_ms, limit })
        if tok_err then
            return nil, false, nil, errors.wrap(tok_err, "failed to prune expired user auth tokens")
        end
        local cnt, cnt_err = affected_count(tok_res, "user auth token prune")
        if cnt_err then return nil, false, nil, cnt_err end
        tok_deleted = cnt :: integer

        local tok_next, tok_next_err = db:query([[SELECT CEIL(EXTRACT(EPOCH FROM expires_at) * 1000.0)::bigint AS exp_ms
            FROM kickside_user_auth_tokens
            WHERE expires_at IS NOT NULL AND expires_at > (to_timestamp($1 / 1000.0) AT TIME ZONE 'UTC')
            ORDER BY expires_at, token_key LIMIT 1]], { now_ms })
        if tok_next_err or type(tok_next) ~= "table" then
            return nil, false, nil, errors.wrap(tok_next_err or "no rows", "failed to read next user auth token deadline")
        end
        if tok_next[1] then
            local exp_ms = tonumber(tok_next[1].exp_ms)
            if exp_ms == nil or exp_ms ~= exp_ms then
                return nil, false, nil, (errors.new({ message = "user auth token deadline is invalid",
                    kind = errors.INTERNAL, retryable = false }) :: error)
            end
            tok_deadline_ms = math.floor(exp_ms) :: integer
        end
    else
        local tok_res, tok_err = db:execute([[DELETE FROM kickside_user_auth_tokens WHERE token_key IN (
            SELECT token_key FROM kickside_user_auth_tokens
            WHERE expires_at IS NOT NULL AND expires_at <= $1
            ORDER BY expires_at, token_key LIMIT $2
        ) AND expires_at IS NOT NULL AND expires_at <= $1]], { now_unix, limit })
        if tok_err then
            return nil, false, nil, errors.wrap(tok_err, "failed to prune expired user auth tokens")
        end
        local cnt, cnt_err = affected_count(tok_res, "user auth token prune")
        if cnt_err then return nil, false, nil, cnt_err end
        tok_deleted = cnt :: integer

        local tok_next, tok_next_err = db:query([[SELECT expires_at FROM kickside_user_auth_tokens
            WHERE expires_at IS NOT NULL AND expires_at > $1
            ORDER BY expires_at, token_key LIMIT 1]], { now_unix })
        if tok_next_err or type(tok_next) ~= "table" then
            return nil, false, nil, errors.wrap(tok_next_err or "no rows", "failed to read next user auth token deadline")
        end
        if tok_next[1] then
            local exp_u = tonumber(tok_next[1].expires_at)
            if exp_u == nil or exp_u ~= exp_u then
                return nil, false, nil, (errors.new({ message = "user auth token deadline is invalid",
                    kind = errors.INTERNAL, retryable = false }) :: error)
            end
            tok_deadline_ms = math.floor(exp_u * 1000) :: integer
        end
    end

    -- Walk orphaned session rows (no surviving parent auth token) with keyset
    -- pagination so future-dated orphans in early pages never starve expired rows
    -- in later pages. Parse every RFC3339 timestamp explicitly before deleting or scheduling.
    local sess_deleted: integer = 0
    local sess_more = false
    local sess_deadline_ms: integer? = nil
    local after_key: string? = nil
    while true do
        local orphan_rows: any
        local orphan_err: any
        if after_key == nil then
            orphan_rows, orphan_err = db:query([[SELECT s.token_key, s.expires_at
                FROM kickside_user_sessions s
                WHERE s.expires_at IS NOT NULL AND s.expires_at <> ''
                  AND NOT EXISTS (SELECT 1 FROM kickside_user_auth_tokens t WHERE t.token_key = s.token_key)
                ORDER BY s.token_key LIMIT $1]], { limit })
        else
            orphan_rows, orphan_err = db:query([[SELECT s.token_key, s.expires_at
                FROM kickside_user_sessions s
                WHERE s.token_key > $1
                  AND s.expires_at IS NOT NULL AND s.expires_at <> ''
                  AND NOT EXISTS (SELECT 1 FROM kickside_user_auth_tokens t WHERE t.token_key = s.token_key)
                ORDER BY s.token_key LIMIT $2]], { after_key, limit })
        end
        if orphan_err or type(orphan_rows) ~= "table" then
            return nil, false, nil, errors.wrap(orphan_err or "no rows", "failed to inspect orphaned user sessions")
        end
        local page = orphan_rows :: { table }
        if #page == 0 then break end
        for _, row in ipairs(page) do
            after_key = tostring(row.token_key)
            local exp_ms, parse_err = parse_rfc3339_ms(row.expires_at, "orphaned user session")
            if parse_err then return nil, false, nil, parse_err end
            if (exp_ms :: integer) <= now_ms then
                if sess_deleted >= limit then
                    sess_more = true
                    break
                end
                local del_res, del_err = db:execute([[DELETE FROM kickside_user_sessions
                    WHERE token_key = $1 AND expires_at = $2
                      AND NOT EXISTS (SELECT 1 FROM kickside_user_auth_tokens t WHERE t.token_key = kickside_user_sessions.token_key)]],
                    { row.token_key, row.expires_at })
                if del_err then
                    return nil, false, nil, errors.wrap(del_err, "failed to prune expired orphaned user session")
                end
                local cnt, cnt_err = affected_count(del_res, "orphaned user session prune")
                if cnt_err then return nil, false, nil, cnt_err end
                sess_deleted = sess_deleted + (cnt :: integer)
            else
                sess_deadline_ms = min_deadline(sess_deadline_ms, exp_ms)
            end
        end
        if sess_more or #page < limit then break end
    end

    local total = tok_deleted + sess_deleted
    return total :: integer, (tok_deleted >= limit or sess_more or sess_deleted >= limit),
        min_deadline(tok_deadline_ms, sess_deadline_ms), nil
end

function M.run(input: table?): any
    local change = type(input) == "table" and input.change or nil
    if type(change) == "table" and change.kind == "lease_released" then
        return { success = true, deleted = 0 }
    end
    local db, db_err = support.get_db()
    if db_err or not db then
        return { success = false, error = db_err or errors.new({
            message = "Users retention database unavailable", kind = errors.UNAVAILABLE, retryable = true }) }
    end
    local dbtype, type_err = db:type()
    if type_err or not dbtype then
        db:release()
        return { success = false, error = type_err or errors.new({
            message = "Users retention database dialect unavailable", kind = errors.INTERNAL, retryable = true }) }
    end
    local now = time.now():utc()
    local now_unix = math.floor(now:unix()) :: integer
    local now_ms = math.floor(now:unix_nano() / 1000000) :: integer
    local nonces, nonces_more, nonce_deadline, nonce_err = prune_handoff_nonces(db, now_unix, BATCH)
    if nonce_err then
        db:release()
        return { success = false, error = nonce_err }
    end
    local sessions, sessions_more, session_deadline, session_err =
        prune_expired_sessions(db, tostring(dbtype), now_unix, now_ms, BATCH)
    db:release()
    if session_err then
        return { success = false, error = session_err }
    end
    return {
        success = true,
        deleted = (nonces :: integer) + (sessions :: integer),
        nonces_deleted = nonces,
        sessions_deleted = sessions,
        needs_continue = nonces_more or sessions_more,
        deadline_ms = min_deadline(nonce_deadline, session_deadline),
    }
end

return M
