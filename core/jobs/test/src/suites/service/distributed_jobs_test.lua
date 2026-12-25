-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Distributed horizontal scaling invariants for core/jobs:
-- 1. Thin CONSISTENT cluster coordinator (MONITOR_DOWN takeover, reclaim,
--    retention, future/lease timers, targeted idle-pool wakes, zero job claims).
-- 2. Local-first pool_nudge with rotating targeted idle-peer wake (zero
--    thundering herd) and future-schedule coordinator notification.
-- 3. Autonomous LOCAL per-node worker_pool (idle_pools join/leave, burst
--    cascade spillover to headless peers, edge-triggered coordinator wake,
--    multi-pool concurrent claiming with concurrency_key & fairness).
-- 4. EVENTUAL per-job execution & child registry names (zero Raft hot path).

local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local time = require("time")
local process = require("process")
local channel = require("channel")
local config = require("config")
local proc_supervisor = require("proc_supervisor")
local coordinator = require("coordinator")
local worker_pool = require("worker_pool")
local pool_nudge = require("pool_nudge")
local claim = require("claim")
local jobs = require("jobs")
local job_fixture = require("job_fixture")

local function define_tests()
    test.describe("distributed jobs coordinator", function()
        test.it("takes over CONSISTENT leadership on MONITOR_DOWN and wakes idle pools on reclaim & due timers", function()
            local events_ch = { case_receive = function(self) return self end }
            local registry_ch = { case_receive = function(self) return self end }
            local wake_ch = { case_receive = function(self) return self end }
            local timer_ch = { case_receive = function(self) return self end }
            local epoch = assert(time.parse(time.RFC3339, "2026-01-01T00:00:00Z"))
            local now_ms = 0
            local registrations = 0
            local monitors = 0
            local reclaim_expired_calls = 0
            local woken_counts: { integer } = {}
            local retention_runs = 0
            local selections = 0
            local reclaimed = false
            local due_done = false

            local db = {
                type = function() return sql.type.POSTGRES end,
                release = function() end,
                query = function()
                    if not reclaimed then
                        return { { deadline = epoch:add(200 * time.MILLISECOND):utc():format("2006-01-02T15:04:05.000000Z"), kind = "lease" } }, nil
                    end
                    if not due_done then
                        return { { deadline = epoch:add(500 * time.MILLISECOND):utc():format("2006-01-02T15:04:05.000000Z"), kind = "due" } }, nil
                    end
                    return {}, nil
                end,
            }
            local gate = job_fixture.schema_gate()
            local coord = coordinator.new({
                migrations_ready = function() return true, nil end,
                schema_channel = gate,
                sql_get = function() return db, nil end,
                policy = function() return job_fixture.pool_policy({ worker_claim_batch = 8 }), nil end,
                retention_schedule = {
                    new = function()
                        return {
                            run = function() retention_runs = retention_runs + 1 end,
                            deadline = function() return nil end,
                        }
                    end,
                },
                reclaim = {
                    reclaim_expired = function()
                        reclaim_expired_calls = reclaim_expired_calls + 1
                        if now_ms >= 200 and not reclaimed then
                            reclaimed = true
                            return 3, nil
                        end
                        return 0, nil
                    end,
                    reclaim_terminated = function() return 0, nil, 0 end,
                    close_lost_runs = function() return 0, nil end,
                },
                claim = {
                    due_backlog = function()
                        if now_ms >= 500 and not due_done then
                            due_done = true
                            return { count = 2, oldest_age_ms = 5, overdue = 0 }, nil
                        end
                        return { count = 0, oldest_age_ms = 0, overdue = 0 }, nil
                    end,
                },
                pool_nudge = {
                    wake_idle_pools = function(count: integer)
                        woken_counts[#woken_counts + 1] = count
                        return count, nil
                    end,
                    run = function() return 0, nil end,
                },
                process = {
                    event = process.event,
                    pid = function() return "coord-standby" end,
                    events = function() return events_ch end,
                    set_options = function() end,
                    listen = function() return wake_ch end,
                    unlisten = function() end,
                    monitor = function(owner: string)
                        test.eq(owner, "coord-primary")
                        monitors = monitors + 1
                        return true, nil
                    end,
                    registry = {
                        CONSISTENT = process.registry.CONSISTENT,
                        LOCAL = process.registry.LOCAL,
                        register = function(name: string, _target: any, scope: any)
                            test.eq(name, config.COORDINATOR_NAME)
                            test.eq(scope, process.registry.CONSISTENT)
                            registrations = registrations + 1
                            if registrations == 1 then
                                return false, errors.new({ kind = errors.ALREADY_EXISTS, message = "owned" })
                            end
                            return true, nil
                        end,
                        lookup = function(name: string, scope: any)
                            test.eq(name, config.COORDINATOR_NAME)
                            test.eq(scope, process.registry.CONSISTENT)
                            return "coord-primary", nil
                        end,
                        unregister = function(name: string, scope: any)
                            test.eq(name, config.COORDINATOR_NAME)
                            test.eq(scope, process.registry.CONSISTENT)
                            return true, nil
                        end,
                    },
                },
                events = {
                    subscribe = function()
                        return { channel = function() return registry_ch end, close = function() end }, nil
                    end,
                },
                time = {
                    now = function() return epoch:add(now_ms * time.MILLISECOND) end,
                    after = function() return timer_ch end,
                },
                channel = {
                    select = function(cases: any)
                        local gated = gate.deliver(cases); if gated then return gated end
                        if cases.default == true then return { default = true } end
                        selections = selections + 1
                        if selections == 1 then
                            -- Standby receives MONITOR_DOWN when primary node is SIGKILLed.
                            return { channel = events_ch, value = { kind = process.event.MONITOR_DOWN, from = "coord-primary" } }
                        elseif selections == 2 then
                            now_ms = 200
                            return { channel = timer_ch }
                        elseif selections == 3 then
                            now_ms = 500
                            return { channel = timer_ch }
                        end
                        return { channel = events_ch, value = { kind = process.event.CANCEL } }
                    end,
                },
            })

            local res, err = coord.main()
            test.is_nil(res)
            test.is_nil(err)
            test.eq(monitors, 1)
            test.eq(registrations, 2)
            test.eq(retention_runs, 1)
            test.eq(reclaim_expired_calls, 2)
            test.eq(#woken_counts, 2)
            test.eq(woken_counts[1], 3)
            test.eq(woken_counts[2], 2)
        end)
    end)

    test.describe("distributed pool_nudge routing", function()
        test.it("wakes local pool first when idle, spills to 1 rotating idle peer when full, and notifies coordinator on future schedules", function()
            local idle_members: { string } = { "node1-pool", "node2-pool", "node3-pool" }
            local sent: { { pid: string, topic: string } } = {}
            local nudge = pool_nudge.new({
                process = {
                    send = function(pid: string, topic: string)
                        sent[#sent + 1] = { pid = pid, topic = topic }
                        return true, nil
                    end,
                    registry = {
                        LOCAL = process.registry.LOCAL,
                        CONSISTENT = process.registry.CONSISTENT,
                        lookup = function(name: string, scope: any)
                            if name == config.POOL_NAME and scope == process.registry.LOCAL then
                                return "node1-pool", nil
                            end
                            if name == config.COORDINATOR_NAME and scope == process.registry.CONSISTENT then
                                return "coord-leader", nil
                            end
                            return nil, errors.new({ kind = errors.NOT_FOUND, message = "not found" })
                        end,
                    },
                },
                pg = {
                    open = function(scope_id: string)
                        test.eq(scope_id, config.IDLE_POOLS_SCOPE)
                        return {
                            get_members = function(_, group: string)
                                test.eq(group, config.IDLE_POOLS_GROUP)
                                return idle_members, nil
                            end,
                            release = function() end,
                        }, nil
                    end,
                },
            })

            -- 1. Local pool is idle -> zero network hop, wakes ONLY local pool.
            local c1, e1 = nudge.run()
            test.is_nil(e1)
            test.eq(c1, 1)
            test.eq(#sent, 1)
            test.eq(sent[1].pid, "node1-pool")
            test.eq(sent[1].topic, config.WAKE_TOPIC)

            -- 2. Local pool is full (left idle_pools); 2 headless peers remain idle.
            --    Each nudge wakes EXACTLY 1 peer and rotates cleanly (no broadcast storm).
            idle_members = { "node2-pool", "node3-pool" }
            local c2, e2 = nudge.run()
            local c3, e3 = nudge.run()
            test.is_nil(e2); test.eq(c2, 1)
            test.is_nil(e3); test.eq(c3, 1)
            test.eq(#sent, 3)
            test.is_true(sent[2].pid ~= sent[3].pid, "nudge must rotate across idle headless peers")
            test.is_true(sent[2].pid == "node2-pool" or sent[2].pid == "node3-pool")
            test.is_true(sent[3].pid == "node2-pool" or sent[3].pid == "node3-pool")

            -- 3. Future-scheduled job also notifies coordinator.
            local c4, e4 = nudge.run({ future = true })
            test.is_nil(e4); test.eq(c4, 1)
            test.eq(#sent, 5)
            test.eq(sent[5].pid, "coord-leader")
            test.eq(sent[5].topic, config.COORDINATOR_WAKE_TOPIC)
        end)
    end)

    test.describe("autonomous per-node worker_pool", function()
        test.it("registers LOCAL, joins/leaves idle_pools, cascades wake to headless peer on full batch, and edge-nudges coordinator once", function()
            local events_ch = { case_receive = function(self) return self end }
            local registry_ch = { case_receive = function(self) return self end }
            local idle_ch = { case_receive = function(self) return self end }
            local wake_ch = { case_receive = function(self) return self end }
            local pg_ops: { string } = {}
            local peer_wakes = 0
            local coord_wakes = 0
            local registered_scope: any = nil
            local unregistered_scope: any = nil
            local claim_calls = 0
            local selections = 0
            local gate = job_fixture.schema_gate()

            local pool = worker_pool.new({
                migrations_ready = function() return true, nil end,
                schema_channel = gate,
                manage_coordinator = false,
                sql_get = function()
                    return {
                        type = function() return sql.type.POSTGRES end,
                        release = function() end,
                    }, nil
                end,
                policy = function()
                    return job_fixture.pool_policy({ worker_count_postgres = 1, worker_awaited_slots = 0 }), nil
                end,
                job_class = {
                    awaited_types = function() return {}, nil end,
                    dedicated_types = function() return {}, nil end,
                },
                claim = {
                    due_backlog = function() return { count = 0, oldest_age_ms = 0, overdue = 0 }, nil end,
                    claim_batch = function(_, _, _, _, _, worker_ids)
                        claim_calls = claim_calls + 1
                        if claim_calls == 1 and #worker_ids == 1 then
                            return { { id = "job-1", worker_id = worker_ids[1], run_ctx = { id = "run-1" } } }, nil
                        end
                        return {}, nil
                    end,
                },
                claim_execution = { release_unstarted = function() return false, nil end },
                pg = {
                    open = function(scope_id: string)
                        test.eq(scope_id, config.IDLE_POOLS_SCOPE)
                        return {
                            join = function(_, group: string)
                                test.eq(group, config.IDLE_POOLS_GROUP)
                                pg_ops[#pg_ops + 1] = "join"
                                return true, nil
                            end,
                            leave = function(_, group: string)
                                test.eq(group, config.IDLE_POOLS_GROUP)
                                pg_ops[#pg_ops + 1] = "leave"
                                return true, nil
                            end,
                            release = function() pg_ops[#pg_ops + 1] = "release" end,
                        }, nil
                    end,
                },
                pool_nudge = {
                    wake_idle_pools = function(count: integer, exclude: string?)
                        test.eq(count, 1)
                        test.eq(exclude, "node1-pool")
                        peer_wakes = peer_wakes + 1
                        return 1, nil
                    end,
                    nudge_coordinator = function()
                        coord_wakes = coord_wakes + 1
                        return 1, nil
                    end,
                },
                process = {
                    event = process.event,
                    pid = function() return "node1-pool" end,
                    events = function() return events_ch end,
                    set_options = function() end,
                    listen = function(topic: string)
                        return topic == config.IDLE_TOPIC and idle_ch or wake_ch
                    end,
                    unlisten = function() end,
                    spawn_linked_monitored = function() return "slot-1", nil end,
                    send = function() return true, nil end,
                    cancel = function() return true, nil end,
                    registry = {
                        LOCAL = process.registry.LOCAL,
                        CONSISTENT = process.registry.CONSISTENT,
                        register = function(name: string, _target: any, scope: any)
                            test.eq(name, config.POOL_NAME)
                            registered_scope = scope
                            return true, nil
                        end,
                        unregister = function(name: string, scope: any)
                            test.eq(name, config.POOL_NAME)
                            unregistered_scope = scope
                            return true, nil
                        end,
                    },
                },
                registry = { current_version = function() return { id = function() return "v1" end }, nil end },
                events = {
                    subscribe = function()
                        return { channel = function() return registry_ch end, close = function() end }, nil
                    end,
                },
                time = {
                    now = function() return { unix_nano = function() return 0 end } end,
                    after = function() return { case_receive = function(self) return self end } end,
                },
                channel = {
                    select = function(cases: any)
                        local gated = gate.deliver(cases); if gated then return gated end
                        if cases.default == true then return { default = true } end
                        selections = selections + 1
                        if selections == 1 then
                            return { channel = idle_ch, value = { kind = "idle", worker_id = "slot-1", version = "v1", epoch = 0 } }
                        elseif selections == 2 then
                            return { channel = events_ch, value = { kind = process.event.CANCEL } }
                        end
                        return { channel = events_ch, value = { kind = process.event.EXIT, from = "slot-1" } }
                    end,
                },
            })

            local res, err = pool.main()
            test.is_nil(res)
            test.is_nil(err)
            test.eq(registered_scope, process.registry.LOCAL)
            test.eq(unregistered_scope, process.registry.LOCAL)
            test.eq(peer_wakes, 1, "filling last local slot must cascade 1 targeted wake to an idle peer")
            test.eq(coord_wakes, 1, "idle->active edge must wake coordinator once")
            test.eq(pg_ops[1], "join")
            test.eq(pg_ops[2], "leave")
        end)

        test.it("leaves idle_pools and spills wakes to headless peers when general slots fill while reserved awaited slot stays idle", function()
            local events_ch = { case_receive = function(self) return self end }
            local registry_ch = { case_receive = function(self) return self end }
            local idle_ch = { case_receive = function(self) return self end }
            local wake_ch = { case_receive = function(self) return self end }
            local pg_ops: { string } = {}
            local peer_wakes = 0
            local selections = 0
            local spawned = 0
            local claimed = false

            local gate = job_fixture.schema_gate()
            local pool = worker_pool.new({
                migrations_ready = function() return true, nil end,
                schema_channel = gate,
                manage_coordinator = false,
                sql_get = function()
                    return {
                        type = function() return sql.type.POSTGRES end,
                        query = function() return {}, nil end,
                        release = function() end,
                    }, nil
                end,
                policy = function()
                    return job_fixture.pool_policy({
                        worker_count_postgres = 1,
                        worker_count_sqlite = 1,
                        worker_awaited_slots = 1,
                    }), nil
                end,
                job_class = {
                    awaited_types = function() return {}, nil end,
                    dedicated_types = function() return {}, nil end,
                },
                claim = {
                    due_backlog = function() return { count = 0, oldest_age_ms = 0, overdue = 0 }, nil end,
                    claim_batch = function(_, _, _, _, _, worker_ids, _, opts)
                        if not claimed and opts and opts.general_capacity == 1 and #worker_ids >= 1 then
                            claimed = true
                            return { { id = "general-job-1", job_type = "bench.work", worker_id = worker_ids[1], run_ctx = { id = "run-1" } } }, nil
                        end
                        return {}, nil
                    end,
                },
                claim_execution = { release_unstarted = function() return true, nil end },
                pg = {
                    open = function()
                        return {
                            join = function() pg_ops[#pg_ops + 1] = "join"; return true, nil end,
                            leave = function() pg_ops[#pg_ops + 1] = "leave"; return true, nil end,
                            release = function() end,
                        }, nil
                    end,
                },
                pool_nudge = {
                    nudge_coordinator = function() return 1, nil end,
                    wake_idle_pools = function(count: integer, exclude: string?)
                        test.eq(count, 1)
                        test.eq(exclude, "awaited-spill-pool")
                        peer_wakes = peer_wakes + 1
                        return 1, nil
                    end,
                    run = function() return 0, nil end,
                },
                process = {
                    event = process.event,
                    pid = function() return "awaited-spill-pool" end,
                    events = function() return events_ch end,
                    set_options = function() end,
                    listen = function(topic: string) return topic == config.IDLE_TOPIC and idle_ch or wake_ch end,
                    unlisten = function() end,
                    registry = {
                        LOCAL = process.registry.LOCAL,
                        CONSISTENT = process.registry.CONSISTENT,
                        register = function() return true, nil end,
                        unregister = function() return true, nil end,
                    },
                    spawn_linked_monitored = function()
                        spawned = spawned + 1
                        return "slot-" .. tostring(spawned)
                    end,
                    send = function() return true, nil end,
                    cancel = function() return true, nil end,
                },
                registry = { current_version = function() return { id = function() return "v1" end }, nil end },
                events = {
                    subscribe = function()
                        return { channel = function() return registry_ch end, close = function() end }, nil
                    end,
                },
                time = {
                    now = function() return { unix_nano = function() return 0 end } end,
                    after = function() return { case_receive = function(self) return self end } end,
                },
                channel = {
                    select = function(cases: any)
                        local gated = gate.deliver(cases); if gated then return gated end
                        if cases.default == true then return { default = true } end
                        selections = selections + 1
                        if selections == 1 then
                            return { channel = idle_ch, value = { kind = "idle", worker_id = "slot-2", version = "v1", epoch = 0 } }
                        elseif selections == 2 then
                            -- Slot-1 reports idle & claims the 1 general job; slot-2 remains idle (reserved awaited).
                            return { channel = idle_ch, value = { kind = "idle", worker_id = "slot-1", version = "v1", epoch = 0 } }
                        elseif selections == 3 then
                            -- A fresh wake arrives while general_capacity == 0 & slot-2 is still idle: must spill to peer!
                            return { channel = wake_ch, value = { kind = "wake" } }
                        elseif selections == 4 then
                            return { channel = events_ch, value = { kind = process.event.CANCEL } }
                        elseif selections == 5 then
                            return { channel = events_ch, value = { kind = process.event.EXIT, from = "slot-1" } }
                        end
                        return { channel = events_ch, value = { kind = process.event.EXIT, from = "slot-2" } }
                    end,
                },
            })

            local res, err = pool.main()
            test.is_nil(res)
            test.is_nil(err)
            test.eq(pg_ops[1], "join")
            test.eq(pg_ops[2], "leave", "saturating general slots must leave idle_pools even while reserved awaited slot is idle")
            test.eq(peer_wakes, 2, "both saturation cascade and overflow wake must notify headless idle peers")
        end)

        test.it("claims disjoint batches across multiple pools respecting concurrency_key and awaited slots", function()
            local db = assert(sql.get("app:db"))
            local dbtype = tostring(db:type())
            local scope_id = uuid.v7()
            local owner = { kind = "test", id = scope_id }
            local enqueued: { string } = {}
            -- 4 jobs sharing one concurrency_key (only 1 may be claimed concurrently)
            -- + 6 independent jobs across live & backfill tiers.
            for i = 1, 4 do
                local r = assert(jobs.enqueue({
                    namespace = "dist-multi-pool", scope = scope_id, key = "keyed-" .. tostring(i),
                    owner_locator = owner, job_type = "func://app:job_echo_worker",
                    immutable_payload = { i = i }, concurrency_key = "shared:" .. scope_id,
                    queue_tier = "live",
                }))
                enqueued[#enqueued + 1] = r.id
            end
            for i = 1, 6 do
                local r = assert(jobs.enqueue({
                    namespace = "dist-multi-pool", scope = scope_id, key = "free-" .. tostring(i),
                    owner_locator = owner, job_type = "func://app:job_echo_worker",
                    immutable_payload = { i = i },
                    queue_tier = (i % 2 == 0) and "backfill" or "live",
                }))
                enqueued[#enqueued + 1] = r.id
            end

            local pool_a_workers = { "pool-a-1-" .. scope_id, "pool-a-2-" .. scope_id, "pool-a-3-" .. scope_id }
            local pool_b_workers = { "pool-b-1-" .. scope_id, "pool-b-2-" .. scope_id, "pool-b-3-" .. scope_id }
            for _, list in ipairs({ pool_a_workers, pool_b_workers }) do
                for _, wid in ipairs(list) do
                    local _, werr = db:execute("INSERT INTO kickside_job_worker(id,registry_version,last_seen_at) VALUES($1,'v1',CURRENT_TIMESTAMP)", { wid })
                    test.is_nil(werr, tostring(werr))
                end
            end
            local batch_a, err_a = claim.claim_batch(db, dbtype, 3, nil, nil, pool_a_workers)
            local batch_b, err_b = claim.claim_batch(db, dbtype, 3, nil, nil, pool_b_workers)
            for _, list in ipairs({ pool_a_workers, pool_b_workers }) do
                for _, wid in ipairs(list) do
                    db:execute("DELETE FROM kickside_job_worker WHERE id=$1", { wid })
                end
            end
            db:release()

            test.is_nil(err_a, tostring(err_a))
            test.is_nil(err_b, tostring(err_b))
            local seen: { [string]: boolean } = {}
            local keyed_claimed = 0
            local total_claimed = 0
            for _, batch in ipairs({ batch_a or {}, batch_b or {} }) do
                for _, job in ipairs(batch) do
                    local id = tostring(job.id)
                    test.is_false(seen[id] == true, "duplicate claim detected across pools: " .. id)
                    seen[id] = true
                    total_claimed = total_claimed + 1
                    if job.concurrency_key == "shared:" .. scope_id then
                        keyed_claimed = keyed_claimed + 1
                    end
                end
            end
            test.eq(keyed_claimed, 1, "at most one job per concurrency_key may run across all pools")
            test.is_true(total_claimed >= 6, "both pools must claim disjoint work (got " .. tostring(total_claimed) .. ")")

            for _, id in ipairs(enqueued) do jobs.cancel(id) end
        end)
    end)

    test.describe("EVENTUAL per-job execution signal", function()
        test.it("delivers revocation and checks child liveness through EVENTUAL registry without CONSISTENT registration", function()
            local job_id, token = uuid.v7(), uuid.v7()
            local exec_name = proc_supervisor.execution_name(job_id, token)
            local child_name = proc_supervisor.child_name(job_id, token)
            local mailbox = process.listen(proc_supervisor.CONTROL_TOPIC)

            local reg_ok, reg_err = process.registry.register(exec_name, nil, process.registry.EVENTUAL)
            test.is_nil(reg_err, tostring(reg_err))
            test.is_true(reg_ok)
            local child_ok, child_err = process.registry.register(child_name, nil, process.registry.EVENTUAL)
            test.is_nil(child_err, tostring(child_err))
            test.is_true(child_ok)

            local alive, alive_err = proc_supervisor.child_alive(job_id, token)
            test.is_nil(alive_err, tostring(alive_err))
            test.is_true(alive)

            local sent, notify_err = proc_supervisor.notify(job_id, token, 1, "revoked", nil)
            test.is_nil(notify_err, tostring(notify_err))
            test.is_true(sent)
            local selected = channel.select({ mailbox:case_receive(), time.after("2s"):case_receive() })
            test.eq(selected.channel, mailbox)
            test.eq(selected.value.kind, "revoked")
            test.eq(selected.value.job_id, job_id)

            process.registry.unregister(child_name, process.registry.EVENTUAL)
            process.registry.unregister(exec_name, process.registry.EVENTUAL)
            process.unlisten(mailbox)

            local gone, gone_err = proc_supervisor.child_alive(job_id, token)
            test.is_nil(gone_err, tostring(gone_err))
            test.is_false(gone)
        end)

        test.it("falls back to CONSISTENT lookup for legacy execution owners and children", function()
            local job_id, token = uuid.v7(), uuid.v7()
            local exec_name = proc_supervisor.execution_name(job_id, token)
            local child_name = proc_supervisor.child_name(job_id, token)
            local mailbox = process.listen(proc_supervisor.CONTROL_TOPIC)

            local reg_ok, reg_err = process.registry.register(exec_name, nil, process.registry.CONSISTENT)
            test.is_nil(reg_err, tostring(reg_err))
            test.is_true(reg_ok)
            local child_ok, child_err = process.registry.register(child_name, nil, process.registry.CONSISTENT)
            test.is_nil(child_err, tostring(child_err))
            test.is_true(child_ok)

            local alive, alive_err = proc_supervisor.child_alive(job_id, token)
            test.is_nil(alive_err, tostring(alive_err))
            test.is_true(alive)

            local sent, notify_err = proc_supervisor.notify(job_id, token, 2, "heartbeat", nil)
            test.is_nil(notify_err, tostring(notify_err))
            test.is_true(sent)
            local selected = channel.select({ mailbox:case_receive(), time.after("2s"):case_receive() })
            test.eq(selected.channel, mailbox)
            test.eq(selected.value.kind, "heartbeat")
            test.eq(selected.value.job_id, job_id)
            test.eq(selected.value.execution_seq, 2)

            process.registry.unregister(child_name, process.registry.CONSISTENT)
            process.registry.unregister(exec_name, process.registry.CONSISTENT)
            process.unlisten(mailbox)
        end)
    end)

    test.describe("coordinator wake & busy-to-idle timer refresh", function()
        test.it("edge-nudges coordinator when a pool transitions from busy to idle with no due work", function()
            local events_ch = { case_receive = function(self) return self end }
            local registry_ch = { case_receive = function(self) return self end }
            local idle_ch = { case_receive = function(self) return self end }
            local wake_ch = { case_receive = function(self) return self end }
            local gate = job_fixture.schema_gate()
            local coord_nudges = 0
            local claim_calls = 0
            local selections = 0

            local pool = worker_pool.new({
                sql_get = function()
                    return {
                        type = function() return sql.type.POSTGRES end,
                        release = function() end,
                    }, nil
                end,
                policy = function()
                    return job_fixture.pool_policy({
                        worker_count_postgres = 1, worker_count_sqlite = 1,
                        worker_awaited_slots = 0, worker_claim_batch = 1,
                    }), nil
                end,
                migrations_ready = function() return true, nil end,
                schema_channel = gate,
                manage_coordinator = false,
                registry = {
                    current_version = function() return { id = function() return "v1" end }, nil end,
                },
                events = {
                    subscribe = function() return { channel = function() return registry_ch end, close = function() end }, nil end,
                },
                job_class = {
                    awaited_types = function() return {}, nil end,
                    dedicated_types = function() return {}, nil end,
                },
                claim = {
                    claim_batch = function()
                        claim_calls = claim_calls + 1
                        if claim_calls == 1 then
                            return { { id = "deferred-job-1", worker_id = "slot-1", lease_token = "tok-1", execution_seq = 1, run_ctx = { id = "run-1" } } }, nil, "2026-12-24T00:00:00Z"
                        end
                        return {}, nil, "2026-12-24T00:00:01Z"
                    end,
                    due_backlog = function() return { count = 0 }, nil end,
                },
                claim_execution = {
                    record_assigned = function() return { id = "run-1" }, nil end,
                    release_unstarted = function() return false, nil end,
                },
                pool_nudge = {
                    wake_idle_pools = function() return 0, nil end,
                    nudge_coordinator = function() coord_nudges = coord_nudges + 1; return 1, nil end,
                },
                process = {
                    pid = function() return "pool-busy-idle" end,
                    events = function() return events_ch end,
                    set_options = function() return true, nil end,
                    listen = function(topic: string)
                        if topic == config.IDLE_TOPIC then return idle_ch end
                        return wake_ch
                    end,
                    unlisten = function() end,
                    spawn_linked_monitored = function() return "slot-1", nil end,
                    send = function() return true, nil end,
                    cancel = function() return true, nil end,
                    registry = {
                        LOCAL = "local", CONSISTENT = "consistent",
                        register = function() return true, nil end,
                        unregister = function() return true, nil end,
                    },
                    event = process.event,
                },
                time = {
                    now = function() return { unix_nano = function() return 0 end } end,
                    after = function() return { case_receive = function(self) return self end } end,
                },
                channel = {
                    select = function(cases: any)
                        local gated = gate.deliver(cases); if gated then return gated end
                        if cases.default == true then return { default = true } end
                        selections = selections + 1
                        if selections == 1 then
                            -- Slot-1 comes up idle and claims deferred-job-1 (idle->busy: coord_nudges = 1).
                            return { channel = idle_ch, value = { kind = "idle", worker_id = "slot-1", version = "v1", epoch = 0 } }
                        elseif selections == 2 then
                            -- Slot-1 finishes deferred-job-1 (busy->idle with 0 due work: coord_nudges = 2).
                            return { channel = idle_ch, value = { kind = "idle", worker_id = "slot-1", version = "v1", epoch = 1 } }
                        elseif selections == 3 then
                            return { channel = events_ch, value = { kind = process.event.CANCEL } }
                        end
                        return { channel = events_ch, value = { kind = process.event.EXIT, from = "slot-1" } }
                    end,
                },
            })

            local res, err = pool.main()
            test.is_nil(res)
            test.is_nil(err)
            test.eq(coord_nudges, 2, "pool must edge-nudge coordinator both on idle->busy and busy->idle with no due work")
        end)

        test.it("wakes idle pools when coordinator wake arrives for an already-due retry", function()
            local events_ch = { case_receive = function(self) return self end }
            local registry_ch = { case_receive = function(self) return self end }
            local wake_ch = { case_receive = function(self) return self end }
            local gate = job_fixture.schema_gate()
            local woken_counts: { integer } = {}
            local backlog_calls = 0
            local selections = 0

            local c = coordinator.new({
                sql_get = function()
                    return {
                        type = function() return sql.type.POSTGRES end,
                        query = function() return {}, nil end,
                        release = function() end,
                    }, nil
                end,
                policy = function()
                    return job_fixture.pool_policy({ worker_claim_batch = 8 }), nil
                end,
                migrations_ready = function() return true, nil end,
                schema_channel = gate,
                events = {
                    subscribe = function() return { channel = function() return registry_ch end, close = function() end }, nil end,
                },
                reclaim = {
                    reclaim_expired = function() return 0, nil end,
                    reclaim_terminated = function() return 0, nil, 0 end,
                    close_lost_runs = function() return 0, nil end,
                },
                claim = {
                    due_backlog = function()
                        backlog_calls = backlog_calls + 1
                        if backlog_calls == 1 then return { count = 0 }, nil end
                        return { count = 2 }, nil
                    end,
                },
                retention_schedule = {
                    new = function() return { deadline = function() return nil end, run = function() end } end,
                },
                pool_nudge = {
                    wake_idle_pools = function(count: integer)
                        woken_counts[#woken_counts + 1] = count
                        return count, nil
                    end,
                    run = function() return 0, nil end,
                },
                process = {
                    pid = function() return "coord-wake-due" end,
                    events = function() return events_ch end,
                    set_options = function() return true, nil end,
                    listen = function() return wake_ch end,
                    unlisten = function() end,
                    registry = {
                        CONSISTENT = "consistent", LOCAL = "local",
                        register = function() return true, nil end,
                        unregister = function() return true, nil end,
                        lookup = function() return nil, nil end,
                    },
                    event = process.event,
                },
                time = {
                    now = function()
                        return {
                            unix_nano = function() return 1000000000 end,
                            utc = function() return { format = function() return "2026-12-24T00:00:00Z" end } end,
                        }
                    end,
                    after = function() return { case_receive = function(self) return self end } end,
                },
                channel = {
                    select = function(cases: any)
                        local gated = gate.deliver(cases); if gated then return gated end
                        if cases.default == true then return { default = true } end
                        selections = selections + 1
                        if selections == 1 then
                            return { channel = wake_ch, value = {} }
                        end
                        return { channel = events_ch, value = { kind = process.event.CANCEL } }
                    end,
                },
            })

            local res, err = c.main()
            test.is_nil(res)
            test.is_nil(err)
            test.eq(#woken_counts, 1, "wake_ch must trigger due_backlog wake when a short retry is already due")
            test.eq(woken_counts[1], 2)
        end)

        test.it("wakes guaranteed-alive local pool first despite stale dead peer in pg, spills burst to peers, and disarms watchdog on idle", function()
            local idle_members: { string } = { "dead-node2-pool", "node1-pool", "node3-pool" }
            local sent: { { pid: string, topic: string } } = {}
            local real_nudge = pool_nudge.new({
                process = {
                    send = function(pid: string, topic: string)
                        sent[#sent + 1] = { pid = pid, topic = topic }
                        return true, nil
                    end,
                    registry = {
                        LOCAL = process.registry.LOCAL,
                        CONSISTENT = process.registry.CONSISTENT,
                        lookup = function(name: string, scope: any)
                            if name == config.POOL_NAME and scope == process.registry.LOCAL then
                                return "node1-pool", nil
                            end
                            return nil, errors.new({ kind = errors.NOT_FOUND, message = "not found" })
                        end,
                    },
                },
                pg = {
                    open = function()
                        return {
                            get_members = function() return idle_members, nil end,
                            release = function() end,
                        }, nil
                    end,
                },
            })

            -- Multi-job burst wakes local pool first, then spills count - 1 to peers.
            local burst_woken, burst_err = real_nudge.run({ count = 3 })
            test.is_nil(burst_err)
            test.eq(burst_woken, 3)
            test.eq(sent[1].pid, "node1-pool", "local pool must always be woken first")
            test.eq(#sent, 3)

            -- Single-job coordinator wake with a SIGKILLed peer still sorted first in pg:
            -- local-first guarantees node1-pool wakes immediately (zero black-hole),
            -- arms one-shot <=2s watchdog, and disarms completely once due_backlog == 0.
            for i = #sent, 1, -1 do sent[i] = nil end
            local events_ch = { case_receive = function(self) return self end }
            local registry_ch = { case_receive = function(self) return self end }
            local wake_ch = { case_receive = function(self) return self end }
            local timer_ch = { case_receive = function(self) return self end }
            local epoch = assert(time.parse(time.RFC3339, "2026-01-01T00:00:00Z"))
            local now_ms = 0
            local backlog_reads = 0
            local selections = 0
            local timer_durations: { string } = {}
            local gate = job_fixture.schema_gate()

            local c = coordinator.new({
                sql_get = function()
                    return {
                        type = function() return sql.type.POSTGRES end,
                        query = function()
                            if now_ms == 0 then
                                return { { deadline = epoch:add(3000 * time.MILLISECOND):utc():format("2006-01-02T15:04:05.000000Z"), kind = "due" } }, nil
                            end
                            return {}, nil
                        end,
                        release = function() end,
                    }, nil
                end,
                policy = function()
                    return job_fixture.pool_policy({ slot_retry_after_ms = 10000 }), nil
                end,
                migrations_ready = function() return true, nil end,
                schema_channel = gate,
                events = {
                    subscribe = function() return { channel = function() return registry_ch end, close = function() end }, nil end,
                },
                reclaim = {
                    reclaim_expired = function() return 0, nil end,
                    reclaim_terminated = function() return 0, nil, 0 end,
                    close_lost_runs = function() return 0, nil end,
                },
                claim = {
                    due_backlog = function()
                        backlog_reads = backlog_reads + 1
                        if backlog_reads == 2 then
                            return { count = 1, oldest_age_ms = 5, overdue = 0 }, nil
                        end
                        return { count = 0, oldest_age_ms = 0, overdue = 0 }, nil
                    end,
                },
                retention_schedule = {
                    new = function() return { deadline = function() return nil end, run = function() end } end,
                },
                pool_nudge = real_nudge,
                process = {
                    pid = function() return "coord-sigkill-local" end,
                    events = function() return events_ch end,
                    set_options = function() return true, nil end,
                    listen = function() return wake_ch end,
                    unlisten = function() end,
                    registry = {
                        CONSISTENT = process.registry.CONSISTENT, LOCAL = process.registry.LOCAL,
                        register = function() return true, nil end,
                        unregister = function() return true, nil end,
                        lookup = function() return nil, nil end,
                    },
                    event = process.event,
                },
                time = {
                    now = function() return epoch:add(now_ms * time.MILLISECOND) end,
                    after = function(duration: string)
                        timer_durations[#timer_durations + 1] = duration
                        return timer_ch
                    end,
                },
                channel = {
                    select = function(cases: any)
                        local gated = gate.deliver(cases); if gated then return gated end
                        if cases.default == true then return { default = true } end
                        selections = selections + 1
                        if selections == 1 then
                            test.eq(cases[#cases], timer_ch)
                            test.eq(timer_durations[1], "3000ms")
                            now_ms = 3000
                            return { channel = timer_ch }
                        elseif selections == 2 then
                            -- Watchdog armed for <= 2000ms after waking local pool.
                            test.eq(cases[#cases], timer_ch)
                            test.eq(timer_durations[2], "2000ms")
                            now_ms = 5000
                            return { channel = timer_ch }
                        elseif selections == 3 then
                            -- After due_backlog == 0, watchdog disarmed: ZERO timers in select!
                            test.is_true(cases[#cases] ~= timer_ch, "idle coordinator must arm zero timers once due_backlog clears")
                            return { channel = events_ch, value = { kind = process.event.CANCEL } }
                        end
                        return { channel = events_ch, value = { kind = process.event.CANCEL } }
                    end,
                },
            })

            local res, err = c.main()
            test.is_nil(res)
            test.is_nil(err)
            test.eq(#sent, 1)
            test.eq(sent[1].pid, "node1-pool", "coordinator must wake local pool first, bypassing dead-node2-pool")
            test.eq(#timer_durations, 2, "must arm only the due deadline and one-shot watchdog, zero idle timers")
        end)

        test.it("recovers via due watchdog force_local when busy local pool spills to a dead peer, then disarms to zero timers", function()
            -- Local node1-pool is temporarily busy (absent from idle_pools),
            -- while dead-node2-pool is still lingering in pg idle_pools.
            local idle_members: { string } = { "dead-node2-pool" }
            local sent: { { pid: string, topic: string } } = {}
            local real_nudge = pool_nudge.new({
                process = {
                    send = function(pid: string, topic: string)
                        sent[#sent + 1] = { pid = pid, topic = topic }
                        return true, nil
                    end,
                    registry = {
                        LOCAL = process.registry.LOCAL,
                        CONSISTENT = process.registry.CONSISTENT,
                        lookup = function(name: string, scope: any)
                            if name == config.POOL_NAME and scope == process.registry.LOCAL then
                                return "node1-pool", nil
                            end
                            return nil, errors.new({ kind = errors.NOT_FOUND, message = "not found" })
                        end,
                    },
                },
                pg = {
                    open = function()
                        return {
                            get_members = function() return idle_members, nil end,
                            release = function() end,
                        }, nil
                    end,
                },
            })

            local events_ch = { case_receive = function(self) return self end }
            local registry_ch = { case_receive = function(self) return self end }
            local wake_ch = { case_receive = function(self) return self end }
            local timer_ch = { case_receive = function(self) return self end }
            local epoch = assert(time.parse(time.RFC3339, "2026-01-01T00:00:00Z"))
            local now_ms = 0
            local claimed = false
            local selections = 0
            local timer_durations: { string } = {}
            local gate = job_fixture.schema_gate()

            local c = coordinator.new({
                sql_get = function()
                    return {
                        type = function() return sql.type.POSTGRES end,
                        query = function() return {}, nil end,
                        release = function() end,
                    }, nil
                end,
                policy = function()
                    return job_fixture.pool_policy({ slot_retry_after_ms = 10000 }), nil
                end,
                migrations_ready = function() return true, nil end,
                schema_channel = gate,
                events = {
                    subscribe = function() return { channel = function() return registry_ch end, close = function() end }, nil end,
                },
                reclaim = {
                    reclaim_expired = function() return 0, nil end,
                    reclaim_terminated = function() return 0, nil, 0 end,
                    close_lost_runs = function() return 0, nil end,
                },
                claim = {
                    due_backlog = function()
                        if not claimed then
                            return { count = 1, oldest_age_ms = 5, overdue = 0 }, nil
                        end
                        return { count = 0, oldest_age_ms = 0, overdue = 0 }, nil
                    end,
                },
                retention_schedule = {
                    new = function() return { deadline = function() return nil end, run = function() end } end,
                },
                pool_nudge = real_nudge,
                process = {
                    pid = function() return "coord-watchdog-recovery" end,
                    events = function() return events_ch end,
                    set_options = function() return true, nil end,
                    listen = function() return wake_ch end,
                    unlisten = function() end,
                    registry = {
                        CONSISTENT = process.registry.CONSISTENT, LOCAL = process.registry.LOCAL,
                        register = function() return true, nil end,
                        unregister = function() return true, nil end,
                        lookup = function() return nil, nil end,
                    },
                    event = process.event,
                },
                time = {
                    now = function() return epoch:add(now_ms * time.MILLISECOND) end,
                    after = function(duration: string)
                        timer_durations[#timer_durations + 1] = duration
                        return timer_ch
                    end,
                },
                channel = {
                    select = function(cases: any)
                        local gated = gate.deliver(cases); if gated then return gated end
                        if cases.default == true then return { default = true } end
                        selections = selections + 1
                        if selections == 1 then
                            -- First wake went to dead-node2-pool; watchdog must fire in 2000ms.
                            test.eq(cases[#cases], timer_ch)
                            test.eq(timer_durations[1], "2000ms")
                            test.eq(#sent, 1)
                            test.eq(sent[1].pid, "dead-node2-pool")
                            now_ms = 2000
                            return { channel = timer_ch }
                        elseif selections == 2 then
                            -- Watchdog re-check woke local node1-pool via force_local!
                            test.eq(cases[#cases], timer_ch)
                            test.eq(timer_durations[2], "2000ms")
                            test.eq(sent[#sent].pid, "node1-pool", "watchdog must force-wake local pool to recover from dead peer")
                            claimed = true
                            now_ms = 4000
                            return { channel = timer_ch }
                        elseif selections == 3 then
                            -- Once claimed (due_backlog == 0), watchdog disarms to ZERO timers!
                            test.is_true(cases[#cases] ~= timer_ch, "coordinator must disarm watchdog completely once due_backlog clears")
                            return { channel = events_ch, value = { kind = process.event.CANCEL } }
                        end
                        return { channel = events_ch, value = { kind = process.event.CANCEL } }
                    end,
                },
            })

            local res, err = c.main()
            test.is_nil(res)
            test.is_nil(err)
            test.eq(#timer_durations, 2)
        end)

        test.it("does not trap parent links and stops cleanly on LINK_DOWN", function()
            local events_ch = { case_receive = function(self) return self end }
            local wake_ch = { case_receive = function(self) return self end }
            local reg_ch = { case_receive = function(self) return self end }
            local gate = job_fixture.schema_gate()
            local seen_options: any = nil
            local unregistered = 0
            local c = coordinator.new({
                sql_get = function()
                    return {
                        type = function() return sql.type.POSTGRES end,
                        query = function() return {}, nil end,
                        release = function() end,
                    }, nil
                end,
                policy = function() return job_fixture.pool_policy({ slot_retry_after_ms = 10000 }), nil end,
                migrations_ready = function() return true, nil end,
                schema_channel = gate,
                events = {
                    subscribe = function() return { channel = function() return reg_ch end, close = function() end }, nil end,
                },
                reclaim = {
                    reclaim_expired = function() return 0, nil end,
                    reclaim_terminated = function() return 0, nil, 0 end,
                    close_lost_runs = function() return 0, nil end,
                },
                claim = {
                    due_backlog = function() return { count = 0, oldest_age_ms = 0, overdue = 0 }, nil end,
                },
                retention_schedule = {
                    new = function() return { deadline = function() return nil end, run = function() end } end,
                },
                pool_nudge = { run = function() return 0, nil end },
                process = {
                    pid = function() return "coord-link-down" end,
                    events = function() return events_ch end,
                    set_options = function(opts: any)
                        seen_options = opts
                        return true, nil
                    end,
                    listen = function() return wake_ch end,
                    unlisten = function() end,
                    registry = {
                        CONSISTENT = process.registry.CONSISTENT, LOCAL = process.registry.LOCAL,
                        register = function() return true, nil end,
                        unregister = function()
                            unregistered = unregistered + 1
                            return true, nil
                        end,
                        lookup = function() return nil, nil end,
                    },
                    event = process.event,
                },
                time = { now = function() return time.now() end, after = function() return { case_receive = function(self) return self end } end },
                channel = {
                    select = function(cases: any)
                        local gated = gate.deliver(cases); if gated then return gated end
                        if cases.default == true then return { default = true } end
                        return { channel = events_ch, value = { kind = process.event.LINK_DOWN, from = "parent-pool" } }
                    end,
                },
            })

            local res, err = c.main()
            test.is_nil(res)
            test.is_nil(err)
            test.not_nil(seen_options)
            test.is_true(seen_options.upgradable == true)
            test.is_true(seen_options.trap_links ~= true, "coordinator must not trap parent worker_pool links")
            test.eq(unregistered, 1, "coordinator must release COORDINATOR_NAME on LINK_DOWN")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
