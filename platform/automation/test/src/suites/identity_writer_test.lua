-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local identity_writer = require("identity_writer")

local root = "automation-root"
local executor = {kind = "user", id = "bot-executor"}

local function writer(allowed_root: boolean)
    local calls = {refs = {}, run_as = 0}
    local deps = {
        component = {
            list_system = function() return {{impl_id = "app:kind"}}, nil end,
            get_private_context = function() return {_portable_input = {}}, nil end,
        },
        execution_identity = {
            VERSION = 2,
            principal_of_key = function(key) return {kind = "user", id = key}, nil end,
            utc_now = function() return "2026-12-18T00:00:00Z" end,
            validate = function() return true, nil end,
            same_principal = function(a, b) return a.id == b.id end,
            actor_key = function(principal) return principal.id end,
            run_as = function()
                calls.run_as = calls.run_as + 1
                return {state = "succeeded"}, nil
            end,
        },
        references = {collect = function() return {}, nil end},
        authority = {check = function(_, _, refs)
            calls.refs[#calls.refs + 1] = refs
            if refs[1] and refs[1].kind == "component" then return allowed_root, nil end
            return true, nil
        end},
        registry = {get = function() return {meta = {}}, nil end},
        command = {identity_pending = function() return {input = {}}, nil end},
        sql = {get = function() return {release = function() end}, nil end},
        types = {db_id = function() return "app:db" end},
        support = {copy_map = function(map) local copy = {} for k, v in pairs(map) do copy[k] = v end return copy end},
    }
    return identity_writer.new(deps).write, calls
end

local args = {component_id = root, operator_id = "operator", principal = executor, request_id = "request",
    expected_identity_generation = 0, require_root_write = true}

return test.run_cases(function()
    test.describe("run-as selection needs write access to the automation itself", function()
        test.it("refuses an executor without write access to the task root and names the missing share", function()
            local write, calls = writer(false)
            local result, err = write(args)
            test.is_nil(result)
            test.is_true(errors.is(err, errors.PERMISSION_DENIED))
            test.eq(err:details().missing, "automation_write")
            test.eq(calls.refs[1][1].kind, "component")
            test.eq(calls.refs[1][1].id, root)
            test.eq(calls.refs[1][1].access, "WRITE")
            test.eq(calls.run_as, 0)
        end)
        test.it("keeps the declared checks for the operator selecting themselves", function()
            local write, calls = writer(false)
            local result, err = write({component_id = root, operator_id = "operator", principal = {kind = "user", id = "operator"},
                request_id = "request", expected_identity_generation = 0, require_root_write = true})
            test.is_nil(err)
            test.eq(result.state, "succeeded")
            test.eq(#calls.refs, 1)
            test.is_true(calls.refs[1][1] == nil or calls.refs[1][1].kind ~= "component")
        end)
        test.it("leaves a selected install alone: its root does not exist yet", function()
            local write, calls = writer(false)
            local install_args = {component_id = root, operator_id = "operator", principal = executor, request_id = "request",
                expected_identity_generation = 0}
            local result, err = write(install_args)
            test.is_nil(err)
            test.eq(result.state, "succeeded")
            test.eq(#calls.refs, 1)
        end)
        test.it("applies the selection once the executor can write to the task root", function()
            local write, calls = writer(true)
            local result, err = write(args)
            test.is_nil(err)
            test.eq(result.state, "succeeded")
            test.eq(calls.run_as, 1)
        end)
    end)
end)
