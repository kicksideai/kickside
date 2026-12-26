local test = require("test")
local adapter = require("adapter")
local create = require("create")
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
    local expected_error = expected_status >= 500
        and (metadata and "update failed" or "failed to verify access")
        or tostring(failure)
    local expected = { success = false, error = expected_error }
    
    test.eq(encode(response), encode(expected))
end

return test.run_cases(function()
    test.describe("Connection creation probe errors", function()
        test.it("redacts declared credentials even inside encoded data and deletes the failed connection", function()
            local code, result, deleted
            local http_double = {
                CONTENT = http.CONTENT, STATUS = http.STATUS,
                request = function() return {body = function()
                    return '{"name":"fixture","impl_id":"app.client_test:binding","validate":true,"private_context":{"account":"fixture-user","credentials":{"passphrase":"fixture/key"}}}'
                end} end,
                response = function() return {
                    set_content_type = function() end,
                    set_status = function(_, value) code = value end,
                    write_json = function(_, value) result = value end,
                } end,
            }
            local registry = {get = function() return {
                kind = "contract.binding", data = {contracts = {{contract = "kickside.connection:connection"}}},
                meta = {secret_fields = {{path = {"credentials", "passphrase"}, type = "string"}}},
            } end}
            local service = {
                register = function() return {success = true, component_id = "failed-fixture"} end,
                delete = function(_, args) deleted = args.component_id; return {success = true} end,
            }
            local component = {
                ACCESS = dependency.ACCESS,
                get_service = function() return service end,
                open = function() return {test_connection = function()
                    return {success = false, error = "Invalid project for fixture/key (Basic Zml4dHVyZS11c2VyOmZpeHR1cmUva2V5)"}
                end} end,
            }
            create.new({http = http_double, component = component, registry = registry}).handler()
            test.eq(code, 400)
            test.eq(deleted, "failed-fixture")
            test.is_false(result.success)
            test.eq(result.error, "connection test failed: Invalid project for [redacted] (Basic [redacted])")
            test.is_nil(result.code)
        end)
    end)
    test.describe("Connection creation cleanup", function()
        test.it("tells the caller when the refused connection could not be removed", function()
            local code, result
            local http_double = {
                CONTENT = http.CONTENT, STATUS = http.STATUS,
                request = function() return {body = function()
                    return '{"name":"fixture","impl_id":"app.client_test:binding","validate":true,"private_context":{"account":"fixture-user","credentials":{"passphrase":"fixture/key"}}}'
                end} end,
                response = function() return {
                    set_content_type = function() end,
                    set_status = function(_, value) code = value end,
                    write_json = function(_, value) result = value end,
                } end,
            }
            local registry = {get = function() return {
                kind = "contract.binding", data = {contracts = {{contract = "kickside.connection:connection"}}},
                meta = {secret_fields = {{path = {"credentials", "passphrase"}, type = "string"}}},
            } end}
            local service = {
                register = function() return {success = true, component_id = "stuck-fixture"} end,
                delete = function() return nil, errors.new({kind = errors.UNAVAILABLE, message = "delete unavailable for fixture/key"}) end,
            }
            local component = {
                ACCESS = dependency.ACCESS,
                get_service = function() return service end,
                open = function() return {test_connection = function() return {success = false, error = "refused"} end} end,
            }
            create.new({http = http_double, component = component, registry = registry}).handler()
            test.eq(code, 500)
            test.is_false(result.success)
            test.eq(result.stage, "cleanup")
            test.eq(result.error, "connection test failed: refused; the unchecked connection could not be removed: delete unavailable for [redacted]")
        end)
    end)
    test.describe("Connection creation verdicts", function()
        local function create_with(opened: any): (any, any, any)
            local code, result, deleted
            local http_double = {
                CONTENT = http.CONTENT, STATUS = http.STATUS,
                request = function() return {body = function()
                    return '{"name":"fixture","impl_id":"app.client_test:binding","validate":true,"private_context":{"account":"fixture-user","credentials":{"passphrase":"fixture/key"}}}'
                end} end,
                response = function() return {
                    set_content_type = function() end,
                    set_status = function(_, value) code = value end,
                    write_json = function(_, value) result = value end,
                } end,
            }
            local registry = {get = function() return {
                kind = "contract.binding", data = {contracts = {{contract = "kickside.connection:connection"}}},
                meta = {secret_fields = {{path = {"credentials", "passphrase"}, type = "string"}}},
            } end}
            local service = {
                register = function() return {success = true, component_id = "verdict-fixture"} end,
                delete = function(_, args) deleted = args.component_id; return {success = true} end,
            }
            local component = {
                ACCESS = dependency.ACCESS,
                get_service = function() return service end,
                open = function() return {test_connection = opened} end,
            }
            create.new({http = http_double, component = component, registry = registry}).handler()
            return code, result, deleted
        end

        test.it("refuses a provider answer that is not a successful verdict", function()
            for label, answer in pairs({ empty = {}, no_flag = {details = {}}, text = "ok", flag_text = {success = "true"} }) do
                local code, result, deleted = create_with(function() return answer end)
                test.eq(code, 400, label)
                test.is_false(result.success, label)
                test.eq(deleted, "verdict-fixture", label)
            end
            local code, result, deleted = create_with(function() return nil end)
            test.eq(code, 400)
            test.is_false(result.success)
            test.eq(deleted, "verdict-fixture")
        end)

        test.it("accepts a successful verdict", function()
            local code, result, deleted = create_with(function() return {success = true} end)
            test.eq(code, 200)
            test.is_true(result.success)
            test.eq(result.component_id, "verdict-fixture")
            test.is_nil(deleted)
        end)

        test.it("reports an unreachable provider as unavailable and a slow one as a timeout", function()
            for _, row in ipairs({ { errors.UNAVAILABLE, 503 }, { errors.TIMEOUT, 504 } }) do
                local code, result, deleted = create_with(function()
                    return nil, errors.new({kind = row[1], message = "provider down"})
                end)
                test.eq(code, row[2], row[1])
                test.is_false(result.success)
                test.eq(deleted, "verdict-fixture")
            end
        end)
    end)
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
end)
