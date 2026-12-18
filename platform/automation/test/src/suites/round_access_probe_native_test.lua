-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")
local security = require("security")
local uuid = require("uuid")
local contract = require("contract")
local component = require("component")

local M = {}
local PROBE = "kickside.automation:round_access_probe"
local REGISTER = "kickside.automation:round_access_probe_native_register"
local GRANT = "kickside.component.binding:grant_subtree_func"
-- A kind that implements the component contract only: it is not driven by rounds, like a channel responder.
local NON_ROUND_KIND = "kickside.automation.round.fixture:round_source_kind"

function M.register()
    local service = assert(assert(contract.get("kickside.component:component_service")):open())
    local registered, err = service:register({impl_id = NON_ROUND_KIND})
    test.is_nil(err, tostring(err))
    return registered.component_id
end

M.run = test.run_cases(function()
    test.describe("the executor access probe on a kind that is not driven by rounds", function()
        local scope = assert(security.named_scope("wippy.security:process"))
        local function framed(name)
            local actor = security.new_actor(name .. "_" .. uuid.v7(), {security_groups = {"automation_test"}})
            return funcs.new():with_actor(actor):with_scope(scope), actor:id()
        end

        test.it("refuses an executor without access to the automation", function()
            local owner = framed("probe_owner")
            local executor = framed("probe_executor")
            local id = assert(owner:call(REGISTER, {}))
            local answer, err = executor:call(PROBE, {automation_id = id})
            test.is_nil(err, tostring(err))
            test.is_false(answer.success)
        end)

        test.it("accepts an executor that holds WRITE on the automation", function()
            local owner = framed("probe_owner")
            local executor, executor_id = framed("probe_executor")
            local id = assert(owner:call(REGISTER, {}))
            local granted, grant_err = owner:call(GRANT, {root_component_id = id,
                subject = {subject_id = executor_id, subject_type = "user"}, access_mask = component.ACCESS.READ_WRITE})
            test.is_nil(grant_err, tostring(grant_err))
            test.is_true(granted.success)
            local answer, err = executor:call(PROBE, {automation_id = id})
            test.is_nil(err, tostring(err))
            test.is_true(answer.success, tostring(answer.error and answer.error.message))
        end)
    end)
end)

return M
