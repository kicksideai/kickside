local proc_supervisor = require("proc_supervisor")
-- Event-driven Core retention. Boot recovery handles durable eligibility that
-- arose while the service was absent; thereafter only state-change messages,
-- registry commits, and the rotation's wake-up hint trigger a pass.

local sql = require("sql")
local channel = require("channel")
local time = require("time")
local process = require("process")
local events = require("events")
local core_db = require("core_db")
local runner = require("runner")
local notifier = require("notifier")
local lease_release = require("lease_release")
local migrations = require("migrations")

local MAX_WAKE_DRAIN = 10000
local MAX_COALESCED_SCOPED = 32

local REGISTRY_SOURCE = "registry"
local REGISTRY_EVENT = "registry.commit"

type WakeBucket = {
    unscoped: table?,
    scoped: table[],
    seen: { [string]: boolean },
    collapsed: boolean,
    is_release: boolean,
}

local function new_bucket(is_release: boolean): WakeBucket
    return { unscoped = nil, scoped = {}, seen = {}, collapsed = false, is_release = is_release }
end

local function scope_key(change: table, is_release: boolean): string?
    local locator = change.owner_locator
    if locator == nil then return nil end
    if type(locator) == "table" then
        local loc = locator :: table
        local loc_kind = type(loc.kind) == "string" and loc.kind or ""
        local loc_id = type(loc.id) == "string" and loc.id or ""
        if loc_id == "" then return nil end
        if is_release and loc_kind == "user" and type(change.job_id) == "string" and change.job_id ~= "" then
            return "u\0" .. loc_id .. "\0" .. change.job_id
        end
        return "o\0" .. loc_kind .. "\0" .. loc_id .. "\0" .. tostring(change.kind)
    end
    return "s\0" .. tostring(locator) .. "\0" .. tostring(change.kind)
end

