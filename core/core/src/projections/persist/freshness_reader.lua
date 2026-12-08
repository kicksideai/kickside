-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local binding = require("thread_binding")

local M = {}
type Executor = sql.DB | sql.Transaction
type Sequence = number | string
type WakeEnabled = boolean | number | string
type Snapshot = {
    id: string,
    event_count: Sequence,
    component_id: string,
    component_incarnation: string,
    freshness_thread_incarnation: string,
    cursor_id: string?,
    generation: Sequence?,
    last_seq: Sequence?,
    status: string?,
    job_id: string?,
    job_status: string?,
    scheduled_at: string?,
    wake_enabled: WakeEnabled?,
    dispatch_requested_at: string?,
}
M.Snapshot = Snapshot

-- Read the live binding even when the addressed cursor is absent. Observation
-- checks component READ before it distinguishes an absent cursor.
function M.freshness_snapshot(db: Executor, thread_id: string, address: table, thread_alias: string?): (Snapshot?, error?)
    local component_key, binding_err, dialect = binding.component_key(db)
    if binding_err then return nil, binding_err end
    local select = "SELECT t.id,t.event_count,t.component_id,CAST(c.created_at AS TEXT) AS component_incarnation,"
        .. binding.freshness_incarnation(dialect :: string)
        .. ",live.id AS cursor_id,live.generation,live.last_seq,live.status,live.job_id"
    local id = "$1"
    local params = {thread_id}
    if thread_alias and dialect == sql.type.SQLITE then
        -- A stored SQLite text ID takes precedence over its normalized spelling.
        id = "COALESCE((SELECT id FROM kickside_thread WHERE id=$1),$2)"
        params = {thread_alias, thread_id}
    end
    local from = " FROM (SELECT id,event_count,created_at,component_id FROM kickside_thread"
        .. " WHERE id=" .. id .. " AND deleting_at IS NULL) t LEFT JOIN " .. binding.component_join(component_key :: string)
    local where = " WHERE c.component_id IS NOT NULL AND c.deleting_at IS NULL"
    local query
    local offset = #params
    if address.id then
        query = select .. ",j.status AS job_status,j.scheduled_at,j.wake_enabled,j.dispatch_requested_at" .. from
            .. " LEFT JOIN kickside_projection_cursor live ON live.id=$" .. tostring(offset + 1) .. " AND live.thread_id=t.id"
            .. " LEFT JOIN kickside_job j ON j.id=live.job_id" .. where
        params[offset + 1] = address.id
    else
        query = select .. from .. string.format([[
            LEFT JOIN kickside_projection p ON p.thread_id=t.id AND p.kind=$%d AND p.projection_key=$%d
            LEFT JOIN kickside_projection_cursor live ON live.projection_id=p.id AND live.cursor_key=$%d AND live.thread_id=t.id
        ]], offset + 1, offset + 2, offset + 3) .. where
        params[offset + 1], params[offset + 2], params[offset + 3] = address.kind, address.projection_key, address.cursor_key
    end
    local rows, err = db:query(query, params)
    if err then return nil, errors.wrap(err, "read projection freshness") end
    if type(rows) ~= "table" then
        return nil, errors.new({kind = errors.INTERNAL, message = "projection freshness read returned no rows result"})
    end
    return rows[1] :: Snapshot?, nil
end

function M.freshness_wake_needed(selected: Snapshot, target: number): boolean
    if selected.status ~= "active" or selected.job_status ~= "pending" or selected.job_id == nil
        or selected.dispatch_requested_at ~= nil
        or (tonumber(selected.last_seq) or 0) >= math.min(target, tonumber(selected.event_count) or 0)
        or not (selected.wake_enabled == true or tonumber(selected.wake_enabled) == 1) then
        return false
    end
    if not selected.scheduled_at then return true end
    local due = require("clock").parse(selected.scheduled_at)
    return due == nil or due:after(require("time").now())
end

return M
