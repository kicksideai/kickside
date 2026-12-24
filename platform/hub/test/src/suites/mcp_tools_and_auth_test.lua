-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local http_address = require("http_address")
local http_client = require("http_client")
local json = require("json")
local registry = require("registry")
local security = require("security")
local test = require("test")

local INSPECT_MODULE = "kickside.hub.instruments:inspect_module_artifact"
local INSPECT_REGISTRY = "kickside.hub.instruments:inspect_registry_entries"

local function define_tests()
    test.describe("Hub MCP tools and endpoint auth", function()
        test.it("publishes closed input schemas on inspect_module_artifact and inspect_registry_entries", function()
            for _, id in ipairs({ INSPECT_MODULE, INSPECT_REGISTRY }) do
                local entry = assert(registry.get(id), id)
                test.eq(entry.meta.type, "tool", id)
                test.is_false(entry.meta.input_schema.additionalProperties, id)
            end
        end)

        test.it("validates inspect_module_artifact inputs via the registered tool entry", function()
            local r1, e1 = funcs.new():call(INSPECT_MODULE, {})
            test.is_nil(r1)
            test.is_true(errors.is(e1, errors.INVALID), tostring(e1))

            local r2, e2 = funcs.new():call(INSPECT_MODULE, { component = "not a slug", version = "1.0.0" })
            test.is_nil(r2)
            test.is_true(errors.is(e2, errors.INVALID), tostring(e2))
        end)

        test.it("exercises inspect_registry_entries via the registered tool entry with dedup and validation", function()
            local r1, e1 = funcs.new():call(INSPECT_REGISTRY, {})
            test.is_nil(r1)
            test.is_true(errors.is(e1, errors.INVALID), tostring(e1))

            local out, err = funcs.new():call(INSPECT_REGISTRY, {
                ids = {
                    "kickside.hub:modules_view",
                    "kickside.hub:modules_view",
                    "malformed-no-colon",
                    "kickside.hub:definitely_missing_entry",
                },
            })
            test.is_nil(err, tostring(err))
            test.eq(#out.entries, 2)
            test.eq(out.entries[1].id, "kickside.hub:modules_view")
            test.eq(out.entries[2].id, "kickside.hub:definitely_missing_entry")
            test.not_nil(out.entries[2].error)
        end)

        test.it("rejects unauthenticated requests to hub auth and required-setup HTTP endpoints with 401", function()
            local base = assert(http_address.url("app:gateway"))
            local checks = {
                { method = "GET", path = "/api/hub/auth" },
                { method = "POST", path = "/api/hub/auth", body = "{}" },
                { method = "DELETE", path = "/api/hub/auth" },
                { method = "GET", path = "/api/hub/required-setup?component=kickside/hub" },
                { method = "POST", path = "/api/hub/required-setup", body = "{}" },
                { method = "GET", path = "/api/hub/required-setups" },
                { method = "POST", path = "/api/onboarding/requirement-resolution", body = "{}" },
            }
            for _, spec in ipairs(checks) do
                local opts: any = { timeout = 10, headers = { ["Content-Type"] = "application/json" } }
                if spec.body then opts.body = spec.body end
                local res, err = http_client.request(spec.method, base .. spec.path, opts)
                test.is_nil(err, spec.method .. " " .. spec.path .. ": " .. tostring(err))
                test.eq(res.status_code, 401, spec.method .. " " .. spec.path .. " body=" .. tostring(res.body))
            end
        end)

        test.it("denies non-admin members access to admin-only required-setup endpoints with 403", function()
            local actor = assert(security.new_actor("hub-member-denied", {}))
            local scope = assert(security.named_scope("kickside.security.groups:members"))
            local store = assert(security.token_store("app:tokens"))
            local token, terr = store:create(actor, scope, { expiration = "1m" })
            store:close()
            test.is_nil(terr, tostring(terr))

            local base = assert(http_address.url("app:gateway"))
            local headers = { Authorization = "Bearer " .. tostring(token), ["Content-Type"] = "application/json" }
            for _, spec in ipairs({
                { method = "GET", path = "/api/hub/required-setup?component=kickside/hub" },
                { method = "POST", path = "/api/hub/required-setup", body = "{}" },
                { method = "GET", path = "/api/hub/required-setups" },
            }) do
                local opts: any = { timeout = 10, headers = headers }
                if spec.body then opts.body = spec.body end
                local res, err = http_client.request(spec.method, base .. spec.path, opts)
                test.is_nil(err, spec.method .. " " .. spec.path .. ": " .. tostring(err))
                test.eq(res.status_code, 403, spec.method .. " " .. spec.path .. " body=" .. tostring(res.body))
                local decoded = json.decode(tostring(res.body or ""))
                if type(decoded) == "table" and decoded.code ~= nil then
                    test.eq(decoded.code, "FORBIDDEN")
                end
            end
        end)
    end)
end

return { run = test.run_cases(define_tests) }
