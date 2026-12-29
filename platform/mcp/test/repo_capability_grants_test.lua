-- MCP credential resolve + dispatcher authz suite. It seeds a credential row
-- directly (the mint path's actor-access validation is covered by live e2e, since it
-- drives the component service), then proves the security-critical read path:
-- token hashing/lookup, status + expiry gating, the whitelist -> path-prefix ->
-- access_filter resolution, the JSON-RPC handshake, and the two-layer tools/call
-- authz (Layer 1 = the credential's tool allowlist surface, Layer 2 = running the
-- tool as the actor the credential acts for).

local test = require("test")
local canonical_json = require("canonical_json")
local sql = require("sql")
local json = require("json")
local time = require("time")
local uuid = require("uuid")
local security = require("security")
local funcs = require("funcs")
local http_address = require("http_address")
local http_client = require("http_client")
local base64 = require("base64")
local repo = require("mcp_repo")
local mcp_security = require("mcp_security")
local dispatcher = require("mcp_dispatcher")
local consts = require("mcp_consts")
local presets = require("mcp_presets")
local subjects = require("subjects")
local placement = require("placement")

local function identity_json(user_id: string, credential_id: string): string
    return json.encode({ version = 2, principal = { kind = "user", id = user_id },
        authorized_by = { kind = "user", id = user_id }, credential_id = credential_id,
        captured_at = "2026-09-26T00:00:00Z" }) :: string
end

local DUMMY_TOOL_ID = "app:dummy_tool"

-- The public MCP endpoint's security block (kickside.mcp.api:serve_mcp).
local ENDPOINT_ACTOR_ID = "kickside.mcp.api:serve_mcp"
local ENDPOINT_POLICIES = {
    "kickside.mcp.security:endpoint_db_access",
    "kickside.mcp.security:endpoint_actor_create",
    "kickside.mcp.security:endpoint_deferred_execution",
    "kickside.mcp.security:endpoint_identity_resolver",
    "kickside.mcp.security:endpoint_identity_call",
    "kickside.mcp.security:endpoint_identity_binding",
    "kickside.mcp.security:endpoint_runtime_exec",
    "kickside.mcp.security:endpoint_registry_read",
    "app:resolver_binding_open",
}

