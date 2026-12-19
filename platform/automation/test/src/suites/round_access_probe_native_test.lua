-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")
local security = require("security")
local uuid = require("uuid")
local contract = require("contract")
local component = require("component")
local deletion_worker = require("deletion_worker")

local M = {}
local PROBE = "kickside.automation:round_access_probe"
local REGISTER = "kickside.automation:round_access_probe_native_register"
local REMOVE = "kickside.automation:round_access_probe_native_remove"
local GRANT = "kickside.component.binding:grant_subtree_func"
-- A kind that implements the component contract only: it is not driven by rounds, like a channel responder.
local NON_ROUND_KIND = "kickside.automation.round.fixture:round_source_kind"
local ROUND_KIND = "kickside.automation.round.fixture:kind"

function M.register(args)
    local service = assert(assert(contract.get("kickside.component:component_service")):open())
    local registered, err = service:register({impl_id = args and args.impl_id or NON_ROUND_KIND})
    test.is_nil(err, tostring(err))
    return registered.component_id
end

function M.remove(args)
    local service = assert(assert(contract.get("kickside.component:component_service")):open())
    local deleted, err = service:delete({component_id = args.component_id})
    test.is_nil(err, tostring(err))
    test.is_true(deleted.success, tostring(deleted.error))
    if deleted.job_id then
        local finished, finish_err = deletion_worker.run(args.component_id)
        test.is_nil(finish_err, tostring(finish_err))
        test.is_true(finished.deleted)
    end
end

M.run = test.run_cases(function()
    test.describe("the executor access probe on a kind that is not driven by rounds", function()
        local scope = assert(security.named_scope("wippy.security:process"))
        local function framed(name, policy)
            local actor = security.new_actor(name .. "_" .. uuid.v7(), {security_groups = {"automation_test"}})
            local framed_scope = scope
            if policy then framed_scope = assert(security.new_scope({assert(security.policy(policy))})) end
            return funcs.new():with_actor(actor):with_scope(framed_scope), actor:id()
        end

        for _, case in ipairs({{name = "not driven by rounds", kind = NON_ROUND_KIND}, {name = "driven by rounds", kind = ROUND_KIND}}) do
            test.it("refuses an executor without access to an automation " .. case.name, function()
                local owner = framed("probe_owner")
                local executor = framed("probe_executor")
                local id = assert(owner:call(REGISTER, {impl_id = case.kind}))
                local answer, err = executor:call(PROBE, {automation_id = id})
                test.is_nil(err, tostring(err))
                test.is_false(answer.success)
                local _, remove_err = owner:call(REMOVE, {component_id = id})
                test.is_nil(remove_err, tostring(remove_err))
            end)
        end

        for _, case in ipairs({{name = "not driven by rounds", kind = NON_ROUND_KIND}, {name = "driven by rounds", kind = ROUND_KIND}}) do
            test.it("accepts an executor that holds WRITE on an automation " .. case.name, function()
                local owner = framed("probe_owner")
                local executor, executor_id = framed("probe_executor")
                local id = assert(owner:call(REGISTER, {impl_id = case.kind}))
                local granted, grant_err = owner:call(GRANT, {root_component_id = id,
                    subject = {subject_id = executor_id, subject_type = "user"}, access_mask = component.ACCESS.READ_WRITE})
                test.is_nil(grant_err, tostring(grant_err))
                test.is_true(granted.success)
                local answer, err = executor:call(PROBE, {automation_id = id})
                test.is_nil(err, tostring(err))
                test.is_true(answer.success, tostring(answer.error and answer.error.message))
                local _, remove_err = owner:call(REMOVE, {component_id = id})
                test.is_nil(remove_err, tostring(remove_err))
            end)
        end
        for _, case in ipairs({
            {name = "accepts an executor that cannot read the runtime configuration on a kind not driven by rounds",
                kind = NON_ROUND_KIND, runs = true},
            {name = "refuses an executor that cannot read the runtime configuration on a kind driven by rounds",
                kind = ROUND_KIND, runs = false},
        }) do
            test.it(case.name, function()
                local owner = framed("probe_owner")
                local executor, executor_id = framed("probe_executor", "kickside.automation:probe_config_blind_open")
                local id = assert(owner:call(REGISTER, {impl_id = case.kind}))
                local granted, grant_err = owner:call(GRANT, {root_component_id = id,
                    subject = {subject_id = executor_id, subject_type = "user"}, access_mask = component.ACCESS.READ_WRITE})
                test.is_nil(grant_err, tostring(grant_err))
                test.is_true(granted.success)
                local answer, err = executor:call(PROBE, {automation_id = id})
                test.is_nil(err, tostring(err))
                test.eq(answer.success, case.runs, tostring(answer.error and answer.error.message))
                local _, remove_err = owner:call(REMOVE, {component_id = id})
                test.is_nil(remove_err, tostring(remove_err))
            end)
        end
    end)
end)

return M
