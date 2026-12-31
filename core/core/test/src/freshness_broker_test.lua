-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local broker = require("broker")
local waiter = require("waiter")
local caller = require("caller")
local fixture = require("fixture")

local function enqueue(topic: string, data: table?, clock: number?, dead: string?, seq: integer?): ()
    fixture.inbox[#fixture.inbox + 1] = {channel = topic, data = data, clock = clock, dead = dead, seq = seq}
end

local function request(id: string, deadline: number, target: integer?, thread: string?): table
    return {request_id = id, cursor_id = "cursor", target_seq = target or 10,
        reply_pid = id, reply_topic = "cursor_waiter.reply:" .. id, deadline_ns = deadline,
        thread_id = thread or "thread", thread_incarnation = "thread-one", component_id = "component",
        component_incarnation = "component-one", generation = 1, expedite = true}
end

local function register(id: string, deadline: number, target: integer?, thread: string?): ()
    enqueue("cursor_waiter.register", request(id, deadline, target, thread))
end

return {run = test.run_cases(function()
    test.describe("Projection freshness broker", function()
        test.it("verifies each fold once for 10000 waiters across four targets", function()
            fixture.reset()
            fixture.snapshot.last_seq = 0
            fixture.mark_due = true
            local unbound = request("unbound", 2000000000)
            unbound.generation = nil
            enqueue("cursor_waiter.register", unbound)
            for n = 1, 10000 do register(tostring(n), 2000000000, 10 + n % 4) end
            enqueue("timer", nil, 1010000000)
            enqueue("cursor_waiter.commit", {cursor_id = "cursor", last_seq = 9, status = "active", generation = 1})
            for seq = 10, 13 do
                enqueue("cursor_waiter.commit", {cursor_id = "cursor", last_seq = seq, status = "active",
                    generation = 1}, nil, nil, seq)
            end
            enqueue("events", {kind = "outdated"})
            local handover = assert(broker.main())
            local leaders, covered, unbound_replies = 0, 0, 0
            for _, message in ipairs(fixture.replies) do
                if message.kind == "wake" then leaders = leaders + 1 end
                if message.kind == "covered" then covered = covered + 1 end
                if message.request_id == "unbound" then unbound_replies = unbound_replies + 1 end
            end
            test.eq(unbound_replies, 0)
            test.eq(leaders, 1)
            test.eq(covered, 10000)
            test.eq(fixture.reads, 5)
            test.is_nil(next(handover.waiters))
        end)

        test.it("offers the wake to another waiter when the leader leaves", function()
            fixture.reset()
            fixture.snapshot.last_seq = 0
            register("leader", 2000000000, 9)
            register("next", 3000000000, 10)
            enqueue("timer", nil, 1010000000)
            enqueue("cursor_waiter.remove", {request_id = "leader"})
            enqueue("timer", nil, 1260000000)
            enqueue("events", {kind = "outdated"})
            assert(broker.main())
            local leaders = {}
            for _, message in ipairs(fixture.replies) do
                if message.kind == "wake" then leaders[#leaders + 1] = message.request_id end
            end
            test.eq(#leaders, 2)
            test.eq(leaders[1], "leader")
            test.eq(leaders[2], "next")
        end)

        test.it("gives an expired wake lease to another live caller", function()
            fixture.reset()
            fixture.snapshot.last_seq = 0
            register("unresponsive", 6000000000, 8)
            register("available", 6000000000, 9)
            enqueue("timer", nil, 1010000000)
            enqueue("timer", nil, 1260000000)
            enqueue("timer", nil, 5010000000)
            enqueue("events", {kind = "outdated"})
            assert(broker.main())
            local leaders = {}
            for _, message in ipairs(fixture.replies) do
                if message.kind == "wake" then leaders[#leaders + 1] = message end
            end
            test.eq(#leaders, 2)
            test.eq(leaders[1].request_id, "unresponsive")
            test.eq(leaders[2].request_id, "available")
            test.eq(leaders[1].deadline_ns, 5010000000)
            test.eq(leaders[2].deadline_ns, 6000000000)
        end)

        test.it("reaches the live leader when the in-flight leader and its successor die", function()
            fixture.reset()
            fixture.snapshot.last_seq = 0
            register("leader", 6000000000, 8)
            register("gone", 6000000000, 9)
            register("live", 6000000000, 10)
            enqueue("timer", nil, 1010000000, "gone")
            enqueue("timer", nil, 5010000000, "leader")
            enqueue("events", {kind = "outdated"})
            assert(broker.main())
            local leaders = {}
            for _, message in ipairs(fixture.replies) do
                if message.kind == "wake" then leaders[#leaders + 1] = message.request_id end
            end
            test.eq(#leaders, 2)
            test.eq(leaders[1], "leader")
            test.eq(leaders[2], "live")
        end)

        test.it("reads each thread for registrations sharing a cursor ID", function()
            fixture.reset()
            register("foreign", 2000000000, 9, "different-thread")
            register("bound", 2000000000, 10)
            enqueue("timer", nil, 1010000000)
            enqueue("events", {kind = "outdated"})
            assert(broker.main())
            local outcomes = {}
            for _, message in ipairs(fixture.replies) do
                if message.terminal then outcomes[message.request_id] = message.kind end
            end
            test.eq(outcomes.foreign, "invalid")
            test.eq(outcomes.bound, "covered")
        end)

        test.it("uses a shared read after the deadline if the prior snapshot straddles it", function()
            fixture.reset()
            fixture.snapshot.last_seq = 0
            fixture.after_read = function()
                fixture.clock = 1100000000
                fixture.snapshot.last_seq = 10
                fixture.after_read = nil
            end
            for n = 1, 100 do register(tostring(n), 1100000000) end
            enqueue("timer", nil, 1010000000)
            enqueue("events", {kind = "outdated"})
            local handover = assert(broker.main())
            local covered = 0
            for _, message in ipairs(fixture.replies) do
                if message.terminal then
                    test.eq(message.kind, "covered")
                    covered = covered + 1
                end
            end
            test.eq(covered, 100)
            test.eq(fixture.reads, 2)
            test.is_nil(next(handover.waiters))
        end)

        test.it("ends a registration 30 seconds after admission when its deadline is later", function()
            fixture.reset()
            fixture.snapshot.last_seq = 0
            register("capped", 90000000000)
            enqueue("timer", nil, 30999999999)
            enqueue("timer", nil, 31000000000)
            enqueue("events", {kind = "outdated"})
            local handover = assert(broker.main())
            local ended = {}
            for _, message in ipairs(fixture.replies) do
                if message.terminal then ended[#ended + 1] = message.kind end
            end
            test.eq(table.concat(ended, ","), "uncovered")
            test.is_nil(next(handover.waiters))
        end)

        test.it("ends a caller's wait uncovered 30 seconds after its request", function()
            fixture.reset()
            fixture.snapshot.id, fixture.snapshot.last_seq = "thread", 0
            fixture.claim = {seq = 10, exp = 86400, thread_id = "thread", thread_incarnation = "thread-one",
                component_id = "component", component_incarnation = "component-one"}
            fixture.registry.lookup = function() return "broker", nil end
            local deadlines = {}
            fixture.on_send = function(_pid: string, topic: string, data: table)
                if topic == "cursor_waiter.register" then deadlines[#deadlines + 1] = data.deadline_ns end
            end
            enqueue("timer", nil, 30999999999)
            enqueue("timer", nil, 31000000000)
            local result = assert(caller.await_projection({thread_id = "thread", kind = "load", token = "token"}))
            test.eq(result.covered, false)
            test.eq(#deadlines, 2)
            test.eq(deadlines[1], 31000000000)
            test.eq(deadlines[2], 31000000000)
        end)

        test.it("skips both stalled leaders in the same wake round", function()
            fixture.reset()
            fixture.snapshot.last_seq = 0
            register("first", 12000000000, 8)
            register("second", 12000000000, 9)
            register("third", 12000000000, 10)
            enqueue("timer", nil, 1010000000)
            enqueue("timer", nil, 5010000000)
            enqueue("timer", nil, 9010000000)
            enqueue("events", {kind = "outdated"})
            assert(broker.main())
            local leaders = {}
            for _, message in ipairs(fixture.replies) do
                if message.kind == "wake" then leaders[#leaders + 1] = message.request_id end
            end
            test.eq(table.concat(leaders, ","), "first,second,third")
        end)

        for _, exit in ipairs({"cancel", "outdated", "timer_error"}) do
            test.it("releases both broker names on " .. exit, function()
                fixture.reset()
                local unregister = fixture.registry.unregister
                local removed: {[string]: string} = {}
                fixture.registry.unregister = function(name: string, mode: string)
                    test.eq(fixture.names[mode], name)
                    removed[mode] = name
                    return unregister(name, mode)
                end
                if exit == "timer_error" then
                    fixture.timer_error = errors.new({kind = errors.INTERNAL, message = "timer failed"})
                    register("pending", 2000000000)
                else
                    enqueue("events", {kind = exit})
                end
                local _, err = broker.main()
                test.eq(err, fixture.timer_error)
                local name = "kickside.core.threads.cursor_waiter_broker"
                test.eq(removed[fixture.registry.CONSISTENT], name)
                test.eq(removed[fixture.registry.EVENTUAL], name .. ".freshness")
                test.is_nil(next(fixture.names))
            end)
        end

        for _, event in ipairs({"cancel", "outdated"}) do
            test.it("honors " .. event .. " during a sliced broker lookup", function()
                fixture.reset()
                local lookups = 0
                fixture.registry.lookup = function(_name: string, _mode: string, options: table)
                    lookups = lookups + 1
                    test.eq(options.timeout, "100ms")
                    enqueue("events", {kind = event})
                    return nil, errors.new({kind = errors.TIMEOUT, message = "broker not registered"})
                end
                local result, err = waiter.wait(fixture.snapshot, 15, 5000000000, true, false, function() end)
                test.is_nil(result)
                test.is_true(errors.is(err, errors.UNAVAILABLE))
                test.eq(lookups, 1)
            end)
        end

        test.it("backs off after a monitor finds a stale broker address", function()
            fixture.reset()
            local lookups = 0
            fixture.registry.lookup = function()
                lookups = lookups + 1
                if lookups == 1 then return "stale", nil end
                test.eq(fixture.clock, 1025000000)
                return "current", nil
            end
            fixture.monitor = function(pid: string)
                if pid == "stale" then return nil, errors.new({kind = errors.NOT_FOUND, message = "stale PID"}) end
                return true, nil
            end
            fixture.on_send = function(_pid: string, topic: string, data: table)
                if topic == "cursor_waiter.register" then
                    enqueue(data.reply_topic, {request_id = data.request_id, kind = "covered", terminal = true})
                end
            end
            enqueue("backoff", nil, 1025000000)
            local result = assert(waiter.wait(fixture.snapshot, 15, 5000000000, true, false, function() end))
            test.eq(result.kind, "covered")
            test.eq(lookups, 2)
        end)

        for _, event_kind in ipairs({"exit", "link_down", "monitor_down"}) do
            test.it("re-attaches to the promoted broker immediately on " .. event_kind .. " from the monitored broker", function()
                fixture.reset()
                local lookups, unmonitored = 0, {}
                local orig_unmonitor = fixture.unmonitor
                fixture.registry.lookup = function()
                    lookups = lookups + 1
                    return lookups == 1 and "old-broker" or "new-broker", nil
                end
                fixture.unmonitor = function(pid: string)
                    unmonitored[#unmonitored + 1] = pid
                end
                fixture.on_send = function(pid: string, topic: string, data: table)
                    if topic == "cursor_waiter.register" and pid == "new-broker" then
                        enqueue(data.reply_topic, {request_id = data.request_id, kind = "covered", terminal = true})
                    end
                end
                enqueue("events", {kind = event_kind, from = "other-pid"})
                enqueue("events", {kind = event_kind, from = "old-broker"})
                enqueue("backoff", nil, 1025000000)
                local ok, result, wait_err = pcall(waiter.wait, fixture.snapshot, 15, 5000000000, true, false, function() end)
                fixture.unmonitor = orig_unmonitor
                assert(ok, tostring(result))
                local got = assert(result, wait_err)
                test.eq((got :: table).kind, "covered")
                test.eq(lookups, 2)
                test.eq(unmonitored[1], "old-broker")
            end)
        end

        test.it("hands over only live unexpired waiters and drains them at deadline", function()
            fixture.reset()
            register("dead", 3000000000)
            register("expired", 2000000000)
            register("live", 3000000000)
            enqueue("events", {kind = "outdated"}, 2500000000, "dead")
            local handover = assert(broker.main())
            test.not_nil(handover.waiters.live)
            test.is_nil(handover.waiters.dead)
            test.is_nil(handover.waiters.expired)
            fixture.reset()
            fixture.clock = 2500000000
            fixture.snapshot.last_seq = 0
            enqueue("timer", nil, 3000000000)
            enqueue("events", {kind = "outdated"})
            local drained = assert(broker.main(handover))
            test.is_nil(next(drained.waiters))
            test.eq(#fixture.replies, 1)
            test.eq(fixture.replies[1].kind, "uncovered")
        end)
    end)
end)}