-- Coalesce wakes online while draining so a burst cannot leave unread messages
-- in the mailbox or multiply into thousands of redundant owner passes.
local function add_wake(bucket: WakeBucket, change: table): ()
    if bucket.collapsed then return end
    if change.owner_locator == nil then
        if not bucket.unscoped then bucket.unscoped = change end
        return
    end
    local key = scope_key(change, bucket.is_release)
    if key ~= nil then
        if bucket.seen[key] then return end
        bucket.seen[key] = true
    end
    if #bucket.scoped >= MAX_COALESCED_SCOPED then
        bucket.collapsed = true
        bucket.scoped = {}
        bucket.seen = {}
        bucket.unscoped = { kind = bucket.is_release and "continue" or "owner_eligibility_changed" }
        return
    end
    bucket.scoped[#bucket.scoped + 1] = change
end

local function flush_bucket(bucket: WakeBucket): table[]
    local out: table[] = {}
    if bucket.unscoped ~= nil then out[#out + 1] = bucket.unscoped end
    for _, item in ipairs(bucket.scoped) do out[#out + 1] = item end
    return out
end

local function unavailable(message: string, cause: error?): error
    if cause then return errors.wrap(cause, message) end
    return errors.new({message = message, kind = errors.UNAVAILABLE, retryable = true})
end

local function response_failure(message: string, field: string): error
    return errors.new({message = message, kind = errors.INTERNAL, retryable = false,
        details = {code = "retention_process_response", field = field}})
end

local function has_methods(value: any, methods: { string }): boolean
    if type(value) ~= "table" and type(value) ~= "userdata" then return false end
    for _, method in ipairs(methods) do
        if type(value[method]) ~= "function" then return false end
    end
    return true
end

local function pass_deadline(value: any, field: string): (integer?, error?)
    if type(value) ~= "table" then
        return nil, response_failure("retention runner returns no pass report", field)
    end
    local deadline = value.deadline_ms
    if deadline ~= nil and (type(deadline) ~= "number" or deadline ~= math.floor(deadline)
        or deadline == math.huge or deadline == -math.huge) then
        return nil, response_failure("retention runner returns a malformed deadline", field)
    end
    return deadline :: integer?, nil
end

local function earliest(left: integer?, right: integer?): integer?
    if left == nil or right == nil then return left or right end
    return math.min(left, right)
end

local function close(db: sql.DB?, subscription: any?, changes: any?, releases: any?, timer: any?): ()
    if timer then timer:stop() end
    process.registry.unregister(notifier.NAME, process.registry.CONSISTENT)
    if subscription then subscription:close() end
    if changes then process.unlisten(changes) end
    if releases then process.unlisten(releases) end
    process.registry.unregister(lease_release.NAME, process.registry.CONSISTENT)
    if db then db:release() end
end

local function main(): (any?, error?)
    local pid = tostring(process.pid())
    local process_events = process.events()
    local changes = process.listen(notifier.TOPIC)
    -- Committed eligibility changes reach this process through the notifier's name.
    local registered, cancelled, register_err = proc_supervisor.claim_singleton(notifier.NAME, process_events)
    if register_err or cancelled or registered ~= true then
        process.unlisten(changes)
        if register_err then return nil, unavailable("Core retention process registration failed", register_err) end
        if cancelled then return nil, nil end
        return nil, response_failure("Core retention process registration returns no claim", "singleton.claim")
    end

    local releases = process.listen(lease_release.TOPIC)
    local release_registered, release_register_err = process.registry.register(lease_release.NAME, nil, process.registry.CONSISTENT)
    if release_register_err or release_registered ~= true then
        close(nil, nil, changes, releases)
        if release_register_err then
            return nil, unavailable("Core retention lease listener registration failed", release_register_err)
        end
        return nil, response_failure("Core retention lease registration returns no claim", "lease.register")
    end

    -- Subscribe before the boot recovery read so registry changes cannot fall
    -- between the snapshot and the live event channel.
    local subscription, subscribe_err = events.subscribe(REGISTRY_SOURCE, REGISTRY_EVENT)
    if subscribe_err then
        close(nil, nil, changes, releases)
        return nil, unavailable("Core retention registry subscription failed", subscribe_err)
    end
    if not has_methods(subscription, {"channel", "close"}) then
        close(nil, has_methods(subscription, {"close"}) and subscription or nil, changes, releases)
        return nil, response_failure("Core retention registry returns no subscription", "events.subscription")
    end
    local registry_events = subscription:channel()
    if not has_methods(registry_events, {"case_receive"}) then
        close(nil, subscription, changes, releases)
        return nil, response_failure("Core retention subscription returns no channel", "events.channel")
    end

    local ready, ready_err = migrations.ready()
    if ready_err or not ready then
        close(nil, subscription, changes, releases)
        return nil, unavailable("Core migrations not applied", ready_err)
    end

    local db, db_err = sql.get(core_db.id() :: string)
    if db_err then
        close(nil, subscription, changes, releases)
        return nil, unavailable("Core retention database unavailable", db_err)
    end
    if not has_methods(db, {"release"}) then
        close(nil, subscription, changes, releases)
        return nil, response_failure("Core retention SQL acquisition returns no database", "sql.get")
    end

    -- The lifecycle channel is unbuffered. Keep a receiver waiting while
    -- retention is busy so control events can precede the next ready wake.
    local control = channel.new(1)
    coroutine.spawn(function()
        while true do
            local event, open = process_events:receive()
            if not open then
                control:close()
                return
            end
            control:send(event)
        end
    end)

    -- All wakes, including coalesced continuations, share the current position.
    local traversal = {}
    local initial, initial_err = runner.recover(db :: sql.DB, pid, traversal)
    if initial_err then
        close(db :: sql.DB, subscription, changes, releases)
        return nil, initial_err
    end
    local deadline_ms, initial_report_err = pass_deadline(initial, "runner.recover")
    if initial_report_err then
        close(db :: sql.DB, subscription, changes, releases)
        return nil, initial_report_err
    end

    local timer: any = nil
    local timer_deadline: integer? = nil
    while true do
        local cases = {
            control:case_receive(),
            registry_events:case_receive(),
            changes:case_receive(),
            releases:case_receive(),
        }
        local timer_channel: any = nil
        local elapsed = false
        if deadline_ms ~= nil then
            local now_ms = math.floor(time.now():unix_nano() / 1000000)
            elapsed = deadline_ms ~= 0 and (deadline_ms :: integer) <= now_ms
            if timer_deadline ~= deadline_ms then
                if timer then timer:stop() end
                local timer_err
                timer, timer_err = time.timer(tostring(math.max(1, (deadline_ms :: integer) - now_ms)) .. "ms")
                if timer_err then
                    close(db :: sql.DB, subscription, changes, releases, timer)
                    return nil, errors.wrap(timer_err, "Core retention timer creation failed")
                end
                timer_deadline = deadline_ms
            end
            timer_channel = timer:response()
            cases[#cases + 1] = timer_channel:case_receive()
        elseif timer then
            timer:stop()
            timer, timer_deadline = nil, nil
        end

        local selected = channel.select(cases)
        if selected.channel == control then
            if selected.ok == false then
                close(db :: sql.DB, subscription, changes, releases, timer)
                return nil, unavailable("Core retention lifecycle channel closed", nil)
            end
            local event = selected.value
            if type(event) == "table" and event.kind == process.event.CANCEL then
                close(db :: sql.DB, subscription, changes, releases, timer)
                return nil, nil
            elseif type(event) == "table" and event.kind == process.event.OUTDATED then
                close(db :: sql.DB, subscription, changes, releases, timer)
                return nil, unavailable("Core retention process is outdated", nil)
            end
        elseif selected.channel == registry_events then
            if selected.ok == false then
                close(db :: sql.DB, subscription, changes, releases, timer)
                return nil, unavailable("Core retention registry subscription closed", nil)
            end
        elseif selected.channel == changes or selected.channel == releases then
            if selected.ok == false then
                close(db :: sql.DB, subscription, changes, releases, timer)
                return nil, unavailable("Core retention process mailbox closed", nil)
            end
        end

        local timer_fired = timer_channel ~= nil and selected.channel == timer_channel
        -- A broad wake already advances retention for every owner. A scoped
        -- wake or a release can leave the due owner untouched, so run the
        -- deadline first.
        local scoped = selected.channel == releases or (selected.channel == changes
            and type(selected.value) == "table" and selected.value.owner_locator ~= nil)
        if timer_fired or (elapsed and scoped) then
            if timer then timer:stop() end
            timer, timer_deadline = nil, nil
            local pass, err = runner.on_deadline(db :: sql.DB, pid, traversal)
            if not err then deadline_ms, err = pass_deadline(pass, "runner.on_deadline") end
            if err then
                close(db :: sql.DB, subscription, changes, releases)
                return nil, err
            end
        end

        if not timer_fired then
            local previous = deadline_ms
            local next_pass, pass_err
            local change: table = { kind = "process_event" }
            if selected.channel == registry_events then
                change = { kind = "registry_commit" }
            elseif (selected.channel == changes or selected.channel == releases) and type(selected.value) == "table"
                and type(selected.value.kind) == "string" then
                change = selected.value
            end
            local released: table[] = {}
            if selected.channel == changes or selected.channel == releases then
                local change_bucket = new_bucket(false)
                local release_bucket = new_bucket(true)
                add_wake(selected.channel == releases and release_bucket or change_bucket, change)
                for _ = 2, MAX_WAKE_DRAIN do
                    local queued = channel.select({ changes:case_receive(), releases:case_receive(), default = true })
                    if queued.default then break end
                    if queued.ok == false then
                        close(db :: sql.DB, subscription, changes, releases, timer)
                        return nil, unavailable("Core retention process mailbox closed", nil)
                    end
                    local value = queued.value
                    local item: table = type(value) == "table" and type(value.kind) == "string" and value or { kind = "process_event" }
                    add_wake(queued.channel == releases and release_bucket or change_bucket, item)
                end
                local pending = flush_bucket(change_bucket)
                released = flush_bucket(release_bucket)
                if #pending > 0 then
                    next_pass, pass_err = runner.on_wakes(db :: sql.DB, pid, pending, traversal)
                end
            else
                next_pass, pass_err = runner.on_wake(db :: sql.DB, pid, change, traversal)
            end
            if not pass_err and (next_pass ~= nil or #released == 0) then
                deadline_ms, pass_err = pass_deadline(next_pass, "runner.pass")
            end
            if not pass_err and #released > 0 then
                local owner_deadline: integer?
                next_pass, pass_err = runner.on_releases(db :: sql.DB, pid, released)
                if not pass_err then owner_deadline, pass_err = pass_deadline(next_pass, "runner.on_releases") end
                if not pass_err then deadline_ms = earliest(deadline_ms, owner_deadline) end
            end
            if pass_err then
                close(db :: sql.DB, subscription, changes, releases, timer)
                return nil, pass_err
            end
            if scoped and previous ~= nil and previous > 0 then deadline_ms = earliest(previous, deadline_ms) end
        end
    end
end

return { main = main }
