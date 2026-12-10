-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Runs in the first suite, before any case writes the env file, so reads fall
-- through to the static defaults exactly as on a quickstart instance.
local test = require("test")
local funcs = require("funcs")
local http_client = require("http_client")
local registry = require("registry")
local system = require("system")

local STATIC_URL = "http://localhost:8085"

local function base()
    local gateway = assert(system.supervisor.state("app:gateway"))
    return "http://127.0.0.1:" .. assert(tostring(gateway.details):match(":(%d+)$"))
end

return {run = test.run_cases(function()
    test.describe("PUBLIC_API_URL from static defaults", function()
        test.it("is read by first-run and by the application alike", function()
            local original = assert(registry.current_version())
            test.eq(assert(funcs.call("app:app_public_url")), STATIC_URL)
            local entry = assert(registry.get("app:setup_listener"))
            local changes = assert(registry.snapshot()):changes()
            entry.data.addr = "127.0.0.1:19131"
            changes:update({id = entry.id, kind = entry.kind, meta = entry.meta, data = entry.data})
            assert(changes:apply())
            local result = assert(funcs.call("kickside.first-run:ready_line"))
            test.eq(result.status, "success")
            local page = assert(http_client.get(base() .. "/setup", {timeout = "10s"}))
            test.is_true(page.body:find('var MODE = "local"', 1, true) ~= nil)
            test.eq(assert(funcs.call("app:app_public_url")), STATIC_URL)
            assert(registry.apply_version(original))
        end)
    end)
end)}
