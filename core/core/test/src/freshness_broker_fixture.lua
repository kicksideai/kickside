-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M: any = {}

local function new_channel(name: string): table
    return {name = name, case_receive = function(self: table): table return self end}
end

function M.reset(): ()
    M.inbox, M.replies, M.dead = {}, {}, {}
    M.mark_due = false
    M.clock, M.next_message, M.reads = 1000000000, 0, 0
    M.snapshot = {cursor_id = "cursor", generation = 1, last_seq = 10, status = "active",
        component_id = "component", freshness_thread_incarnation = "thread-one",
        component_incarnation = "component-one"}
    M.registry = {CONSISTENT = "consistent", EVENTUAL = "eventual",
        register = function(): boolean return true end, unregister = function(): boolean return true end}
end

M.event = {OUTDATED = "outdated", CANCEL = "cancel"}
function M.set_options(_options: table): () end
function M.events(): table return new_channel("events") end
function M.listen(topic: string): table return new_channel(topic) end
function M.unlisten(_listener: table): () end
function M.pid(): string return "broker" end
function M.upgrade(_entry: any?, handover: table?): (table?, error?) return handover, nil end
function M.claim_singleton(): (boolean, boolean, error?) return true, false, nil end

function M.send(pid: string, topic: string, payload: table): (boolean, error?)
    if M.dead[pid] then return false, nil end
    if payload.kind == "wake" and M.mark_due then M.snapshot.due = true end
    if topic:sub(-9) ~= ":handover" then M.replies[#M.replies + 1] = payload end
    return true, nil
end
function M.now(): table
    return {unix_nano = function(): number return M.clock end}
end
function M.timer(_delay: string): table
    return {stop = function(): () end, response = function(): table return new_channel("timer") end}
end
function M.select(cases: {table}): table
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
function M.freshness_snapshot(_db: any, _thread_id: string, _address: table): (table, error?)
    M.reads = M.reads + 1
    return M.snapshot, nil
end

return M
