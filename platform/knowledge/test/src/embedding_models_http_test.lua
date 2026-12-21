-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local json = require("json")
local http_client = require("http_client")
local http_address = require("http_address")
local session = require("session")
local groups = require("groups")

local users: { string } = {}

local function execute(statement: string, params: any?)
    local db = assert(sql.get("app:db"))
    local _, err = db:execute(statement, params or {})
    db:release()
    if err then error(tostring(err)) end
end

local function user(): string
    local id = "knowledge-models-" .. uuid.v7()
    users[#users + 1] = id
    local db = assert(sql.get("app:db"))
    local sqlite = db:type() == sql.type.SQLITE
    db:release()
    local now = sqlite and "strftime('%s', 'now')" or "now()"
    execute("INSERT INTO app_users (user_id, email, full_name, password_hash, status, created_at, updated_at) VALUES ($1, $2, 'Test user', '!test', 'active', " .. now .. ", " .. now .. ")", { id, id .. "@knowledge.test" })
    execute("INSERT INTO app_user_groups (user_id, group_id, created_at) VALUES ($1, 'app:user', " .. now .. ")", { id })
    return id
end

local function define_tests()
    test.describe("knowledge embedding models HTTP endpoint", function()
        test.after_each(function()
            for _, id in ipairs(users) do
                execute("DELETE FROM app_user_groups WHERE user_id = $1", { id })
                execute("DELETE FROM app_users WHERE user_id = $1", { id })
            end
            users = {}
        end)

        test.it("omits dimensions when an embedding model does not advertise them", function()
            local owner = user()
            local token = assert(session.mint(assert(groups.get_user_with_groups(owner)))).token
            local res, req_err = http_client.get(assert(http_address.url("app:gateway")) .. "/api/knowledge/models", {
                headers = { Authorization = "Bearer " .. token },
            })
            test.is_nil(req_err, tostring(req_err))
            test.eq(res.status_code, 200, res.body)
            local body = assert(res.body)
            local decoded, decode_err = json.decode(body)
            test.is_nil(decode_err, tostring(decode_err))
            test.eq(decoded.success, true)
            local by_name: { [string]: any } = {}
            for _, row in ipairs(decoded.models or {}) do by_name[row.name] = row end
            local known = assert(by_name["app.models:fixture-embed"])
            test.eq(known.dimensions, 1536)
            local unknown = assert(by_name["app.models:fixture-embed-unknown-dims"])
            test.is_nil(unknown.dimensions)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
