-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Harness delete admission: between the parent's walk and its transaction, its
-- owned children change. A child already being deleted finishes. The mode
-- owned_finish_mode names for the parent acts on live children: "delete"
-- deletes them to the end, "mark" only accepts their delete, "recreate" brings
-- every finished child back live under its id.
local sql = require("sql")
local contract = require("contract")
local security = require("security")
local funcs = require("funcs")
local deletion_worker = require("deletion_worker")
local M = {}

local function rows(statement: string, args: { any }): { any }
    local db = assert(sql.get("app:db"))
    local found = assert(db:query(statement, args))
    db:release()
    return found
end

local function scope(): any
    return assert(security.new_scope({ assert(security.policy("app:test_scope_policy")) }))
end

local function finish(id: string)
    for _ = 1, 10 do
        if not rows("SELECT 1 AS one FROM kickside_components WHERE component_id=$1", { id })[1] then return end
        deletion_worker.run(id)
    end
end

function M.validate(payload: table): error?
    local db = assert(sql.get("app:db"))
    assert(db:execute("CREATE TABLE IF NOT EXISTS owned_finish_mode (component_id TEXT PRIMARY KEY, mode TEXT NOT NULL)"))
    db:release()
    local chosen = rows("SELECT mode FROM owned_finish_mode WHERE component_id=$1", { payload.component_id })[1]
    local mode = chosen and chosen.mode or nil
    local owner = rows("SELECT value FROM kickside_component_meta WHERE component_id=$1 AND key='owner'", { payload.component_id })[1].value
    local children = rows([[SELECT c.component_id,c.impl_id,c.deleting_at FROM kickside_component_meta m
        JOIN kickside_components c ON c.component_id=m.component_id
        WHERE m.key='owner' AND m.value=$1 AND c.parent_id=$2]], { payload.component_id, payload.component_id })
    local actor = assert(security.new_actor(owner, {}))
    local service = assert(assert(contract.get("kickside.component:component_service")):with_actor(actor):with_scope(scope()):open())
    for _, child in ipairs(children) do
        local live = child.deleting_at == nil
        if live and (mode == "delete" or mode == "mark" or mode == "replace") then
            local accepted = assert(service:delete({ component_id = child.component_id }))
            if not accepted.success then return errors.new({ kind = errors.INTERNAL, message = tostring(accepted.error) }) end
        end
        if not live or mode == "delete" or mode == "replace" then finish(child.component_id) end
        if mode == "recreate" or (mode == "replace" and live) then
            local producer = funcs.new():with_actor(actor):with_scope(scope())
            local placed = assert(producer:call("app.component_suites.binding:register_test_child", { component_id = child.component_id,
                impl_id = child.impl_id, parent_id = payload.component_id, private_context = { label = "again" } }))
            if not placed.success then return errors.new({ kind = errors.INTERNAL, message = tostring(placed.error) }) end
        end
    end
    return nil
end

return M
