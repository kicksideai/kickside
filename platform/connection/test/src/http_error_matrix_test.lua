local test = require("test")
local adapter = require("adapter")
local dependency = require("dependency")
local canonical_json = require("canonical_json")
local function encode(value: any): string
    local encoded, err = canonical_json.encode(value)
    test.is_nil(err)
    test.not_nil(encoded)
    return encoded :: string
end
local http = require("http")
local security = require("security")

local function exercise(failure, expected_status, metadata)
    local status, response
    local http_double = {
        request = function() return {
            body = function() return '{"title":"title"}' end,
            param = function() return "addressed-id" end,
            is_content_type = function() return true end,
            body_json = function() return { filename = "file", size = 1 } end,
        } end,
        response = function() return {
            set_content_type = function() end,
            set_status = function(_, value) status = value end,
            write_json = function(_, value) response = value end,
        } end,
        CONTENT = http.CONTENT, STATUS = http.STATUS,
    }
    local security_double = { actor = function() return { id = function() return "http-test-user" end } end,
        scope = function() return {} end }
    local dependency_double = { ACCESS = dependency.ACCESS, validate_access = function() if metadata then return true, nil end; return nil, failure end,
        set_meta = function() return nil, failure end }
    local instance = adapter.new({ http = http_double, security = security_double, component = dependency_double })
    instance.handler()
    test.eq(status, expected_status)
    local expected = { success = false, error = tostring(failure) }
    
    test.eq(encode(response), encode(expected))
end

return test.run_cases(function()
    test.describe("HTTP adapter error matrix", function()
        for _, row in ipairs({ { errors.INVALID, 400 }, { errors.PERMISSION_DENIED, 403 }, { errors.NOT_FOUND, 404 },
            { errors.CONFLICT, 409 }, { errors.ALREADY_EXISTS, 409 }, { errors.UNAVAILABLE, 503 },
            { errors.RATE_LIMITED, 429 }, { errors.TIMEOUT, 504 }, { errors.CANCELED, 500 },
            { errors.INTERNAL, 500 }, { errors.UNKNOWN, 500 } }) do
            test.it("preserves the complete envelope for " .. row[1], function()
                exercise(errors.new({ kind = row[1], message = "opaque", retryable = true,
                    details = { marker = "adapter" } }), row[2])
                exercise(errors.new({ kind = row[1], message = "opaque" }), row[2], true)
                exercise(errors.wrap(errors.new({ kind = row[1], message = "not found permission denied" }), "context"), row[2])
            end)
        end
        test.it("returns 500 for plain machine codes and misleading prose", function()
            for _, value in ipairs({ "bad_request", "forbidden", "not_found", "conflict", "server_error", "widget not found permission denied" }) do
                exercise(value, 500)
            end
        end)
    end)

    test.describe("connection credential replacement", function()
        test.it("rejects userinfo and accepts query parameters and fragments in replacement URLs", function()
            local status, response, written_endpoint
            local endpoint = "https://user:secret@example.test?key=abc"
            local service = {
                get_access_context = function() return {success = true, impl_id = "provider:test"} end,
                update = function(_, request)
                    written_endpoint = request.commands[1].payload.secret_changes[1].value
                    return {success = true}
                end,
            }
            local instance = adapter.new({
                http = {
                    CONTENT = http.CONTENT,
                    STATUS = http.STATUS,
                    request = function() return {
                        param = function() return "connection-id" end,
                        body = function() return encode({expected_revision = 1, secrets = {
                            {path = {"endpoint_url"}, value = endpoint},
                            {path = {"api_key"}, value = "separate-credential"},
                        }}) end,
                    } end,
                    response = function() return {
                        set_content_type = function() end,
                        set_status = function(_, value) status = value end,
                        write_json = function(_, value) response = value end,
                    } end,
                },
                component = {
                    ACCESS = dependency.ACCESS,
                    validate_access = function() return true end,
                    get_service = function() return service end,
                },
                registry = { get = function(id)
                    test.eq(id, "provider:test")
                    return {meta = {credential_schema = {fields = {{key = "endpoint_url", type = "url"}}}}}
                end },
            })
            instance.handler()
            test.eq(status, http.STATUS.BAD_REQUEST)
            test.eq(response.error, "endpoint_url must use separate credential fields")
            test.is_nil(written_endpoint)

            endpoint = "https://example.test?key=abc&code=x#fragment@alias"
            instance.handler()
            test.eq(status, http.STATUS.OK)
            test.is_true(response.success)
            test.eq(written_endpoint, endpoint)
        end)
    end)
end)
