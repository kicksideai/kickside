-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local provision = require("provision")
local security = require("security")
local sql = require("sql")

local M = {}

function M.register(input)
    local components = assert(assert(contract.get("kickside.component:component_service")):open())
    return components:register(input)
end

function M.converge(input)
    local report = {}
    local actor = assert(security.new_actor("system:lifecycle", {system = true}))
    local scope = assert(security.named_scope("wippy.security:process"))
    local continuation
    repeat
        local summary, err = provision.converge(actor, scope, continuation)
        assert(summary and not err, tostring(err))
        for _, skip in ipairs(summary.skipped) do
            if skip.component_id == input.component_id then report.refusal = skip.reason end
        end
        continuation = summary.continuation
    until not continuation
    local db = assert(sql.get("app:db"))
    local threads, err = db:query("SELECT id FROM kickside_thread WHERE id=$1", {input.component_id})
    assert(select(2, db:release()) == nil)
    assert(threads, tostring(err))
    report.has_thread = #threads == 1
    return report
end

return M
