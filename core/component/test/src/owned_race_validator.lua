-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Harness delete admission: the first admission of a racing child places one
-- more owned child under the same parent, between the delete's preflight walk
-- and its transaction. Later admissions pass.
local sql = require("sql")
local funcs = require("funcs")
local security = require("security")
local M = {}

function M.validate(payload: table): error?
    local db = assert(sql.get("app:db"))
    assert(db:execute("CREATE TABLE IF NOT EXISTS owned_race_done (component_id TEXT PRIMARY KEY)"))
    local done = assert(db:query("SELECT component_id FROM owned_race_done WHERE component_id=$1", { payload.component_id }))
    if done[1] then db:release(); return nil end
    assert(db:execute("INSERT INTO owned_race_done (component_id) VALUES ($1)", { payload.component_id }))
    local rows = assert(db:query([[SELECT c.parent_id, m.value AS owner FROM kickside_components c
        JOIN kickside_component_meta m ON m.component_id=c.component_id AND m.key='owner' WHERE c.component_id=$1]],
        { payload.component_id }))
    local owner = assert(db:query([[SELECT value FROM kickside_component_meta WHERE component_id=$1 AND key='owner']],
        { rows[1].parent_id }))
    db:release()
    local policy = assert(security.policy("app:test_scope_policy"))
    local producer = funcs.new():with_actor(security.new_actor(owner[1].value, {})):with_scope(security.new_scope({ policy }))
    local placed = assert(producer:call("app.component_suites.binding:register_test_child",
        { impl_id = "app:owned_child", parent_id = rows[1].parent_id, private_context = { label = "late" } }))
    if not placed.success then return errors.new({ kind = errors.INTERNAL, message = tostring(placed.error) }) end
    return nil
end

return M
