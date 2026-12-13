-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local env = require("env")
local funcs = require("funcs")
local guard = require("guard")

local KEY = string.rep("0", 64)

local function define_tests()
    test.describe("production bootstrap guard", function()
        test.before_each(function()
            funcs.status, funcs.failure = nil, errors.new({kind = errors.INTERNAL, message = "no such table: app_bootstrap"})
        end)

        test.it("requires a complete explicit pair for each production marker before Users has an administrator", function()
            for _, key in ipairs({"KICKSIDE_ENV", "APP_ENV", "NODE_ENV"}) do
                for _, state in ipairs({"unreadable", "pending"}) do
                    if state == "pending" then funcs.status, funcs.failure = {state = "pending"}, nil end
                    env.values = {ENCRYPTION_KEY = KEY, [key] = "production"}
                    test.eq(guard.run().message, "production requires explicit bootstrap admin credentials", key .. " " .. state)
                    env.values.KICKSIDE_USERS_DEFAULT_ADMIN_EMAIL = "operator@example.test"
                    test.eq(guard.run().message, "production requires explicit bootstrap admin credentials", key .. " " .. state)
                    env.values.KICKSIDE_USERS_DEFAULT_ADMIN_PASSWORD = "explicit-admin-password"
                    test.eq(guard.run().status, "success", key .. " " .. state)
                end
            end
        end)

        test.it("starts a sealed production instance without bootstrap credentials", function()
            funcs.status, funcs.failure = {state = "sealed"}, nil
            env.values = {ENCRYPTION_KEY = KEY, KICKSIDE_ENV = "production"}
            test.eq(guard.run().status, "success")
        end)

        test.it("allows credential-free bootstrap outside production", function()
            env.values = {ENCRYPTION_KEY = KEY}
            test.eq(guard.run().status, "success")
        end)
    end)
end

return {run = test.run_cases(define_tests)}
