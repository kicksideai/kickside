-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Harness delete admission: while the parent's delete is admitted, each child
-- it owns finishes deleting. A child already being deleted completes its job; a
-- live child is deleted by the parent's owner and completes. Between the
-- parent's walk and its transaction its owned children leave.
local sql = require("sql")
local contract = require("contract")
local security = require("security")
local deletion_worker = require("deletion_worker")
local M = {}

local function rows(statement: string, args: { any }): { any }
    local db = assert(sql.get("app:db"))
    local found = assert(db:query(statement, args))
    db:release()
    return found
end

function M.validate(payload: table): error?
    local owner = rows("SELECT value FROM kickside_component_meta WHERE component_id=$1 AND key='owner'", { payload.component_id })[1]
    local children = rows([[SELECT c.component_id,c.deleting_at FROM kickside_component_meta m
        JOIN kickside_components c ON c.component_id=m.component_id
        WHERE m.key='owner' AND m.value=$1 AND c.parent_id=$2]], { payload.component_id, payload.component_id })
    for _, child in ipairs(children) do
        if child.deleting_at == nil then
            local policy = assert(security.policy("app:test_scope_policy"))
            local service = assert(assert(contract.get("kickside.component:component_service"))
                :with_actor(assert(security.new_actor(owner.value, {}))):with_scope(assert(security.new_scope({ policy }))):open())
            local accepted = assert(service:delete({ component_id = child.component_id }))
            if not accepted.success then return errors.new({ kind = errors.INTERNAL, message = tostring(accepted.error) }) end
        end
        for _ = 1, 10 do
            if not rows("SELECT 1 AS one FROM kickside_components WHERE component_id=$1", { child.component_id })[1] then break end
            deletion_worker.run(child.component_id)
        end
    end
    return nil
end

return M
