-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local time = require("time")
local funcs = require("funcs")
local contract = require("contract")
local security = require("security")
local registry = require("registry")
local user_repo = require("user_repo")
local user_groups_repo = require("user_groups_repo")
local user_lifecycle_repo = require("user_lifecycle_repo")
local session = require("session")
local session_index = require("session_index")
local trigger_reconcile = require("trigger_reconcile")

local MINT = "kickside.users.provisioning:provisioning_mint_session"
local UID = "session_time_limit_user"
local INVALID = "Invalid value for field: max_seconds"

local function mint(args)
    args.identifier = UID
    local answer, err = funcs.call(MINT, args)
    test.is_nil(err)
    return answer
end

local function settings()
    local definition = assert(contract.get("kickside.settings:settings"))
    return assert(definition:open())
end

local function set_lifetime(value)
    local result = settings():set({namespace = "kickside.users", key = "token_expiration", value = value})
    test.eq(result.success, true, tostring(result.error))
end

local function query(statement, params)
    local db = assert(sql.get("app:db"))
    local rows, err = db:query(statement, params or {})
    db:release()
    test.is_nil(err)
    return rows
end

-- The token store keeps a timestamp with fractions; the session index keeps
-- RFC 3339 in whole seconds. Both come back as text.
local function unix(value)
    local text = tostring(value):gsub(" ", "T")
    if not text:match("[Zz]$") and not text:match("[+-]%d%d:%d%d$") then text = text .. "Z" end
    return assert(time.parse(time.RFC3339, text)):unix()
end

