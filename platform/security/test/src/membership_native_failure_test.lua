local test = require("test")
local funcs = require("funcs")

local function define_tests()
    test.describe("membership dependency failure compatibility", function()
        for _, case in ipairs({
            {args = false, field = "change"},
            {args = {before_groups = false, after_groups = {}}, field = "before_groups"},
            {args = {before_groups = {""}, after_groups = {}}, field = "before_groups"},
            {args = {before_groups = {42}, after_groups = {}}, field = "before_groups"},
            {args = {before_groups = {}, after_groups = false}, field = "after_groups"},
            {args = {before_groups = {}, after_groups = {""}}, field = "after_groups"},
            {args = {before_groups = {}, after_groups = {42}}, field = "after_groups"},
        }) do
            test.it("retains native nonretryable membership validation for " .. case.field, function()
                local result, err = funcs.call("kickside.security.binding:classify_membership_effect", case.args)
                test.is_nil(result)
                test.is_true(errors.is(err, errors.INVALID))
                test.eq(err:retryable(), false)
                test.eq(err:details().code, "membership_change_invalid")
                test.eq(err:details().field, case.field)
            end)
        end
        test.it("rejects new internal grants and permits retention or explicit removal", function()
            local classify = "kickside.security.binding:classify_membership_effect"
            for _, id in ipairs({
                "app:catalog_private_scope", "app:catalog_service_scope", "app:catalog_internal_scope",
                "app:catalog_descriptor_restricted_scope", "app.security:ingress",
            }) do
                local result, err = funcs.call(classify, {before_groups = {}, after_groups = {id}})
                test.is_nil(result, id)
                test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
                test.eq(err:details().code, "scope_not_assignable")
                local same, same_err = funcs.call(classify, {before_groups = {id}, after_groups = {id}})
                test.is_nil(same_err)
                test.eq(same.effect, "unchanged")
                local removed, remove_err = funcs.call(classify, {before_groups = {id}, after_groups = {}})
                test.is_nil(remove_err)
                test.eq(removed.effect, "reduction")
            end
        end)
    end)
end
return {run = test.run_cases(define_tests)}
