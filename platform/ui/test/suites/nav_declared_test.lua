-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local nav = require("nav_declared_subject")
local fixture = require("nav_declared_fixture")

local function define_tests()
    test.describe("GET /nav/list declared entries", function()
        test.it("serves every declared entry once while the registry binding is unanswered", function()
            fixture.reset({
                items = {{id = "app:system", title = "System", path = "/system", route_name = "system", category = "admin"}},
                categories = {{key = "admin", title = "Administration"}},
            }, nil)
            nav.handler()
            test.eq(fixture.status, 200)
            test.eq(#fixture.body.items, 1)
            test.eq(fixture.body.items[1].path, "/system")
            test.eq(fixture.body.items[1].source, "declared")
            test.eq(fixture.body.categories[1].label, "Administration")
            test.eq(#fixture.opened, 0)
        end)

        test.it("answers with an error when the declared entries cannot be read", function()
            fixture.reset(nil, errors.new({kind = errors.UNAVAILABLE, retryable = true, message = "registry unavailable"}))
            nav.handler()
            test.eq(fixture.status, 503)
            test.is_false(fixture.body.success)
            test.eq(fixture.body.error, "nav_unavailable")
            test.is_nil(fixture.body.items)
        end)
    end)
end

return {run = test.run_cases(define_tests)}
