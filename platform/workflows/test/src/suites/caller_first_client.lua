-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A Dataflow client whose caller owns every run it executes: the orchestrator
-- holds the workflow's name before the activation exists, so every safety scan
-- finds the owner.
local client = require("client")
local funcs = require("funcs")

local M = {}

function M.new(): (any, any?)
    local c, err = client.new()
    if err or not c then return nil, err end
    local activate, answered = c.activate, channel.new(1)
    local owner: string? = nil
    c.activate = function(self: any, dataflow_id: string, options: any): (any?, any?)
        local topic = "engine_owned.ready." .. dataflow_id
        local ready = process.listen(topic)
        local caller = tostring(process.pid())
        coroutine.spawn(function()
            local result, call_err = funcs.new():call("app:engine_owned_orchestrator", {
                dataflow_id = dataflow_id, caller = caller, ready = topic,
            })
            answered:send({ result = result, err = call_err })
        end)
        local first = channel.select({ ready:case_receive(), answered:case_receive() })
        process.unlisten(ready)
        if first.channel ~= ready then return nil, first.value.err or "the orchestrator does not start" end
        if first.value.error then return nil, first.value.error end
        owner = first.value.pid
        return activate(self, dataflow_id, options)
    end
    local executor: any = {}
    executor.with_actor = function(self: any): any return self end
    executor.with_scope = executor.with_actor
    executor.call = function(_self: any, _id: string, args: any): (any?, any?)
        process.send(owner :: string, "engine_owned.start", args)
        local answer = answered:receive()
        return answer.result, answer.err
    end
    c._deps = setmetatable({ funcs = { new = function(): any return executor end } }, { __index = c._deps })
    return c, nil
end

return M
