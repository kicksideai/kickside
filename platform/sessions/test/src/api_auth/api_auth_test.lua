-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local registry = require("registry")
local security = require("security")
local test = require("test")

local favorite = require("favorite")

local function make_req(body: any, body_err: any?)
    return {
        body_json = function()
            return body, body_err
        end,
    }
end

local function make_res(): (any, any)
    local state: any = { status = nil, body = nil, content_type = nil }
    return {
        set_content_type = function(_, ct) state.content_type = ct end,
        set_status = function(_, code) state.status = code end,
        write_json = function(_, payload) state.body = payload end,
    }, state
end

local function make_actor(id: string)
    return { id = function() return id end }
end

local function invoke_favorite(actor: any, body: any, sessions: any): (any, { any }, { any })
    local req = make_req(body, nil)
    local res, state = make_res()
    local writes: { any } = {}
    local notices: { any } = {}

    local svc = favorite.new({
        http = {
            STATUS = http.STATUS,
            CONTENT = http.CONTENT,
            request = function() return req end,
            response = function() return res end,
        },
        security = {
            actor = function() return actor end,
        },
        session_repo = {
            get = function(session_id: string, owner_id: string)
                local row = sessions[session_id]
                if not row or row.owner_id ~= owner_id then return nil, nil end
                return row, nil
            end,
        },
        session_writer = {
            new = function(session_id: string)
                return {
                    update_meta = function(_, updates: any)
                        writes[#writes + 1] = { session_id = session_id, updates = updates }
                        return true, nil
                    end,
                }, nil
            end,
        },
        upstream = {
            notify_external = function(session_id: string, updates: any, actor_id: string)
                notices[#notices + 1] = { session_id = session_id, updates = updates, actor_id = actor_id }
                return true, nil
            end,
        },
    })
    svc.handler()
    return state, writes, notices
end

local function define_tests()
    test.describe("Sessions API negative-auth and multi-user isolation", function()
        test.it("rejects unauthenticated requests to favorite with 401 and performs no writes", function()
            local sessions = {
                ["sess-alice"] = { owner_id = "alice", public_meta = { note = "keep" }, last_message_date = 123 },
            }
            local state, writes, notices = invoke_favorite(nil, { session_id = "sess-alice", favorite = true }, sessions)
            test.eq(state.status, http.STATUS.UNAUTHORIZED)
            test.is_false(state.body.success)
            test.eq(#writes, 0)
            test.eq(#notices, 0)
        end)

        test.it("denies a foreign user from reading or toggling another user's session", function()
            local sessions = {
                ["sess-alice"] = { owner_id = "alice", public_meta = { note = "private" }, last_message_date = 456 },
            }
            local state, writes, notices = invoke_favorite(
                make_actor("bob"),
                { session_id = "sess-alice", favorite = true },
                sessions
            )
            test.eq(state.status, http.STATUS.NOT_FOUND)
            test.is_false(state.body.success)
            test.eq(#writes, 0, "foreign user must not mutate owner session")
            test.eq(#notices, 0, "foreign user must not emit upstream events")
        end)

        test.it("rejects malformed favorite payloads without mutating sessions", function()
            local sessions = {
                ["sess-alice"] = { owner_id = "alice", public_meta = {}, last_message_date = 789 },
            }
            local s1, w1 = invoke_favorite(make_actor("alice"), { favorite = true }, sessions)
            test.eq(s1.status, http.STATUS.BAD_REQUEST)
            test.eq(#w1, 0)

            local s2, w2 = invoke_favorite(make_actor("alice"), { session_id = "sess-alice", favorite = "yes" }, sessions)
            test.eq(s2.status, http.STATUS.BAD_REQUEST)
            test.eq(#w2, 0)
        end)

        test.it("allows only the session owner to favorite while preserving public_meta and last_message_date", function()
            local sessions = {
                ["sess-alice"] = { owner_id = "alice", public_meta = { pinned_label = "ops" }, last_message_date = 999 },
            }
            local state, writes, notices = invoke_favorite(
                make_actor("alice"),
                { session_id = "sess-alice", favorite = true },
                sessions
            )
            test.eq(state.status, http.STATUS.OK)
            test.is_true(state.body.success)
            test.is_true(state.body.favorite)
            test.eq(#writes, 1)
            test.eq(writes[1].session_id, "sess-alice")
            test.eq(writes[1].updates.public_meta.pinned_label, "ops")
            test.is_true(writes[1].updates.public_meta.favorite)
            test.eq(writes[1].updates.last_message_date, 999)
            test.eq(#notices, 1)
            test.eq(notices[1].actor_id, "alice")
        end)

        test.it("restricts session endpoints strictly via module_access and denies unlisted endpoints", function()
            local policy = assert(security.policy("kickside.sessions.security:module_access"))
            local member = assert(security.new_actor("sess-member", {}))
            for _, ep in ipairs({
                "kickside.sessions.api:favorite.endpoint",
                "kickside.sessions.api:start_token.endpoint",
            }) do
                local ep_entry, ep_err = registry.get(ep)
                test.is_nil(ep_err, ep)
                test.not_nil(ep_entry, ep)
                test.eq(policy:evaluate(member, "access", ep), "allow", ep)
                test.eq(policy:evaluate(member, "funcs.call", ep), "undefined", ep)
            end
            test.eq(policy:evaluate(member, "access", "kickside.sessions.api:admin.endpoint"), "undefined")
            test.eq(policy:evaluate(member, "access", "wippy.session:other.endpoint"), "undefined")
        end)

        test.it("attaches service-only ENCRYPTION_KEY policy exclusively to start_token", function()
            local policy = assert(security.policy("kickside.sessions.api:start_token_key_access"))
            local member = assert(security.new_actor("sess-member", {}))
            test.eq(policy:evaluate(member, "env.get", "ENCRYPTION_KEY"), "allow")
            test.eq(policy:evaluate(member, "env.get", "OPENAI_API_KEY"), "undefined")
            local entry, err = registry.get("kickside.sessions.api:start_token")
            test.is_nil(err)
            test.not_nil(entry)
            local policies = entry.data and entry.data.security and entry.data.security.policies or {}
            local attached = false
            for _, p in ipairs(policies) do
                if p == "kickside.sessions.api:start_token_key_access" then attached = true end
            end
            test.is_true(attached, "start_token must attach start_token_key_access so members can pack start tokens")
        end)

        test.it("redacts internal 5xx errors in favorite while preserving 4xx client errors", function()
            local req = make_req({ session_id = "sess-alice", favorite = true }, nil)
            local res, state = make_res()
            local svc = favorite.new({
                http = {
                    STATUS = http.STATUS,
                    CONTENT = http.CONTENT,
                    request = function() return req end,
                    response = function() return res end,
                },
                security = { actor = function() return make_actor("alice") end },
                session_repo = {
                    get = function()
                        return nil, errors.new({
                            kind = errors.INTERNAL,
                            message = "pq: column sessions.secret_col does not exist",
                            details = { code = "DB_READ", cause = "internal sql trace" },
                        })
                    end,
                },
                session_writer = { new = function() return nil, "unused" end },
                upstream = { notify_external = function() return true end },
            })
            svc.handler()
            test.eq(state.status, http.STATUS.INTERNAL_ERROR)
            test.is_false(state.body.success)
            test.eq(state.body.error, "Internal server error")
            test.is_nil((tostring(state.body.error):find("secret_col", 1, true)))
            test.is_nil(state.body.details)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
