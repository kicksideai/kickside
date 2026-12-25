-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")
local security = require("security")
local test = require("test")

local ENDPOINT = "kickside.renderers.api:list_renderers.endpoint"

local function define_tests()
    test.describe("Renderers endpoint auth and stateless read-only guarantees", function()
        test.it("exposes only a single GET read-only discovery endpoint with zero mutation endpoints", function()
            local endpoints, err = registry.find({ [".kind"] = "http.endpoint" })
            test.is_nil(err)
            local found = {}
            for _, entry in ipairs(endpoints or {}) do
                local id = tostring(entry.id)
                if id:find("^kickside%.renderers") then
                    found[#found + 1] = entry
                end
            end
            test.eq(#found, 1)
            test.eq(tostring(found[1].id), ENDPOINT)
            test.eq(found[1].data.method, "GET")
            test.eq(found[1].data.path, "/renderers")
        end)

        test.it("denies access without module_access and denies funcs.call or unrelated resources with module_access", function()
            local actor = assert(security.new_actor("renderer-unauth", {}))
            local empty_scope = assert(security.new_scope({}))
            test.eq(empty_scope:evaluate(actor, "access", ENDPOINT), "undefined")

            local policy = assert(security.policy("kickside.renderers.security:module_access"))
            local scope = assert(security.new_scope({ policy }))
            test.eq(scope:evaluate(actor, "access", ENDPOINT), "allow")
            test.eq(scope:evaluate(actor, "funcs.call", ENDPOINT), "undefined")
            test.eq(scope:evaluate(actor, "access", "kickside.renderers.api:mutate.endpoint"), "undefined")
            test.eq(scope:evaluate(actor, "access", "kickside.sessions.api:favorite.endpoint"), "undefined")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
