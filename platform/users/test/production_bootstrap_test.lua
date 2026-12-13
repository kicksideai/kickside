-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local env = require("fixture_env")
local guard = require("guard")

local function define_tests()
    test.describe("production bootstrap guard", function()
        test.it("requires a complete explicit pair for each production environment marker", function()
            for _, key in ipairs({"KICKSIDE_ENV", "APP_ENV", "NODE_ENV"}) do
                env.values = {ENCRYPTION_KEY = string.rep("0", 64), [key] = "production"}
                test.eq(guard.run().message, "production requires explicit bootstrap admin credentials")
                env.values.KICKSIDE_USERS_DEFAULT_ADMIN_EMAIL = "operator@example.test"
                test.eq(guard.run().message, "production requires explicit bootstrap admin credentials")
                env.values.KICKSIDE_USERS_DEFAULT_ADMIN_PASSWORD = "explicit-admin-password"
                test.eq(guard.run().status, "success")
            end
        end)

        test.it("allows credential-free bootstrap outside production", function()
            env.values = {ENCRYPTION_KEY = string.rep("0", 64)}
            test.eq(guard.run().status, "success")
        end)
    end)
end

return {run = test.run_cases(define_tests)}
