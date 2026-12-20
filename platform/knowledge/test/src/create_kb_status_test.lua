-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local json = require("json")
local http_client = require("http_client")
local http_address = require("http_address")
local session = require("session")
local groups = require("groups")
local fixture = require("fixture")

local users: { string } = {}

local function execute(statement: string, params: any?)
    local db = assert(sql.get("app:db"))
    local _, err = db:execute(statement, params or {})
    db:release()
    if err then error(tostring(err)) end
end

local function user(): string
    local id = "create-status-" .. uuid.v7()
    users[#users + 1] = id
    local db = assert(sql.get("app:db"))
    local sqlite = db:type() == sql.type.SQLITE
    db:release()
    local now = sqlite and "strftime('%s', 'now')" or "now()"
    execute("INSERT INTO app_users (user_id, email, full_name, password_hash, status, created_at, updated_at) VALUES ($1, $2, 'Test user', '!test', 'active', " .. now .. ", " .. now .. ")", { id, id .. "@knowledge.test" })
    execute("INSERT INTO app_user_groups (user_id, group_id, created_at) VALUES ($1, 'app:user', " .. now .. ")", { id })
    return id
end

local function create(owner: string, body: any): any
    local token = assert(session.mint(assert(groups.get_user_with_groups(owner)))).token
    local response, err = http_client.request("POST", assert(http_address.url("app:gateway")) .. "/api/knowledge/create", {
        headers = { Authorization = "Bearer " .. token, ["Content-Type"] = "application/json" },
        body = assert(json.encode(body)),
    })
    test.is_nil(err, tostring(err))
    return response
end

local function define_tests()
    test.describe("knowledge base create over HTTP", function()
        test.after_each(function()
            for _, id in ipairs(users) do
                execute("DELETE FROM app_user_groups WHERE user_id = $1", { id })
                execute("DELETE FROM app_users WHERE user_id = $1", { id })
            end
            users = {}
        end)

        test.it("answers with a typed setup requirement when a model class is empty", function()
            local response = create(user(), {
                name = "Missing extraction model", kb_type = "config_refused", embedding_model = "class:embed",
                config = { extraction_model = "class:knowledge-fixture-unassigned" },
            })
            test.eq(response.status_code, 400, response.body)
            local body = assert(json.decode(response.body))
            test.is_false(body.success)
            test.eq(body.kind, errors.INVALID)
            test.eq(body.details.code, "knowledge_model_required")
            test.eq(body.details.model, "class:knowledge-fixture-unassigned")
            test.contains(body.error, "A model is required")
            test.contains(body.error, "System > Models")
        end)

        test.it("answers 400 with the engine's validation error for an invalid config", function()
            local response = create(user(), {
                name = "Refused config", kb_type = "config_refused", embedding_model = "fixture-embedding",
                config = { extraction_model = "fixture-small-output" },
            })
            test.eq(response.status_code, 400, response.body)
            local body = assert(json.decode(response.body))
            test.is_false(body.success)
            test.contains(body.error, fixture.REFUSAL)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
