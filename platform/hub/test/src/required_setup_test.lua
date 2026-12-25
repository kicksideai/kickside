local setup = require("setup")

local function descriptor(overrides: any?): any
    local entry = {
        kind = "registry.entry",
        meta = {
            type = "kickside.hub.required_setup",
            version = "1",
            title = "Module setup",
            pending_label = "Running setup",
            ready_label = "Setup ready",
        },
        data = {
            contract = "example:v1",
            status_func = "example.setup:required_setup_status",
            apply_func = "example.setup:required_setup_apply",
        },
    }
    for key, value in pairs(overrides or {}) do
        if entry.data[key] ~= nil then entry.data[key] = value else entry[key] = value end
    end
    return entry
end

local test = require("test")

local function define_tests()
    test.describe("Hub required setup dispatcher", function()

        test.it("reports a request-body read error before decoding", function()
            local decoded = false
            local response: { status: number, body: { error: string }? } = { status = 0, body = nil }
            function response:set_content_type(_value: any): () end
            function response:set_status(value: number): () self.status = value end
            function response:write_json(value: any): () self.body = value end
            setup._http = {
                request = function() return { body = function() return nil, "body read fails" end } end,
                response = function() return response end,
                CONTENT = { JSON = "application/json" },
                STATUS = { BAD_REQUEST = 400, UNAUTHORIZED = 401 },
            }
            setup._json = { decode = function() decoded = true; return {} end }
            setup._security = { actor = function() return {} end, can = function() return true end }
            setup.apply()
            setup._http = nil
            setup._json = nil
            setup._security = nil
            test.eq(decoded, false)
            test.eq(response.status, 400)
            test.is_true(response.body ~= nil)
            if response.body == nil then error("setup error response is absent") end
            test.eq(response.body.error, "body read fails")
        end)

        test.it("rejects descriptors outside the registry entry envelope", function()
            local entry = descriptor()
            local flattened = { kind = entry.kind, meta = entry.meta, contract = entry.data.contract,
                status_func = entry.data.status_func, apply_func = entry.data.apply_func }
            for _, invalid in ipairs({ flattened, { data = flattened } }) do
                local result, err = setup.resolve_descriptor("example.setup:required_setup_contract", {
                    get = function() return invalid, nil end,
                })
                test.is_nil(result)
                test.eq(err.code, "INVALID_SETUP_DESCRIPTOR")
            end
        end)

        test.it("rejects an unknown action without dispatch", function()
            local invoked = false
            local result, err = setup.invoke("example.setup:required_setup_contract", "delete", {
                registry = { get = function() return descriptor(), nil end },
                funcs = { call = function() invoked = true end },
            })
            test.is_nil(result)
            test.eq(err.code, "INVALID_SETUP_ACTION")
            test.eq(invoked, false)
        end)

        test.it("preserves a failed status result", function()
            local result, err = setup.invoke("example.setup:required_setup_contract", "status", {
                registry = { get = function() return descriptor(), nil end },
                funcs = { call = function()
                    return { contract = "example:v1", success = false, error = "status fails" }, nil
                end },
            })
            test.is_nil(result)
            test.eq(err.error, "status fails")
        end)
        test.it("invokes only a same-namespace versioned descriptor", function()
            local called: { id: string, args: { contract: string } }? = nil
            local result, err = setup.invoke("example.setup:required_setup_contract", "status", {
                registry = { get = function() return descriptor(), nil end },
                funcs = { call = function(id: string, args: any)
                    called = { id = id, args = args }
                    return { contract = "example:v1", ready = true, status = "ready" }, nil
                end },
            })
            test.is_nil(err)
            test.eq(result.ready, true)
            test.eq(result.descriptor, "example.setup:required_setup_contract")
            test.is_true(called ~= nil)
            if called == nil then error("setup action is not invoked") end
            test.eq(called.id, "example.setup:required_setup_status")
            test.eq(called.args.contract, "example:v1")
        end)

        test.it("rejects a cross-namespace action before invocation", function()
            local invoked = false
            local result, err = setup.invoke("example.setup:required_setup_contract", "apply", {
                registry = { get = function()
                    return descriptor({ apply_func = "other.module:dangerous" }), nil
                end },
                funcs = { call = function() invoked = true end },
            })
            test.is_nil(result)
            test.eq(err.code, "INVALID_SETUP_DESCRIPTOR")
            test.eq(invoked, false)
        end)

        test.it("rejects an unsupported descriptor type", function()
            local result, err = setup.resolve_descriptor("example.setup:required_setup_contract", {
                get = function()
                    local entry = descriptor()
                    entry.meta.type = "something.else"
                    return entry, nil
                end,
            })
            test.is_nil(result)
            test.eq(err.code, "INVALID_SETUP_DESCRIPTOR")
        end)

        test.it("fails closed when an action returns the wrong contract", function()
            local result, err = setup.invoke("example.setup:required_setup_contract", "apply", {
                registry = { get = function() return descriptor(), nil end },
                funcs = { call = function()
                    return { contract = "other:v1", success = true, ready = true }, nil
                end },
            })
            test.is_nil(result)
            test.eq(err.code, "SETUP_CONTRACT_MISMATCH")
        end)
    end)

    test.describe("Hub installed required setup", function()
        local function requirement(id: string, default: string?): any
            return { id = id, kind = "ns.requirement", meta = {}, data = { default = default } }
        end

        local function root(id: string, parameters: { any }): any
            return { id = id, kind = "ns.dependency", registry = { root = true }, data = { component = "app/root", parameters = parameters } }
        end

        local function deployment(requirements: { any }, roots: { any }, descriptors: { [string]: any }, ready: { [string]: boolean }): any
            return {
                registry = {
                    snapshot = function()
                        return { state = function() return { entries = roots }, nil end }, nil
                    end,
                    find = function(criteria: any)
                        if criteria[".kind"] == "ns.requirement" then return requirements, nil end
                        if criteria[".kind"] == "ns.dependency" then return roots, nil end
                        return {}, nil
                    end,
                    get = function(id: string)
                        local entry = descriptors[id]
                        if entry then return entry, nil end
                        return nil, "entry not found"
                    end,
                },
                funcs = { call = function(_target: string, args: any)
                    local is_ready = ready[args.descriptor_id] == true
                    return { contract = "example:v1", ready = is_ready, status = is_ready and "ready" or "pending" }, nil
                end },
            }
        end

        local function setup_descriptor(namespace: string, title: string): any
            return descriptor({
                meta = { type = "kickside.hub.required_setup", version = "1", title = title },
                status_func = namespace .. ":required_setup_status",
                apply_func = namespace .. ":required_setup_apply",
            })
        end

        test.it("selects the descriptor each module binds, else its default, and reads its status", function()
            local rows, err = setup.installed(deployment(
                {
                    requirement("acme.crm:required_setup", "registry:v1:acme.crm:default_setup"),
                    requirement("acme.crm:api_router", nil),
                    requirement("beta.mail:required_setup", " registry:v1:beta.mail:setup "),
                },
                { root("app.deps:crm", { { name = "acme.crm:required_setup", value = "registry:v1:acme.crm:bound_setup" } }) },
                {
                    ["acme.crm:bound_setup"] = setup_descriptor("acme.crm", "Connect the CRM"),
                    ["acme.crm:default_setup"] = setup_descriptor("acme.crm", "Unused default"),
                    ["beta.mail:setup"] = setup_descriptor("beta.mail", "Connect mail"),
                    ["gamma.other:setup"] = setup_descriptor("gamma.other", "Registered but not bound"),
                },
                { ["beta.mail:setup"] = true }
            ))
            test.is_nil(err)
            if not rows then error("installed setups are not listed") end
            test.eq(#rows, 2)
            test.eq(rows[1].requirement, "acme.crm:required_setup")
            test.eq(rows[1].module, "acme.crm")
            test.eq(rows[1].descriptor, "acme.crm:bound_setup")
            test.eq(rows[1].title, "Connect the CRM")
            test.eq(rows[1].ready, false)
            test.eq(rows[1].status, "pending")
            test.eq(rows[2].descriptor, "beta.mail:setup")
            test.eq(rows[2].ready, true)
        end)

        test.it("reports conflicting deployment bindings rather than selecting the first root", function()
            local id = "acme.crm:required_setup"
            local rows, err = setup.installed(deployment(
                { requirement(id, "registry:v1:acme.crm:default_setup") },
                {
                    root("app.deps:a", { { name = id, value = "registry:v1:acme.crm:setup_a" } }),
                    root("app.deps:b", { { name = id, value = "registry:v1:acme.crm:setup_b" } }),
                },
                {},
                {}
            ))
            test.is_nil(err)
            if not rows then error("installed setups are not listed") end
            test.eq(#rows, 1)
            test.is_nil(rows[1].descriptor)
            test.eq(rows[1].code, "INVALID_SETUP_DESCRIPTOR")
        end)

        test.it("reports a bound descriptor that is not registered as a setup that is not ready", function()
            local rows, err = setup.installed(deployment(
                { requirement("acme.crm:required_setup", "registry:v1:acme.crm:setup") },
                {},
                { ["gamma.other:setup"] = setup_descriptor("gamma.other", "Registered but not bound") },
                {}
            ))
            test.is_nil(err)
            if not rows then error("installed setups are not listed") end
            test.eq(#rows, 1)
            test.eq(rows[1].descriptor, "acme.crm:setup")
            test.eq(rows[1].ready, false)
            test.eq(rows[1].status, "missing")
            test.eq(rows[1].code, "SETUP_DESCRIPTOR_NOT_FOUND")
        end)

        test.it("reports a binding that is not a descriptor reference as a setup that is not ready", function()
            local rows, err = setup.installed(deployment(
                { requirement("acme.crm:required_setup", "registry:v1:acme.crm:setup") },
                { root("app.deps:crm", { { name = "acme.crm:required_setup", value = "https://example.test/setup" } }) },
                { ["acme.crm:setup"] = setup_descriptor("acme.crm", "Connect the CRM") },
                { ["acme.crm:setup"] = true }
            ))
            test.is_nil(err)
            if not rows then error("installed setups are not listed") end
            test.eq(#rows, 1)
            test.is_nil(rows[1].descriptor)
            test.eq(rows[1].ready, false)
            test.eq(rows[1].code, "INVALID_SETUP_DESCRIPTOR")
        end)

        test.it("fails the read when the registry cannot list requirements", function()
            local rows, err = setup.installed({
                registry = { find = function() return nil, "registry unavailable" end },
            })
            test.is_nil(rows)
            test.eq(err.code, "SETUP_LIST_UNAVAILABLE")
        end)
    end)
    test.describe("Hub required setup endpoints", function()
        local DESCRIPTOR = "example.setup:required_setup_contract"
        type Reply = { status: number, body: any }

        local function call(verb: string, descriptor_id: string?, state: { ready: boolean }, entries: any): Reply
            local reply: Reply = { status = 0, body = nil }
            local response = {}
            function response:set_content_type(_value: any): () end
            function response:set_status(value: number): () reply.status = value end
            function response:write_json(value: any): () reply.body = value end
            setup._http = {
                request = function()
                    return {
                        query = function(_self: any, _name: string): string? return descriptor_id end,
                        body = function(_self: any): (string, nil) return "{}", nil end,
                    }
                end,
                response = function() return response end,
                CONTENT = { JSON = "application/json" },
                STATUS = { OK = 200, BAD_REQUEST = 400, UNAUTHORIZED = 401, NOT_FOUND = 404, INTERNAL_ERROR = 500 },
            }
            setup._json = { decode = function() return { descriptor = descriptor_id }, nil end }
            setup._security = { actor = function() return {} end, can = function() return true end }
            setup._registry = { get = function(id: string) return entries[id], entries[id] == nil and "not found" or nil end }
            setup._funcs = { call = function(target: string)
                if target:match("required_setup_apply$") then state.ready = true end
                return { contract = "example:v1", ready = state.ready, status = state.ready and "ready" or "pending" }, nil
            end }
            if verb == "status" then setup.status() else setup.apply() end
            setup._http = nil
            setup._json = nil
            setup._security = nil
            setup._registry = nil
            setup._funcs = nil
            return reply
        end

        test.it("reads a pending setup, then applies it to ready", function()
            local state = { ready = false }
            local entries = { [DESCRIPTOR] = descriptor() }
            local before = call("status", DESCRIPTOR, state, entries)
            test.eq(before.status, 200)
            test.eq(before.body.status, "pending")
            test.eq(before.body.ready, false)
            local applied = call("apply", DESCRIPTOR, state, entries)
            test.eq(applied.status, 200)
            test.eq(applied.body.status, "ready")
            test.eq(applied.body.ready, true)
            local after = call("status", DESCRIPTOR, state, entries)
            test.eq(after.body.status, "ready")
        end)

        for _, verb in ipairs({ "status", "apply" }) do
            test.it("answers 400 INVALID_SETUP_DESCRIPTOR on " .. verb .. " for a cross-namespace function", function()
                local entries = { [DESCRIPTOR] = descriptor({ status_func = "other.module:required_setup_status" }) }
                local reply = call(verb, DESCRIPTOR, { ready = false }, entries)
                test.eq(reply.status, 400)
                test.eq(reply.body.code, "INVALID_SETUP_DESCRIPTOR")
            end)

            test.it("answers 404 SETUP_DESCRIPTOR_NOT_FOUND on " .. verb .. " for an unregistered descriptor", function()
                local reply = call(verb, DESCRIPTOR, { ready = false }, {})
                test.eq(reply.status, 404)
                test.eq(reply.body.code, "SETUP_DESCRIPTOR_NOT_FOUND")
            end)
        end
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
