local test = require("test")
local http_errors = require("http_errors")
local canonical_json = require("canonical_json")
local kinds = {errors.NOT_FOUND, errors.ALREADY_EXISTS, errors.INVALID, errors.PERMISSION_DENIED,
    errors.UNAVAILABLE, errors.INTERNAL, errors.CANCELED, errors.CONFLICT, errors.TIMEOUT, errors.RATE_LIMITED, errors.UNKNOWN, "future_kind"}
local public_message_by_status = {
    [500] = "Internal server error",
    [503] = "Service unavailable",
    [504] = "Request timed out",
}
local function encoded(value: any): string
    local result, err = canonical_json.encode(value)
    if err then error(err) end
    if not result then error(errors.new({kind = errors.INTERNAL, retryable = false, message = "HTTP response guard requires JSON result"})) end
    return result
end
return {run = test.run_cases(function()
    test.describe("native HTTP response payloads", function()
        for _, kind in ipairs(kinds) do
            for _, policy in ipairs({{}, {retryable = false}, {retryable = true}}) do
                for _, detailed in ipairs({false, true}) do
                    test.it(kind .. "/" .. tostring(policy.retryable) .. "/" .. tostring(detailed), function()
                        local raw_sql = 'sqlite3: SQLITE_ERROR: no such table: internal_secret_tokens'
                        local source = errors.new({kind = kind, retryable = policy.retryable, message = raw_sql,
                            details = detailed and {
                                code = "http_response_dependency",
                                nested = {marker = "kept"},
                                cause = {kind = errors.INTERNAL, message = "secret cause sql"},
                            } or nil})
                        local status = http_errors.classify(source)
                        local body = http_errors.response(source)
                        if status >= 500 then
                            local expected: { [string]: any } = {
                                success = false,
                                error = public_message_by_status[status] or "Internal server error",
                                kind = source:kind(),
                                retryable = source:retryable(),
                            }
                            if detailed then expected.details = {code = "http_response_dependency"} end
                            test.eq(encoded(body), encoded(expected))
                            test.is_nil((encoded(body):find("internal_secret_tokens", 1, true)))
                            test.is_nil((encoded(body):find("secret cause sql", 1, true)))
                        else
                            test.eq(encoded(body), encoded({success = false, error = source:message(), kind = source:kind(),
                                retryable = source:retryable(), details = source:details()}))
                        end
                        test.eq(source:kind(), kind)
                        test.eq(encoded(source:details()), encoded(detailed and {
                            code = "http_response_dependency",
                            nested = {marker = "kept"},
                            cause = {kind = errors.INTERNAL, message = "secret cause sql"},
                        } or nil))
                    end)
                end
            end
        end
        for _, message in ipairs({"bad_request", "forbidden", "not_found", "conflict", "pq: syntax error at or near SELECT", "not found permission denied"}) do
            test.it("opaque failure/" .. message, function()
                local source = errors.new({kind = errors.UNKNOWN, message = message})
                local body = http_errors.response(message)
                test.eq(encoded(body), encoded({success = false, error = "Internal server error", kind = source:kind(), retryable = source:retryable()}))
                test.eq(select(1, http_errors.classify(source)), 500)
            end)
        end
        test.it("drops 5xx details when no string code is present and honors explicit safe message", function()
            local err = errors.new({
                kind = errors.INTERNAL,
                retryable = false,
                message = "pq: permission denied for table app_bootstrap",
                details = {cause = {message = "raw cause"}, sql = "UPDATE app_bootstrap"},
            })
            local default_body = http_errors.response(err)
            test.eq(default_body.error, "Internal server error")
            test.is_nil(default_body.details)

            local curated_body = http_errors.response(err, {message = "Workspace setup failed"})
            test.eq(curated_body.error, "Workspace setup failed")
            test.is_nil(curated_body.details)
        end)
    end)
end)}
