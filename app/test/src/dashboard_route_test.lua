-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")

return { run = test.run_cases(function()
    test.describe("Dashboard direct URL", function()
        test.it("registers a GET alias with the facade web router", function()
            local endpoint, err = registry.get("app.routes:dashboard.endpoint")
            test.is_nil(err, tostring(err))
            test.eq(endpoint.kind, "http.endpoint")
            test.eq(endpoint.meta.router, "wippy.facade:web_router")
            test.eq(endpoint.data.path, "/dashboard")
            test.eq(endpoint.data.method, "GET")
        end)
    end)
end) }
