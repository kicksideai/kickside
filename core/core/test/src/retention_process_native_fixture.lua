local M = {stage = "", source = nil, claims = 0, registers = 0, subscribes = 0,
    acquisitions = 0, recoveries = 0, migrations = 0, order = "", unregisters = 0, unlistens = 0, closes = 0, releases = 0, selects = 0, wakes = 0, responses = {}}
local function mailbox(): any
    return {case_receive = function(self: any): table return {channel = self} end,
        receive = function(): (any, boolean) return nil, false end, close = function() end}
end
M.process_events = mailbox()
function M.new(_size: integer): any return M.process_events end
function M.reset(stage: string, source: any)
    M.stage, M.source = stage, source
    M.responses, M.wakes = {}, 0
    M.release_batches, M.release_batch_sizes, M.release_burst_remaining = 0, {}, 0
    M.deadlines, M.deadlines_at_wake, M.timer_retained = 0, nil, false
    M.claims, M.registers, M.subscribes, M.acquisitions, M.recoveries = 0, 0, 0, 0, 0
    M.migrations, M.order = 0, ""
    M.unregisters, M.unlistens, M.closes, M.releases, M.selects = 0, 0, 0, 0, 0
end
function M.claim(name: string, events: any): (boolean?, boolean, error?)
    M.claims = M.claims + 1
    M.order = M.order .. "claim,"
    if M.responses.claim then return M.responses.claim.value, M.responses.claim.cancel == true, M.responses.claim.error end
    if M.stage == "claim" then return nil, false, M.source end
    if M.stage == "cancel" then return nil, true, nil end
    return true, false, nil
end
function M.register(name: string, value: any, consistency: any): (boolean?, error?)
    M.registers = M.registers + 1
    if M.responses.register then return M.responses.register.value, nil end
    if M.stage == "register" then return nil, M.source end
    return true, nil
end
function M.unregister(name: string, consistency: any): (boolean, error?)
    M.unregisters = M.unregisters + 1
    return true, nil
end
function M.listen(topic: string): any return mailbox() end
function M.unlisten(ch: any): () M.unlistens = M.unlistens + 1 end
function M.subscription(): any
    return {channel = function(self: any): any return mailbox() end,
        close = function(self: any): () M.closes = M.closes + 1 end}
end
function M.subscribe(source: string, event: string): (any, error?)
    M.subscribes = M.subscribes + 1
    if M.responses.subscribe then return M.responses.subscribe.value, nil end
    if M.stage == "subscribe" then return nil, M.source end
    return M.subscription(), nil
end
function M.ready(): (boolean?, error?)
    M.migrations = M.migrations + 1
    M.order = M.order .. "migrations,"
    if M.stage == "migrations" then return nil, M.source end
    return true, nil
end
function M.get(id: string): (any, error?)
    M.acquisitions = M.acquisitions + 1
    M.order = M.order .. "acquire,"
    if M.responses.acquire then return M.responses.acquire.value, nil end
    if M.stage == "acquire" then return nil, M.source end
    return {release = function(self: any): () M.releases = M.releases + 1 end}, nil
end
function M.recover(db: any, pid: string, _traversal: table?): (any, error?)
    M.recoveries = M.recoveries + 1
    M.order = M.order .. "recover,"
    if M.responses.recover then return M.responses.recover.value, nil end
    if M.stage == "recover" then return nil, M.source end
    return {}, nil
end
function M.select(cases: table): table
    M.selects = M.selects + 1
    if M.stage == "lifecycle_closed" then
        return {channel = M.process_events, ok = false}
    end
    if M.stage == "scoped_wake" then
        if #cases == 2 then return {default = true} end
        if M.selects == 1 then
            return {channel = cases[3].channel,
                value = {kind = "events_appended", owner_locator = "test:owner"}, ok = true}
        end
        M.timer_retained = #cases == 5
    end
    if M.stage == "burst_releases_same_owner" or M.stage == "burst_releases_many_owners" then
        if M.release_burst_remaining > 0 then
            local idx = 1201 - M.release_burst_remaining
            M.release_burst_remaining = M.release_burst_remaining - 1
            local owner_id = M.stage == "burst_releases_same_owner" and "shared-project" or ("owner-" .. tostring(idx))
            local release_ch = cases.default and cases[2].channel or cases[4].channel
            return {
                channel = release_ch,
                value = {
                    kind = "lease_released",
                    job_id = "job-" .. tostring(idx),
                    owner_locator = { kind = "component", id = owner_id },
                },
                ok = true,
            }
        end
        if cases.default then return { default = true } end
    end
    return {channel = M.process_events,
        value = {kind = M.stage == "wake" and M.selects == 1 and "wake" or "cancel"}, ok = true}
end
function M.wake(db: any, pid: string, change: table, _traversal: table?): (any, error?)
    M.wakes = M.wakes + 1
    M.deadlines_at_wake = M.deadlines
    if M.responses.wake then return M.responses.wake.value, nil end
    return {}, nil
end
function M.wakes_batch(db: any, pid: string, changes: table[], traversal: table?): (any, error?)
    assert(#changes == 1 and changes[1].owner_locator == "test:owner")
    return M.wake(db, pid, changes[1], traversal)
end
function M.releases_batch(_db: any, _pid: string, changes: table[]): (any, error?)
    M.release_batches = M.release_batches + 1
    M.release_batch_sizes[M.release_batches] = #changes
    if M.stage == "burst_releases_many_owners" then
        assert(#changes == 1 and changes[1].kind == "continue" and changes[1].owner_locator == nil)
    elseif M.stage == "burst_releases_same_owner" then
        assert(#changes == 1 and changes[1].kind == "lease_released")
    end
    return {}, nil
end
function M.deadline(_db: any, _pid: string, _traversal: table?): (any, error?)
    M.deadlines = M.deadlines + 1
    return {}, nil
end
return M