local function ends(token)
    local key = assert(session_index.token_key(token))
    local stored = query("SELECT expires_at FROM kickside_user_auth_tokens WHERE token_key=$1", {key})
    local indexed = query("SELECT expires_at FROM kickside_user_sessions WHERE token_key=$1", {key})
    test.eq(#stored, 1)
    test.eq(#indexed, 1)
    return unix(stored[1].expires_at), unix(indexed[1].expires_at)
end

local function valid(token)
    local store = assert(security.token_store("kickside.users.security:tokens"))
    local actor, _, err = store:validate(token)
    store:close()
    return actor ~= nil and err == nil
end

local function counts()
    return {
        tokens = query("SELECT COUNT(*) AS n FROM kickside_user_auth_tokens")[1].n,
        sessions = query("SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE user_id=$1", {UID})[1].n,
    }
end

-- Asserts that the answer, the session index and the token store share one end
-- that lies `seconds` after the call.
local function check_end(answer, seconds, before, after)
    local stored, indexed = ends(answer.token)
    test.eq(unix(answer.expires_at), indexed)
    test.is_true(indexed >= before + seconds - 1 and indexed <= after + seconds, "index end " .. indexed)
    test.is_true(stored >= indexed and stored <= indexed + 5, "store end " .. stored)
end

-- The policies that the modules give the member group, read from the registry. The harness also gives that group every
-- right (app:user), so the policies of the test application are left out, and so are the scope entries that the security
-- module derives from policies (kickside.security.scopes.*), because here they repeat app:user.
local function member_policies()
    local groups = {}
    for _, group in ipairs(assert(registry.get("kickside.users.security:module_runtime")).data.groups or {}) do groups[group] = true end
    local policies = {}
    for _, entry in ipairs(assert(registry.find({[".kind"] = "security.policy"}))) do
        local id = tostring(entry.id)
        local held = false
        for _, group in ipairs(entry.data and entry.data.groups or {}) do held = held or groups[group] == true end
        if held and id:sub(1, 4) ~= "app:" and id:sub(1, 25) ~= "kickside.security.scopes." then
            policies[#policies + 1] = assert(security.policy(id))
        end
    end
    return policies
end

-- The rights that the login handler of the users module supplies, as a module that signs a user in passes them.
local LOGIN = {"login_db_access", "login_env_read", "login_actor_create", "session_group_policy_read",
    "resolve_scope_groups", "login_role_resolve", "login_scope_compose", "login_token_mint", "login_settings_read"}

local function mint_as(policies)
    local scope = assert(security.new_scope(policies))
    local actor = assert(security.new_actor("session-time-limit-caller"))
    return funcs.new():with_actor(actor):with_scope(scope):call(MINT, {identifier = UID, max_seconds = 600})
end

local function define_tests()
    test.describe("mint_session max_seconds", function()
        test.before_each(function()
            test.not_nil((user_repo.create({user_id = UID, email = UID .. "@test.local",
                password = "testpass123", status = "active"})))
            test.not_nil((user_groups_repo.assign_user_to_group(UID, "app.security:user")))
        end)
        test.after_each(function()
            local reset = settings():unset({namespace = "kickside.users", key = "token_expiration"})
            test.eq(reset.success, true)
            test.not_nil((user_lifecycle_repo.delete_if_exists(UID)))
        end)

        test.it("gives a working sign-in that ends at one time in the answer, the index and the store", function()
            local before = time.now():unix()
            local answer = mint({max_seconds = 60})
            local after = time.now():unix()
            test.eq(answer.ok, true, tostring(answer.error))
            test.eq(answer.expiration, "60s")
            check_end(answer, 60, before, after)
            test.is_true(valid(answer.token))
        end)

        test.it("fails after 61 seconds and leaves another sign-in of the same user alone", function()
            local short = mint({max_seconds = 60})
            local long = mint({})
            test.eq(short.ok, true)
            test.eq(long.ok, true)
            test.is_true(valid(short.token))
            time.sleep("61s")
            test.is_false(valid(short.token))
            test.is_true(valid(long.token))
            local _, indexed = ends(long.token)
            test.is_true(indexed > time.now():unix())
        end)

        test.it("keeps another sign-in of the same user when the short one is cleaned up", function()
            local short = mint({max_seconds = 60})
            local long = mint({})
            test.eq(short.expiration, "60s")
            query("UPDATE kickside_user_auth_tokens SET expires_at = $1 WHERE token_key = $2",
                {"2000-01-01 00:00:00+00:00", assert(session_index.token_key(short.token))})
            time.sleep("700ms")
            test.is_false(valid(short.token))
            test.is_true(valid(long.token))
            test.eq(counts().sessions, 1)
        end)

        test.it("answers as before without the field", function()
            local before = time.now():unix()
            local answer = mint({})
            local after = time.now():unix()
            local direct = assert(session.mint(assert(user_groups_repo.get_user_with_groups(UID))))
            test.eq(answer.ok, true, tostring(answer.error))
            test.eq(answer.expiration, direct.expiration)
            test.eq(answer.expiration, "24h")
            check_end(answer, 24 * 3600, before, after)
            test.is_true(valid(answer.token))
            local fields = {}
            for key in pairs(answer) do fields[#fields + 1] = key end
            table.sort(fields)
            test.eq(table.concat(fields, ","), "expiration,expires_at,is_admin,ok,scope,token")
        end)

        test.it("refuses a value outside 60 to 86400, a fraction and a non-number before any token exists", function()
            local before = counts()
            for _, value in ipairs({59, 86401, "ten", "120", 90.5, 0, -60, true, {}}) do
                local answer = mint({max_seconds = value})
                test.eq(answer.ok, false, "accepted " .. tostring(value))
                test.is_nil(answer.token)
                test.eq(answer.error:sub(1, #INVALID), INVALID)
            end
            test.eq(counts().tokens, before.tokens)
            test.eq(counts().sessions, 0)
            for _, value in ipairs({60, 86400}) do
                test.eq(mint({max_seconds = value}).ok, true, "refused " .. value)
            end
        end)

        test.it("ends at once when an administrator blocks the user", function()
            local answer = mint({max_seconds = 120})
            test.eq(answer.expiration, "120s")
            test.is_true(valid(answer.token))
            test.not_nil((user_lifecycle_repo.update(UID, {status = "suspended"})))
            test.is_false(valid(answer.token))
            test.eq(counts().sessions, 0)
            local again = mint({max_seconds = 120})
            test.eq(again.ok, false)
            test.is_nil(again.token)
        end)

        test.it("never gives a session longer than the configured lifetime", function()
            -- Same duration in another text keeps the configured text; shorter and longer limits compare as durations.
            local cases = {
                {setting = "90s", limit = 3600, expiration = "90s", seconds = 90},
                {setting = "1440m", limit = 86400, expiration = "1440m", seconds = 86400},
                {setting = "1h30m", limit = 3600, expiration = "3600s", seconds = 3600},
                {setting = "24h", limit = 60, expiration = "60s", seconds = 60},
                {setting = "1h", limit = 3600, expiration = "1h", seconds = 3600},
                -- A configured lifetime of zero or less is never longer than the limit, so the limit holds.
                {setting = "0s", limit = 60, expiration = "60s", seconds = 60},
                {setting = "-1h", limit = 60, expiration = "60s", seconds = 60},
            }
            for _, case in ipairs(cases) do
                set_lifetime(case.setting)
                local before = time.now():unix()
                local answer = mint({max_seconds = case.limit})
                local after = time.now():unix()
                test.eq(answer.ok, true, tostring(answer.error))
                test.eq(answer.expiration, case.expiration, case.setting)
                check_end(answer, case.seconds, before, after)
            end
        end)

        test.it("keeps the end when the session is validated, the memberships grow and scopes are projected", function()
            local answer = mint({max_seconds = 300})
            test.eq(answer.expiration, "300s")
            local stored, indexed = ends(answer.token)
            test.is_true(valid(answer.token))
            test.not_nil((user_groups_repo.assign_user_to_group(UID, "app.security:admin")))
            test.not_nil((trigger_reconcile.trigger()))
            test.is_true(valid(answer.token))
            local stored_after, indexed_after = ends(answer.token)
            test.eq(stored_after, stored)
            test.eq(indexed_after, indexed)
        end)

        test.it("gives no sign-in to an ordinary member, and one with the rights of the login handler", function()
            local member = member_policies()
            test.is_true(#member > 0, "no policy of the member group")
            local before = counts()
            local refused, err = mint_as(member)
            test.is_true(err ~= nil or (type(refused) == "table" and refused.ok == false), "a member got a sign-in")
            test.is_nil(type(refused) == "table" and refused.token or nil)
            test.eq(counts().tokens, before.tokens)
            test.eq(counts().sessions, 0)
            -- Control: the same rights with those of the login handler.
            for _, name in ipairs(LOGIN) do member[#member + 1] = assert(security.policy("kickside.users.security:" .. name)) end
            local answer, call_err = mint_as(member)
            test.is_nil(call_err)
            test.eq(answer.ok, true, tostring(answer.error))
            test.eq(answer.expiration, "600s")
            test.is_true(valid(answer.token))
        end)

        test.it("is accepted through the contract and answers with the end", function()
            local definition = assert(contract.get("kickside.users:user_provisioning"))
            local provisioning = assert(definition:open())
            local before = time.now():unix()
            local answer = provisioning:mint_session({identifier = UID, max_seconds = 90})
            local after = time.now():unix()
            test.eq(answer.ok, true, tostring(answer.error))
            check_end(answer, 90, before, after)
            local refused = provisioning:mint_session({identifier = UID, max_seconds = "ten"})
            test.eq(refused.ok, false)
            test.eq(refused.error:sub(1, #INVALID), INVALID)
        end)
    end)
end
return {run = test.run_cases(define_tests)}
