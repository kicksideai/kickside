-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M: any = {}

local function new_channel(name: string): table
    return {name = name, case_receive = function(self: table): table return self end}
end

function M.reset(): ()
    M.inbox, M.replies, M.dead = {}, {}, {}
    M.mark_due = false
    M.on_send = nil
    M.monitor = function(): boolean return true end
    M.after_read, M.timer_error, M.names = nil, nil, {}
    M.clock, M.next_message, M.reads = 1000000000, 0, 0
    M.snapshot = {cursor_id = "cursor", generation = 1, last_seq = 10, status = "active",
        component_id = "component", freshness_thread_incarnation = "thread-one",
        component_incarnation = "component-one"}
    M.registry = {CONSISTENT = "consistent", EVENTUAL = "eventual",
        register = function(name: string, _pid: any, mode: string): boolean
            M.names[mode] = name
            return true
        end,
        unregister = function(name: string, mode: string): boolean
            if M.names[mode] == name then M.names[mode] = nil end
            return true
        end}
end

M.event = {OUTDATED = "outdated", CANCEL = "cancel"}
function M.set_options(_options: table): () end
function M.events(): table return new_channel("events") end
function M.listen(topic: string): table return new_channel(topic) end
function M.unlisten(_listener: table): () end
function M.pid(): string return "broker" end
function M.unmonitor(_pid: string): () end
function M.upgrade(_entry: any?, handover: table?): (table?, error?) return handover, nil end
function M.claim_singleton(name: string): (boolean, boolean, error?)
    M.names.consistent = name
    return true, false, nil
end

function M.send(pid: string, topic: string, payload: table): (boolean, error?)
    if M.dead[pid] then return false, nil end
    if M.on_send then M.on_send(pid, topic, payload) end
    if payload.kind == "wake" and M.mark_due then M.snapshot.due = true end
    if topic:sub(-9) ~= ":handover" then M.replies[#M.replies + 1] = payload end
    return true, nil
end
function M.now(): table
    return {unix_nano = function(): number return M.clock end}
end
function M.timer(_delay: string): (table?, error?)
    if M.timer_error then return nil, M.timer_error end
    return {stop = function(): () end, response = function(): table return new_channel("timer") end}, nil
end
function M.after(delay: string): table
    assert(delay == "25ms")
    return new_channel("backoff")
end
function M.select(cases: any): table
    local queued = M.inbox[M.next_message + 1]
    if cases.default and (not queued or queued.channel ~= "events") then return {default = true} end
    M.next_message = M.next_message + 1
    local input = assert(M.inbox[M.next_message])
    if input.clock then M.clock = input.clock end
    if input.dead then M.dead[input.dead] = true end
    if input.seq then M.snapshot.last_seq = input.seq end
    for _, source in ipairs(cases) do
        if source.name == input.channel then return {channel = source, value = input.data} end
    end
    error("broker has no channel for " .. input.channel)
end
function M.resolve(): (string, error?) return "core", nil end
function M.get(_resource: string): (table, error?)
    return {release = function(): boolean return true end}, nil
end
function M.freshness_wake_needed(snapshot: table, target: integer): boolean
    return not snapshot.due and snapshot.last_seq < target
end
function M.freshness_snapshot(_db: any, thread_id: string, _address: table): (table?, error?)
    M.reads = M.reads + 1
    if thread_id ~= "thread" then return nil, nil end
    local snapshot = {}
    for key, value in pairs(M.snapshot) do snapshot[key] = value end
    if M.after_read then M.after_read() end
    return snapshot, nil
end

return M
