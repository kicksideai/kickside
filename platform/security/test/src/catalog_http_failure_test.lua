-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local security = require("security")
local registry = require("registry")
local http_client = require("http_client")
local json = require("json")
local sql = require("sql")
local uuid = require("uuid")

local function request_scopes(): (any, table)
    local store = assert(security.token_store("app:health_http_tokens"))
    local scope = assert(security.named_scope("app:health_http_operators"))
    local token = assert(store:create(security.new_actor(uuid.v4(), {}), scope, { expiration = "5m" }))
    store:close()
    local gateway = assert(registry.get("app:gateway"))
    local port = assert(tostring(gateway.data.addr):match(":(%d+)$"))
    local router = assert(registry.get("app:api"))
    local url = "http://127.0.0.1:" .. port .. router.data.prefix .. "/security/scopes"
    local response = assert(http_client.get(url, { headers = { Authorization = "Bearer " .. tostring(token) } }))
    local body = assert(response.body)
    local decoded, decode_err = json.decode(body)
    test.is_nil(decode_err, tostring(decode_err))
    return response, decoded :: table
end

local function define_tests()
    test.describe("security scope catalog HTTP failures", function()
        for _, raw in ipairs({ "{", "false", "7", '"text"', "null" }) do
            test.it("returns HTTP 500 persisted_data for corrupt policies and recovers after delete: " .. raw, function()
                local db = assert(sql.get("app:db"))
                local slug = "http_catalog_" .. uuid.v7():gsub("-", "")
                local _, insert_err = db:execute([[INSERT INTO kickside_security_scopes
                    (slug,label,description,policies,target,internal,enabled,created_at,updated_at)
                    VALUES ($1,'','',$2,'','0','1','before','before')]], { slug, raw })
                db:release()
                test.is_nil(insert_err, tostring(insert_err))

                local ok, body_err = pcall(function()
                    local failure, body = request_scopes()
                    test.eq(failure.status_code, 500, failure.body)
                    test.is_false(body.success)
                    test.eq(type(body.error), "string")
                    test.eq(body.kind, errors.INTERNAL, failure.body)
                    test.eq(body.retryable, false)
                    test.not_nil(body.details)
                    test.eq(body.details.code, "persisted_data")
                    test.eq(body.details.field, "kickside_security_scopes.policies")

                    local check_db = assert(sql.get("app:db"))
                    local rows, read_err = check_db:query(
                        "SELECT policies, updated_at FROM kickside_security_scopes WHERE slug=$1", { slug })
                    check_db:release()
                    test.is_nil(read_err, tostring(read_err))
                    test.not_nil(rows)
                    test.eq(#(rows :: table[]), 1)
                    test.eq((rows :: table[])[1].policies, raw)
                    test.eq((rows :: table[])[1].updated_at, "before")
                end)

                local cleanup_db = assert(sql.get("app:db"))
                local _, delete_err = cleanup_db:execute("DELETE FROM kickside_security_scopes WHERE slug=$1", { slug })
                cleanup_db:release()
                test.is_nil(delete_err, tostring(delete_err))
                if not ok then error(body_err) end

                local healthy, healthy_body = request_scopes()
                test.eq(healthy.status_code, 200, healthy.body)
                test.is_true(healthy_body.success)
                test.eq(type(healthy_body.scopes), "table")
            end)
        end
    end)
end

return { run = test.run_cases(define_tests) }
