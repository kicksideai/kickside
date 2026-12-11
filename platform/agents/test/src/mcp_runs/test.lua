-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local channel = require("channel")
local dispatcher = require("dispatcher")
local funcs = require("funcs")
local json = require("json")
local security = require("security")
local sql = require("sql")
local test = require("test")
local time = require("time")
local uuid = require("uuid")

local function dispatch(args: any): any
    local response, status = dispatcher.handle(json.encode({
        jsonrpc = "2.0", id = 1, method = args.method, params = args.params,
    }), "Bearer " .. args.token, args.session_id or "launch")
    return { response = response, status = status }
end

local function tool_call(token: string, arguments: any, session_id: string?): any
    return { token = token, method = "tools/call", session_id = session_id,
        params = { name = "Agents", arguments = arguments } }
end

local function result(reply: any): any
    test.eq(reply.status, 200, json.encode(reply.response))
    local envelope = reply.response.result
    test.not_nil(envelope, json.encode(reply.response))
    return envelope
end

local function value(reply: any): any
    local envelope = result(reply)
    test.is_false(envelope.isError, envelope.content[1].text)
    return envelope.structuredContent
end

local function credential(owner: string): string
    local actor = assert(security.new_actor(owner, { user_id = owner, status = "active" }))
    local scope = assert(security.new_scope({ assert(security.policy("app:user")) }))
    local minted, err = funcs.new():with_actor(actor):with_scope(scope):call("app.mcp_runs:mint", {
        policy = { allowed_tool_ids = { "kickside.agents.traits:agents_action" } },
    })
    test.is_nil(err, tostring(err))
    test.not_nil(minted)
    return minted.token
end

local function define_tests()
    test.describe("Detached agent delegation through MCP", function()
        test.it("returns a run id before the call deadline and later reads the retained result", function()
            local owner = uuid.v4()
            local db = assert(sql.get("app:db"))
            local _, insert_err = db:execute(
                "INSERT INTO app_users (user_id,email,password_hash) VALUES ($1,$2,$3)",
                { owner, owner .. "@example.test", "fixture" })
            test.is_nil(insert_err, tostring(insert_err))
            local _, group_err = db:execute("INSERT INTO app_user_groups (user_id,group_id) VALUES ($1,$2)",
                { owner, "app.mcp_runs:member" })
            db:release()
            test.is_nil(group_err, tostring(group_err))
            local token = credential(owner)
            local other_token = credential(owner)

            local listed = result(dispatch({ token = token, method = "tools/list" }))
            local descriptor
            for _, tool in ipairs(listed.tools) do
                if tool.name == "Agents" then
                    descriptor = tool
                    break
                end
            end
            test.not_nil(descriptor)
            test.contains(descriptor.description, "detached=true")
            test.contains(descriptor.description, "run_result")

            local future = assert(funcs.new():async("app.mcp_runs:dispatch", tool_call(token, {
                action = "delegate", detached = true, agent_id = "app.mcp_runs:agent", task = "Run the slow fixture.",
            })))
            local response_channel = future:response()
            local selected = channel.select({ response_channel:case_receive(), time.after("3s"):case_receive() })
            test.eq(selected.channel, response_channel, "MCP call exceeded its 3s deadline")
            local payload, err = future:result()
            test.is_nil(err, tostring(err))
            local started = value(payload:data())
            test.eq(type(started.run_id), "string")

            local read = { action = "run_result", run_id = started.run_id }
            local pending = value(dispatch(tool_call(token, read, "poll")))
            test.is_true(pending.status == "pending" or pending.status == "running", json.encode(pending))
            test.is_nil(pending.result)

            local deadline = time.now():add("12s")
            repeat
                time.sleep("100ms")
                pending = value(dispatch(tool_call(token, read, "poll")))
                if pending.status == "completed" then
                    test.eq(pending.result, "The slow agent finished.")
                    local blocked = result(dispatch(tool_call(other_token, read)))
                    test.is_true(blocked.isError)
                    test.eq(blocked.structuredContent.error.kind, errors.NOT_FOUND)
                    return
                end
                test.is_true(pending.status == "pending" or pending.status == "running", json.encode(pending))
            until time.now():after(deadline)
            error("Agent never completed")
        end)
    end)
end

return { dispatch = dispatch, run = test.run_cases(define_tests) }