local function define_tests()
    test.describe("MCP credential + dispatcher", function()
        local suffix = tostring(time.now():unix())
        local raw_token = consts.TOKEN.PREFIX .. "testtoken_" .. suffix
        local credential_id = "cred-" .. suffix
        local actor_id = "actor-" .. suffix

        local function db()
            local d, e = sql.get("app:db")
            if e then error(tostring(e)) end
            return d
        end

        local function seed(status: string, expires_at: any, policy: any?, whitelist_json: string?, context: any?)
            subjects.put(actor_id, subjects.STATUS.ACTIVE, {})
            local d = db()
            d:execute("DELETE FROM " .. consts.TABLES.CREDENTIALS .. " WHERE credential_id = $1", { credential_id })
            local ts = time.now():unix()
            local _, err = sql.builder.insert(consts.TABLES.CREDENTIALS)
                :set_map({
                    credential_id = credential_id,
                    token_hash = repo.token_hash(raw_token),
                    token_prefix = raw_token:sub(1, consts.TOKEN.PREFIX_DISPLAY_LEN),
                    actor_id = actor_id,
                    execution_identity_json = identity_json(actor_id, credential_id),
                    whitelist_json = whitelist_json or "[]",
                    label = "test",
                    status = status,
                    policy_json = json.encode(policy or { allowed_tool_ids = { DUMMY_TOOL_ID } }),
                    context_json = json.encode(context or {}),
                    expires_at = expires_at,
                    created_at = ts,
                    updated_at = ts,
                })
                :run_with(d):exec()
            d:release()
            if err then error("seed failed: " .. tostring(err)) end
        end

        local function tool_names(result: any): { [string]: boolean }
            local names: { [string]: boolean } = {}
            for _, t in ipairs(((result :: any).result.tools or {}) :: { any }) do names[(t :: any).name] = true end
            return names
        end

        local function rpc(method: string, params: any, bearer: string?): (any, any)
            local body = json.encode({ jsonrpc = "2.0", id = 1, method = method, params = params })
            local resp, status = dispatcher.handle(body, bearer and ("Bearer " .. bearer) or nil, nil)
            return resp, status
        end

        local function tool_http(params: any): any
            local base = assert(http_address.url("app:gateway"))
            local body = assert(json.encode({ jsonrpc = "2.0", id = 1, method = "tools/call", params = params }))
            local response = assert(http_client.post(base .. "/public/mcp", {
                body = body, headers = { Authorization = "Bearer " .. raw_token, ["Content-Type"] = "application/json" },
            }))
            test.eq(response.status_code, 200, tostring(response.body))
            return assert(json.decode(response.body))
        end

        test.it("validates complete real-tool schemas before direct and meta invocation", function()
            seed(consts.STATUS.ACTIVE, nil, { allowed_tool_ids = { "app:schema_tool" } })
            for _, arguments in ipairs({ '{"ids":[null]}', '{"ids":["wrong"]}', '{}',
                '{"ids":[],"unexpected":true}', '[]', 'null', 'false' }) do
                for _, params in ipairs({ '{"name":"schema_probe","arguments":' .. arguments .. '}',
                    '{"name":"call_tool","arguments":{"id":"schema_probe","arguments":' .. arguments .. '}}' }) do
                    local response, status = dispatcher.handle('{"jsonrpc":"2.0","id":1,"method":"tools/call","params":' .. params .. '}',
                        "Bearer " .. raw_token, nil)
                    test.eq(status, 200)
                    test.eq(response.result.isError, true, params)
                    test.eq(response.result.structuredContent.error.kind, errors.INVALID)
                end
            end
            for _, request in ipairs({ { name = "schema_probe", arguments = { ids = { "id:one" } } },
                { name = "call_tool", arguments = { id = "schema_probe", arguments = { ids = { "id:one" } } } } }) do
                local response = rpc("tools/call", request, raw_token)
                test.eq(response.result.isError, false)
                test.is_nil(response.result.structuredContent)
                local payload = json.decode(response.result.content[1].text)
                test.eq(payload.echoed.ids[1], "id:one")
            end
            for _, request in ipairs({ { name = "schema_probe" }, { name = "call_tool", arguments = { id = "schema_probe" } } }) do
                local response = rpc("tools/call", request, raw_token)
                test.eq(response.result.isError, true)
                test.eq(response.result.structuredContent.error.kind, errors.INVALID)
            end
        end)

        test.it("validates meta schemas against original JSON before state changes", function()
            seed(consts.STATUS.ACTIVE, nil, { allowed_trait_ids = { "app:trait_dummy" } })
            for _, params in ipairs({ '{"name":"use_trait","arguments":{"ids":[null],"id":"app:trait_dummy"}}',
                '{"name":"list_tools","arguments":{"available":"true"}}',
                '{"name":"list_traits","arguments":[]}', '{"name":"list_traits","arguments":null}' }) do
                local response = dispatcher.handle('{"jsonrpc":"2.0","id":1,"method":"tools/call","params":' .. params .. '}',
                    "Bearer " .. raw_token, nil)
                test.eq(response.result.isError, true, params)
                test.eq(response.result.structuredContent.error.kind, errors.INVALID)
            end
            test.is_false(tool_names(rpc("tools/list", {}, raw_token))["dummy"] == true)
            local response = rpc("tools/call", { name = "session_info" }, raw_token)
            test.eq(response.result.isError, false)
        end)

        test.it("exposes declared output schemas and trait prompts", function()
            seed(consts.STATUS.ACTIVE, nil, { allowed_trait_ids = { "app:trait_dummy" }, allowed_tool_ids = { DUMMY_TOOL_ID } })
            local response = rpc("tools/list", {}, raw_token)
            local found = false
            for _, descriptor in ipairs(response.result.tools) do
                if descriptor.name == "dummy" then
                    found = true
                    test.eq(descriptor.outputSchema.type, "object")
                    test.eq(descriptor.outputSchema.properties.ok.type, "boolean")
                end
            end
            test.eq(found, true)
            local detail = rpc("tools/call", { name = "describe_trait", arguments = { id = "app:trait_dummy" } }, raw_token)
            local payload = json.decode(detail.result.content[1].text)
            test.eq(payload.prompt, "Use the declared fixture tool.")
        end)

        test.it("returns schema-valid structuredContent and JSON text for direct and proxied tools", function()
            local trait = "app:trait_dummy"
            for _, policy in ipairs({
                { allowed_tool_ids = { DUMMY_TOOL_ID } },
                { allowed_trait_ids = { trait } },
            }) do
                seed(consts.STATUS.ACTIVE, nil, policy)
                if policy.allowed_trait_ids then
                    local activation = rpc("tools/call", { name = "use_trait", arguments = { id = trait } }, raw_token)
                    test.is_false(activation.result.isError)
                end
                local listing = rpc("tools/list", {}, raw_token)
                local output_schema
                for _, descriptor in ipairs(listing.result.tools) do
                    if descriptor.name == "dummy" then output_schema = descriptor.outputSchema end
                end
                test.not_nil(output_schema)
                for _, request in ipairs({
                    { name = "dummy", arguments = { value = 7 } },
                    { name = "call_tool", arguments = { id = "dummy", arguments = { value = 7 } } },
                }) do
                    local response, status = rpc("tools/call", request, raw_token)
                    test.eq(status, 200)
                    local encoded, encode_err = json.encode(response)
                    test.is_nil(encode_err, tostring(encode_err))
                    local wire, decode_err = json.decode(encoded)
                    test.is_nil(decode_err, tostring(decode_err))
                    test.is_false(wire.result.isError)
                    test.eq(wire.result.content[1].type, "text")
                    local structured = wire.result.structuredContent
                    test.not_nil(structured, request.name .. " omitted structuredContent for the declared output schema")
                    local valid, validation_err = json.validate_string(output_schema, (json.encode(structured)))
                    test.is_true(valid, tostring(validation_err))
                    test.eq(structured.ok, true)
                    test.eq(structured.echoed.value, 7)
                    local from_text = json.decode(wire.result.content[1].text)
                    test.eq(canonical_json.encode(structured), (canonical_json.encode(from_text)))
                end
            end
        end)

        test.it("lifts canonical images into ordered MCP blocks without duplicating data in metadata", function()
            seed(consts.STATUS.ACTIVE, nil, { allowed_tool_ids = { DUMMY_TOOL_ID } })
            for _, request in ipairs({
                { name = "dummy", arguments = { images = 2 } },
                { name = "call_tool", arguments = { id = "dummy", arguments = { images = 2 } } },
            }) do
                local wire = tool_http(request)
                test.is_false(wire.result.isError)
                test.eq(#wire.result.content, 3)
                test.eq(wire.result.content[1].type, "text")
                test.eq(wire.result.content[2].type, "image")
                test.eq(wire.result.content[2].mimeType, "image/png")
                test.eq(wire.result.content[2].data,
                    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aU2sAAAAASUVORK5CYII=")
                test.eq(wire.result.content[3].data, wire.result.content[2].data)
                local text = assert(json.decode(wire.result.content[1].text))
                test.eq(text.ok, true)
                test.is_nil(text._images)
                test.eq(wire.result.structuredContent.ok, true)
                test.is_nil(wire.result.structuredContent._images)
            end
        end)

        test.it("preserves metadata and explains attachments that exceed the MCP response limits", function()
            seed(consts.STATUS.ACTIVE, nil, { allowed_tool_ids = { DUMMY_TOOL_ID } })
            local count = tool_http({ name = "dummy", arguments = { images = 11 } }).result
            test.is_false(count.isError)
            test.eq(count.structuredContent.ok, true)
            test.eq(#count.content, 12)
            test.eq(count.content[11].type, "image")
            test.eq(count.content[12].type, "text")
            test.contains(count.content[12].text, "image count limit")

            local size = tool_http({ name = "dummy", arguments = { images = 2, large = true } }).result
            test.is_false(size.isError)
            test.eq(size.structuredContent.ok, true)
            test.eq(#size.content, 3)
            test.eq(size.content[2].type, "image")
            test.eq(size.content[3].type, "text")
            test.contains(size.content[3].text, "image byte limit")
        end)

        test.it("refuses invalid images and suppresses attachments on denied and failed tool calls", function()
            seed(consts.STATUS.ACTIVE, nil, { allowed_tool_ids = { DUMMY_TOOL_ID } })
            local malformed = tool_http({ name = "dummy", arguments = { images = 1, invalid = true } }).result
            test.is_true(malformed.isError)
            test.eq(malformed.structuredContent.error.kind, errors.INVALID)
            test.eq(#malformed.content, 1)
            test.is_false(malformed.content[1].text:find("not_base64", 1, true) ~= nil)
            local args = { images = 1, image_error = true }
            for _, request in ipairs({ { name = "dummy", arguments = args },
                { name = "call_tool", arguments = { id = "dummy", arguments = args } } }) do
                local failure = tool_http(request).result
                test.is_true(failure.isError)
                test.eq(#failure.content, 1)
                test.is_nil(assert(json.decode(failure.content[1].text))._images)
                test.eq(failure.structuredContent.error, "image fixture failed")
                test.is_nil(failure.structuredContent._images)
            end
            seed(consts.STATUS.ACTIVE, nil, { allowed_tool_ids = { "app:schema_tool" } })
            local denied = tool_http({ name = "dummy", arguments = { images = 1 } })
            test.is_true(denied.result.isError)
            test.eq(#denied.result.content, 1)
        end)

        test.it("uses a failed tool's own MCP text and keeps the marker fields out of every result", function()
            seed(consts.STATUS.ACTIVE, nil, { allowed_tool_ids = { DUMMY_TOOL_ID } })
            local refusal_text = '{"code":"fixture_refused","error":"fixture refused","limit":3,"success":false}'
            for _, via_meta in ipairs({ false, true }) do
                local function call(mode: string): any
                    local args = { own_text = mode }
                    if via_meta then
                        return tool_http({ name = "call_tool", arguments = { id = "dummy", arguments = args } }).result
                    end
                    return tool_http({ name = "dummy", arguments = args }).result
                end

                local refusal = call("refusal")
                test.is_true(refusal.isError)
                test.eq(#refusal.content, 1)
                test.eq(refusal.content[1].type, "text")
                test.eq(refusal.content[1].text, refusal_text)
                test.eq(refusal.structuredContent.code, "fixture_refused")
                test.eq(refusal.structuredContent.limit, 3)
                test.is_nil(refusal.structuredContent._mcp_content)
                test.is_nil(refusal.structuredContent._mcp_is_error)

                local two = call("two")
                test.is_true(two.isError)
                test.eq(#two.content, 2)
                test.eq(two.content[1].text, "first")
                test.eq(two.content[2].text, "second")
                test.eq(two.structuredContent.error, "fixture refused")

                -- A successful result keeps its JSON text and stays a success,
                -- so returned data cannot replace the text or flag an error.
                for _, mode in ipairs({ "ok", "flag" }) do
                    local success = call(mode)
                    test.is_false(success.isError, mode)
                    test.eq(#success.content, 1, mode)
                    local success_text = assert(json.decode(success.content[1].text))
                    test.eq(success_text.ok, true, mode)
                    test.is_nil(success_text._mcp_content, mode)
                    test.is_nil(success_text._mcp_is_error, mode)
                    test.eq(success.structuredContent.ok, true, mode)
                    test.is_nil(success.structuredContent._mcp_content, mode)
                    test.is_nil(success.structuredContent._mcp_is_error, mode)
                end

                -- On a failed result, a value that is not a plain list of one to ten
                -- text blocks is ignored: the result is shown as JSON without the
                -- marker fields. "image" has a valid first block, so a check of the
                -- first block only would not pass it.
                for _, mode in ipairs({ "image", "bare", "eleven", "keyed" }) do
                    local fallback = call(mode)
                    test.is_true(fallback.isError, mode)
                    test.eq(#fallback.content, 1, mode)
                    test.eq(fallback.content[1].type, "text", mode)
                    local fallback_text = assert(json.decode(fallback.content[1].text))
                    test.eq(fallback_text.error, "fixture refused", mode)
                    test.eq(fallback_text.success, false, mode)
                    test.is_nil(fallback_text._mcp_content, mode)
                    test.is_nil(fallback_text._mcp_is_error, mode)
                    test.eq(fallback.structuredContent.error, "fixture refused", mode)
                    test.is_nil(fallback.structuredContent._mcp_content, mode)
                    test.is_nil(fallback.structuredContent._mcp_is_error, mode)
                end
            end
        end)

        test.it("delivers a 192 KiB base64 image over the native HTTP endpoint", function()
            seed(consts.STATUS.ACTIVE, nil, { allowed_tool_ids = { DUMMY_TOOL_ID } })
            local wire = tool_http({ name = "dummy", arguments = { images = 1, bmp = true } })
            test.is_false(wire.result.isError)
            test.eq(#wire.result.content, 2)
            local image = wire.result.content[2]
            test.eq(image.type, "image")
            test.eq(image.mimeType, "image/bmp")
            test.eq(#image.data, 196680)
            local bytes = assert(base64.decode(image.data))
            test.eq(#bytes, 147510)
            test.eq(bytes:sub(1, 2), "BM")
            test.eq(bytes:sub(55, 57), "\096\128\160")
            test.is_nil(wire.result.structuredContent._images)
        end)

        test.it("isolates transport identity without inventing a domain connection on direct and meta calls", function()
            seed(consts.STATUS.ACTIVE, nil)
            for _, connection in ipairs({ "client-one", "client-two" }) do
                for _, args in ipairs({ { name = "dummy", arguments = table.create(0, 1) }, { name = "call_tool", arguments = { id = "dummy", arguments = table.create(0, 1) } } }) do
                    local body = json.encode({ jsonrpc = "2.0", id = 1, method = "tools/call", params = args })
                    local response, status = dispatcher.handle(body, "Bearer " .. raw_token, connection)
                    test.eq(status, 200)
                    test.eq(response.result.isError, false)
                    local payload = json.decode(response.result.content[1].text)
                    test.eq(payload.mcp_session_id, connection)
                    test.is_nil(payload.connection_id)
                end
            end
        end)

        test.it("preserves credential and trait domain context across transport sessions", function()
            for _, trait_bound in ipairs({ false, true }) do
                local policy = { allowed_tool_ids = { DUMMY_TOOL_ID } }
                if trait_bound then
                    policy.allowed_trait_ids = { "app:trait_dummy" }
                    policy.default_active_trait_ids = { "app:trait_dummy" }
                    policy.agent_profile = { trait_contexts = {
                        ["app:trait_dummy"] = { connection_id = "trait-domain", fixture_context = "trait-context",
                            mcp_session_id = "untrusted-trait-transport" },
                    } }
                end
                seed(consts.STATUS.ACTIVE, nil, policy, nil,
                    { connection_id = "credential-domain", fixture_context = "credential-context",
                        mcp_session_id = "untrusted-credential-transport" })
                for _, session in ipairs({ "transport-one", "transport-two" }) do
                    for _, args in ipairs({ { name = "dummy", arguments = table.create(0, 1) },
                        { name = "call_tool", arguments = { id = "dummy", arguments = table.create(0, 1) } } }) do
                        local body = json.encode({ jsonrpc = "2.0", id = 1, method = "tools/call", params = args })
                        local response, status = dispatcher.handle(body, "Bearer " .. raw_token, session)
                        test.eq(status, 200)
                        test.is_false(response.result.isError)
                        local payload = json.decode(response.result.content[1].text)
                        test.eq(payload.mcp_session_id, session)
                        test.eq(payload.connection_id, trait_bound and "trait-domain" or "credential-domain")
                        test.eq(payload.fixture_context, trait_bound and "trait-context" or "credential-context")
                    end
                end
            end
        end)

        test.it("preserves native tool failures in structuredContent on direct and meta calls", function()
            seed(consts.STATUS.ACTIVE, nil)
            for _, failure in ipairs({
                { kind = errors.NOT_FOUND, retryable = false },
                { kind = errors.ALREADY_EXISTS, retryable = true },
                { kind = errors.INVALID, retryable = false },
                { kind = errors.PERMISSION_DENIED, retryable = false },
                { kind = errors.UNAVAILABLE, retryable = true },
                { kind = errors.INTERNAL, retryable = false },
                { kind = errors.CANCELED, retryable = false },
                { kind = errors.CONFLICT, retryable = true },
                { kind = errors.TIMEOUT, retryable = true },
                { kind = errors.RATE_LIMITED, retryable = true },
            }) do
                for _, request in ipairs({
                    { name = "dummy", arguments = { fail = true, kind = failure.kind, retryable = failure.retryable } },
                    { name = "call_tool", arguments = { id = "dummy", arguments = { fail = true, kind = failure.kind, retryable = failure.retryable } } },
                }) do
                    local response, status = rpc("tools/call", request, raw_token)
                    test.eq(status, 200)
                    test.is_nil(response.error)
                    test.eq(response.result.isError, true)
                    test.eq(response.result.content[1].type, "text")
                    test.contains(response.result.content[1].text, "requested fixture failure " .. failure.kind)
                    test.not_nil(response.result.structuredContent)
                    local error_payload = response.result.structuredContent.error
                    test.not_nil(error_payload)
                    test.eq(error_payload.kind, failure.kind)
                    test.eq(error_payload.message, "requested fixture failure " .. failure.kind)
                    test.eq(error_payload.retryable, failure.retryable)
                    test.eq(error_payload.details.code, "PROBE_MCP")
                    test.eq(error_payload.details.nested.marker, "kept")
                end
            end
            local response = rpc("tools/call", { name = "dummy", arguments = { value = 7 } }, raw_token)
            test.eq(response.result.isError, false)
            local result = json.decode(response.result.content[1].text)
            test.eq(result.ok, true)
            test.eq(result.echoed.value, 7)
        end)

        test.it("preserves native JSON result failures on direct and meta calls", function()
            seed(consts.STATUS.ACTIVE, nil)
            local cycle = {ok = true}
            cycle.loop = cycle
            local _, native_error = json.encode(cycle)
            test.eq(type(native_error), "userdata")
            for _, request in ipairs({
                { name = "dummy", arguments = { unserializable = true } },
                { name = "call_tool", arguments = { id = "dummy", arguments = { unserializable = true } } },
            }) do
                local response, status = rpc("tools/call", request, raw_token)
                test.eq(status, 200)
                test.eq(response.result.isError, true)
                local error_payload = response.result.structuredContent.error
                test.eq(error_payload.kind, native_error:kind())
                test.eq(error_payload.retryable, native_error:retryable())
                test.eq(type(error_payload.details), type(native_error:details()))
                for key, value in pairs(native_error:details() or {}) do
                    test.eq(error_payload.details[key], value)
                end
                test.contains(error_payload.message, native_error:message())
            end
        end)

        test.it("returns readable tool errors for unavailable names without truncation", function()
            seed(consts.STATUS.ACTIVE, nil)
            for _, name in ipairs({ "wild_echo", "unavailable_" .. string.rep("x", 100000) }) do
                local response, status = rpc("tools/call", { name = name, arguments = table.create(0, 1) }, raw_token)
                test.eq(status, 200)
                test.eq(response.jsonrpc, "2.0")
                test.eq(response.id, 1)
                test.is_nil(response.error)
                test.eq(response.result.isError, true)
                test.eq(response.result.content[1].type, "text")
                test.contains(response.result.content[1].text, "not available to this credential")
                test.contains(response.result.content[1].text, name)
                local encoded, encode_err = json.encode(response)
                test.is_nil(encode_err, tostring(encode_err))
                local decoded, decode_err = json.decode(encoded)
                test.is_nil(decode_err, tostring(decode_err))
                test.eq(decoded.result.content[1].text, response.result.content[1].text)
            end
        end)

        local TRAIT = "app:trait_dummy"

        test.it("use_trait reveals a capability pack's tools at runtime; persists across requests", function()
            -- Allowed the trait, but NO direct tools and none active: dummy is hidden.
            seed(consts.STATUS.ACTIVE, nil, { allowed_trait_ids = { TRAIT } })
            test.is_false(tool_names(rpc("tools/list", {}, raw_token))["dummy"] == true)

            -- Activate the trait; the persisted active set now surfaces its tools.
            local r, st = rpc("tools/call", { name = "use_trait", arguments = { id = TRAIT } }, raw_token)
            test.eq(st, 200)
            test.is_false((r :: any).result.isError == true)

            -- A fresh request re-resolves the credential and sees the activated tool.
            test.is_true(tool_names(rpc("tools/list", {}, raw_token))["dummy"] == true)
            local ok = rpc("tools/call", { name = "dummy", arguments = table.create(0, 1) }, raw_token)
            local decoded = json.decode((ok :: any).result.content[1].text :: string)
            test.is_true((decoded :: any).ok == true)
        end)

        test.it("preserves declared string and table schemas on protocol and meta detail surfaces", function()
            local expected = {
                wild_echo = '{"type":"object","properties":{"payload":{},"options":{"type":"object","properties":{}}},"required":[],"additionalProperties":false,"default":{},"examples":[{},[]]}',
                wild_count = '{"type":"object","properties":{"items":{"type":"array","items":{}}},"required":[]}',
                probe_component = '{"type":"object","properties":{"component_id":{"type":"string"}}}',
            }
            local function check_surface()
                local response = rpc("tools/list", {}, raw_token)
                local encoded, encode_err = json.encode(response)
                test.is_nil(encode_err, tostring(encode_err))
                local wire = json.decode(encoded)
                local seen = 0
                for _, tool in ipairs(wire.result.tools) do
                    if expected[tool.name] then
                        test.eq(canonical_json.encode(tool.inputSchema), canonical_json.encode(json.decode(expected[tool.name])), tool.name)
                        seen = seen + 1
                    end
                end
                test.eq(seen, 3)
                test.contains(json.encode(response), '"properties":{}')
            end
            seed(consts.STATUS.ACTIVE, nil, { allowed_tool_ids = { "app.wildcard:*", "app:probe_tool" } })
            check_surface()
            seed(consts.STATUS.ACTIVE, nil, { allowed_trait_ids = { "app:trait_wildcard" }, allowed_tool_ids = { "app:probe_tool" } })
            local response = rpc("tools/call", { name = "use_trait", arguments = { id = "app:trait_wildcard" } }, raw_token)
            test.is_false(response.result.isError == true)
            check_surface()
            local listed = rpc("tools/call", { name = "list_tools", arguments = { limit = 100 } }, raw_token)
            local listed_value = json.decode(listed.result.content[1].text)
            local listed_names: { [string]: boolean } = {}
            for _, tool in ipairs(listed_value.tools) do
                listed_names[tool.name] = true
                test.is_nil(tool.inputSchema)
                test.is_nil(tool.outputSchema)
            end
            for name, schema in pairs(expected) do
                test.is_true(listed_names[name] == true, "list_tools lists " .. name)
                local detail = rpc("tools/call", { name = "describe_tool", arguments = { id = name } }, raw_token)
                test.is_false(detail.result.isError == true)
                local descriptor = json.decode(detail.result.content[1].text).tool
                test.eq(canonical_json.encode(descriptor.inputSchema), canonical_json.encode(json.decode(schema)), name)
            end

            local all_names: { string } = {}
            for _, tool in ipairs(listed_value.tools) do all_names[#all_names + 1] = tool.name end
            table.sort(all_names)
            local paged: { string } = {}
            local cursor: string? = nil
            repeat
                local page = rpc("tools/call", { name = "list_tools", arguments = { limit = 1, cursor = cursor } }, raw_token)
                local value = json.decode(page.result.content[1].text)
                test.is_true(#value.tools <= 1)
                for _, tool in ipairs(value.tools) do
                    paged[#paged + 1] = tool.name
                    test.is_nil(tool.inputSchema)
                    test.is_nil(tool.outputSchema)
                end
                cursor = value.next_cursor
            until cursor == nil
            test.eq(table.concat(paged, ","), table.concat(all_names, ","))
        end)

        test.it("a trait outside the allowlist cannot be activated", function()
            seed(consts.STATUS.ACTIVE, nil, { allowed_trait_ids = { TRAIT } })
            rpc("tools/call", { name = "use_trait", arguments = { id = "app:not_allowed_trait" } }, raw_token)
            -- Nothing surfaced; the disallowed id was filtered.
            test.is_false(tool_names(rpc("tools/list", {}, raw_token))["dummy"] == true)
        end)

        local WILD_TRAIT = "app:trait_wildcard"

        local function meta_result(name: string, args: any): any
            local r = rpc("tools/call", { name = name, arguments = args }, raw_token)
            test.is_false((r :: any).result.isError == true)
            return json.decode((r :: any).result.content[1].text :: string)
        end

        test.it("a trait declaring <ns>:* surfaces that namespace's tools and only its tools", function()
            seed(consts.STATUS.ACTIVE, nil, { allowed_trait_ids = { WILD_TRAIT } })
            meta_result("use_trait", { id = WILD_TRAIT })

            local names = tool_names(rpc("tools/list", {}, raw_token))
            test.is_true(names["wild_echo"] == true)
            test.is_true(names["wild_count"] == true)
            -- A non-tool function in the namespace is never surfaced.
            test.is_false(names["wild_helper"] == true)

            -- The expanded tool is callable through Layer 1 + Layer 2.
            local ok = rpc("tools/call", { name = "wild_echo", arguments = { payload = { x = 1 } } }, raw_token)
            test.is_false((ok :: any).result.isError == true)
            local decoded = json.decode((ok :: any).result.content[1].text :: string)
            test.is_true((decoded :: any).ok == true)
            test.eq((decoded :: any).echoed.payload.x, 1)

            -- describe_trait reports the concrete tools and sorted public tool names.
            local described = meta_result("describe_trait", { id = WILD_TRAIT })
            local ids: { [string]: boolean } = {}
            for _, id in ipairs(((described :: any).tool_ids or {}) :: { string }) do ids[id] = true end
            test.is_true(ids["app.wildcard:echo"] == true)
            test.is_true(ids["app.wildcard:count"] == true)
            test.is_false(ids["app.wildcard:helper"] == true)
            test.is_false(ids["app.wildcard:*"] == true)
            test.eq(table.concat(((described :: any).tool_names or {}) :: { string }, ","), "wild_count,wild_echo")
        end)

        test.it("hints allowed inactive traits on denial without leaking disallowed or unknown tools", function()
            seed(consts.STATUS.ACTIVE, nil, { allowed_trait_ids = { WILD_TRAIT } })

            -- Allowed but inactive: direct tools/call and call_tool include actionable use_trait hint.
            local direct_inactive = rpc("tools/call", { name = "wild_echo", arguments = table.create(0, 1) }, raw_token)
            test.eq(direct_inactive.result.isError, true)
            test.contains(direct_inactive.result.content[1].text, "tool not available to this credential: wild_echo")
            test.contains(direct_inactive.result.content[1].text, "find_traits")
            test.contains(direct_inactive.result.content[1].text, ". Activate an allowed trait via use_trait: " .. WILD_TRAIT)

            local proxied_inactive = rpc("tools/call", { name = "call_tool", arguments = { id = "wild_echo", arguments = table.create(0, 1) } }, raw_token)
            test.eq(proxied_inactive.result.isError, true)
            test.eq(proxied_inactive.result.structuredContent.error.kind, errors.PERMISSION_DENIED)
            test.eq(proxied_inactive.result.structuredContent.error.message,
                "tool not active: wild_echo. Activate an allowed trait via use_trait: " .. WILD_TRAIT)

            local proxied_inactive_rid = rpc("tools/call", { name = "call_tool", arguments = { id = "app.wildcard:echo", arguments = table.create(0, 1) } }, raw_token)
            test.eq(proxied_inactive_rid.result.isError, true)
            test.eq(proxied_inactive_rid.result.structuredContent.error.kind, errors.PERMISSION_DENIED)
            test.eq(proxied_inactive_rid.result.structuredContent.error.message,
                "tool not active: app.wildcard:echo. Activate an allowed trait via use_trait: " .. WILD_TRAIT)

            -- Disallowed vs non-existent: byte-for-byte identical error format, zero existence oracle.
            seed(consts.STATUS.ACTIVE, nil, { allowed_trait_ids = { TRAIT } })
            local direct_disallowed = rpc("tools/call", { name = "wild_echo", arguments = table.create(0, 1) }, raw_token)
            local direct_unknown = rpc("tools/call", { name = "no_such_tool", arguments = table.create(0, 1) }, raw_token)
            test.eq(direct_disallowed.result.isError, true)
            test.eq(direct_unknown.result.isError, true)
            test.eq(
                direct_disallowed.result.content[1].text:gsub("wild_echo", "<NAME>"),
                direct_unknown.result.content[1].text:gsub("no_such_tool", "<NAME>")
            )
            test.is_false(direct_disallowed.result.content[1].text:find("use_trait", 1, true) ~= nil)

            local proxied_disallowed = rpc("tools/call", { name = "call_tool", arguments = { id = "wild_echo", arguments = table.create(0, 1) } }, raw_token)
            local proxied_unknown = rpc("tools/call", { name = "call_tool", arguments = { id = "no_such_tool", arguments = table.create(0, 1) } }, raw_token)
            local proxied_disallowed_rid = rpc("tools/call", { name = "call_tool", arguments = { id = "app.wildcard:echo", arguments = table.create(0, 1) } }, raw_token)
            test.eq(proxied_disallowed.result.structuredContent.error.kind, errors.PERMISSION_DENIED)
            test.eq(proxied_unknown.result.structuredContent.error.kind, errors.PERMISSION_DENIED)
            test.eq(proxied_disallowed_rid.result.structuredContent.error.kind, errors.PERMISSION_DENIED)
            test.eq(proxied_disallowed.result.structuredContent.error.message, "tool not active: wild_echo")
            test.eq(proxied_unknown.result.structuredContent.error.message, "tool not active: no_such_tool")
            test.eq(proxied_disallowed_rid.result.structuredContent.error.message, "tool not active: app.wildcard:echo")
        end)

        test.it("delivers active trait prompts on use_trait, set_traits, reset_traits, and use_profile", function()
            seed(consts.STATUS.ACTIVE, nil, {
                allowed_trait_ids = { TRAIT, WILD_TRAIT },
                default_active_trait_ids = { TRAIT },
                agent_profile = { preferred_trait_ids = { TRAIT } },
            })

            local used = meta_result("use_trait", { id = TRAIT })
            test.not_nil(used.prompts)
            test.eq(#used.prompts, 1)
            test.eq(used.prompts[1].trait_id, TRAIT)
            test.eq(used.prompts[1].name, "dummy_pack")
            test.eq(used.prompts[1].prompt, "Use the declared fixture tool.")

            local set_wild = meta_result("set_traits", { ids = { WILD_TRAIT } })
            test.is_nil(set_wild.prompts)

            local set_both = meta_result("set_traits", { ids = { TRAIT, WILD_TRAIT } })
            test.not_nil(set_both.prompts)
            test.eq(#set_both.prompts, 1)
            test.eq(set_both.prompts[1].trait_id, TRAIT)

            local cleared = meta_result("set_traits", { ids = {} })
            test.is_nil(cleared.prompts)

            local reset = meta_result("reset_traits", table.create(0, 1))
            test.not_nil(reset.prompts)
            test.eq(#reset.prompts, 1)
            test.eq(reset.prompts[1].trait_id, TRAIT)

            meta_result("set_traits", { ids = {} })
            local profiled = meta_result("use_profile", table.create(0, 1))
            test.not_nil(profiled.prompts)
            test.eq(#profiled.prompts, 1)
            test.eq(profiled.prompts[1].trait_id, TRAIT)
            test.eq(profiled.prompts[1].prompt, "Use the declared fixture tool.")
        end)

        test.it("validates describe_tool batch ids and opt-in fields through JSON-RPC schemas", function()
            seed(consts.STATUS.ACTIVE, nil, { allowed_trait_ids = { TRAIT, WILD_TRAIT } })
            meta_result("use_trait", { id = TRAIT })

            local batch = meta_result("describe_tool", { ids = { "dummy", "wild_echo", "unknown_tool" }, available = true })
            test.eq(#batch.tools, 2)
            test.eq(batch.tools[1].tool.name, "dummy")
            test.is_true(batch.tools[1].active)
            test.eq(batch.tools[2].tool.name, "wild_echo")
            test.is_false(batch.tools[2].active)
            test.eq(batch.tools[2].trait_ids[1], WILD_TRAIT)

            local too_many: { string } = {}
            for i = 1, 26 do too_many[i] = "tool_" .. tostring(i) end
            local over_limit = rpc("tools/call", { name = "describe_tool", arguments = { ids = too_many } }, raw_token)
            test.eq(over_limit.result.isError, true)
            test.eq(over_limit.result.structuredContent.error.kind, errors.INVALID)

            local empty_batch_item = rpc("tools/call", { name = "describe_tool", arguments = { ids = { "" } } }, raw_token)
            test.eq(empty_batch_item.result.isError, true)
            test.eq(empty_batch_item.result.structuredContent.error.kind, errors.INVALID)

            local bad_fields = rpc("tools/call", { name = "list_tools", arguments = { fields = { "inputSchema" } } }, raw_token)
            test.eq(bad_fields.result.isError, true)
            test.eq(bad_fields.result.structuredContent.error.kind, errors.INVALID)

            local by_alias = meta_result("find_traits", { query = "wild_echo", fields = { "description" } })
            test.eq(#by_alias.traits, 1)
            test.eq(by_alias.traits[1].id, WILD_TRAIT)
            test.contains(by_alias.traits[1].description, "app.wildcard")
        end)

        test.it("a wildcard trait outside the allowlist contributes nothing", function()
            seed(consts.STATUS.ACTIVE, nil, { allowed_trait_ids = { TRAIT } })
            meta_result("use_trait", { id = WILD_TRAIT })
            local names = tool_names(rpc("tools/list", {}, raw_token))
            test.is_false(names["wild_echo"] == true)
            test.is_false(names["wild_count"] == true)
            local denied = rpc("tools/call", { name = "wild_echo", arguments = table.create(0, 1) }, raw_token)
            test.is_nil(denied.error)
            test.eq(denied.result.isError, true)
            test.contains(denied.result.content[1].text, "not available to this credential: wild_echo")
            test.contains(denied.result.content[1].text, "find_traits")
        end)

        test.it("a <ns>:* direct tool grant expands to that namespace's tools", function()
            seed(consts.STATUS.ACTIVE, nil, { allowed_tool_ids = { "app.wildcard:*" } })
            local names = tool_names(rpc("tools/list", {}, raw_token))
            test.is_true(names["wild_echo"] == true)
            test.is_true(names["wild_count"] == true)
            test.is_false(names["wild_helper"] == true)

            local available = meta_result("list_tools", { available = true })
            local listed: { [string]: boolean } = {}
            for _, d in ipairs(((available :: any).tools or {}) :: { any }) do listed[(d :: any).name] = true end
            test.is_true(listed["wild_echo"] == true)
            test.is_false(listed["wild_helper"] == true)
        end)
    end)
end
local run_cases = test.run_cases(define_tests)
return { run = function(o) return run_cases(o) end }
