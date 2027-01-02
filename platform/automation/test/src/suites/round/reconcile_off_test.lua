-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Turning the reconciliation of an installed Data Sync off once its source
-- offers no key listing: the reconcile drive, its slot and its open deletes go
-- through one recoverable command, and no delete is sent afterwards. Runs on
-- SQLite and PostgreSQL.

local test = require("test")
local json = require("json")
local errors = require("errors")
local registry = require("registry")
local command = require("command")
local drive = require("drive")
local engine_factory = require("engine_factory")
local jobs = require("jobs")
local ledger = require("round_ledger")
local slot = require("slot")
local slot_purge = require("slot_purge")
local h = require("round_harness")

type Map = { [string]: any }

local MANAGE = "kickside.automation.agent:automations_manage"
local RECORDS = "kickside.automation.round.fixture:records"
local STORE = "kickside.automation.round.fixture:idempotent_store"
local SCOPE = "reconcile:" .. RECORDS
local OPEN = { "dead", "parked", "retrying", "uncertain", "waiting" }

local function change_registry(change: (any) -> ()): ()
    local changes = assert(registry.snapshot()):changes()
    change(changes)
    assert(changes:apply())
end

-- An engine whose declaration writer refuses every call.
local function without_writer(overrides: Map?): any
    local dependencies: Map = { funcs = { new = function(): (any, any)
        return { call = function(): (any?, any)
            return nil, errors.new({ kind = errors.PERMISSION_DENIED, retryable = false, message = "the writer runs once" })
        end }, nil
    end } }
    for name, dependency in pairs(overrides or {}) do dependencies[name] = dependency end
    return engine_factory.new(dependencies)
end

local function define_tests()
    test.describe("turning reconciliation off", function()
        local port: any = nil
        local env: Map = {}
        local id = ""

        local function declaration(overrides: Map?): Map
            local input: Map = { title = "Records to store", sink_port = STORE, sink_config = {}, transform = { kind = "none" },
                trigger = { v = 2, source = RECORDS, backfill = "all", schedule = { type = "interval", expression = "30m" } },
                enabled = true }
            for k, v in pairs(overrides or {}) do input[k] = v end
            return input
        end

        local function edit(overrides: Map?): (any, any)
            return env.caller:call(MANAGE, { action = "reconfigure", id = id, input = declaration(overrides) })
        end

        local function cleanup(): Map?
            local db = h.db()
            local row, err = drive.get(db, id, "reconcile")
            db:release()
            test.is_nil(err, tostring(err))
            return row
        end

        local function pending(): Map?
            local db = h.db()
            local held, err = command.pending(db, id)
            db:release()
            test.is_nil(err, tostring(err))
            return held
        end

        local function receive(key: string): ()
            h.exec([[INSERT INTO kickside_automation_receipt (owner_id,source_port,item_key,map_slot,identity_key,dest_ref_json,updated_at)
                VALUES ($1,$2,$3,'',$4,$5,$6)]], { id, RECORDS, key, key, json.encode({ id = id }), h.PAST })
        end

        local function receipts(): integer
            return #h.query("SELECT item_key FROM kickside_automation_receipt WHERE owner_id=$1", { id })
        end

        local function sends(): integer
            return #h.query("SELECT id FROM round_fixture_log WHERE drive_key='sink' AND detail_json LIKE $1", { '%"' .. id .. '"%' })
        end

        local function slots(job_id: string): integer
            return #h.query("SELECT id FROM kickside_job WHERE id=$1", { job_id })
        end

        -- hold inserts one ledger row of each open state; round names the live
        -- round that reserved the uncertain one.
        local function hold(scope: string, round: string?): ()
            for _, state in ipairs(OPEN) do
                local item = { op = "delete", item_key = state, dedup_key = state, payload = {},
                    reservation = state == "uncertain" and round and { round = round, key = state } or nil }
                h.exec([[INSERT INTO kickside_trigger_item_ledger (owner_id,source_port,item_key,dedup_key,identity_key,envelope_json,
                    state,next_attempt_at,first_failed_at,last_failed_at,created_at,updated_at)
                    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)]],
                    { id, scope, state, state, scope .. state, json.encode(item), state, h.PAST, h.PAST, h.PAST, h.PAST, h.PAST })
            end
        end

        local function rows(scope: string): { Map }
            return h.query("SELECT item_key,state,error_code,envelope_json,next_attempt_at,resolved_at,expires_at"
                .. " FROM kickside_trigger_item_ledger WHERE owner_id=$1 AND source_port=$2 ORDER BY item_key", { id, scope })
        end

        local function expect_open(scope: string): ()
            local held = rows(scope)
            test.eq(#held, #OPEN)
            for _, row in ipairs(held) do test.eq(row.state, row.item_key) end
        end

        local function expect_off(job_id: string): ()
            test.is_nil(cleanup())
            test.is_nil(pending())
            test.eq(slots(job_id), 0)
            local settled = rows(SCOPE)
            test.eq(#settled, #OPEN)
            for _, row in ipairs(settled) do
                test.eq(row.state, "resolved", row.item_key)
                test.eq(row.error_code, "discarded")
                test.eq(row.envelope_json, "{}")
                test.is_nil(row.next_attempt_at)
                test.not_nil(row.resolved_at)
                test.not_nil(row.expires_at)
            end
        end

        -- run_all runs a due round of both drives.
        local function run_all(): ()
            for _, key in ipairs({ "main", "reconcile" }) do
                h.exec("UPDATE kickside_automation_drive SET next_run_at=$1 WHERE automation_id=$2 AND drive_key=$3", { h.PAST, id, key })
                local _, err = env.run(id, key)
                test.is_nil(err, tostring(err))
            end
        end

        test.before_each(function()
            port = assert(registry.get(RECORDS)) :: any
            env = h.setup("reconcile_off")
            local installed, err = env.caller:call(MANAGE, { action = "install", type = "kickside.sync:sync",
                input = declaration({ reconcile = true }) })
            test.is_nil(err, tostring(err))
            test.is_true(installed.success, tostring(installed.error))
            id = installed.id
        end)

        local function offer(reconcile: any): ()
            local entry = assert(registry.get(RECORDS)) :: any
            entry.data.reconcile = reconcile
            change_registry(function(changes: any): () changes:update(entry) end)
        end

        test.after_each(function()
            change_registry(function(changes: any): () changes:update(port) end)
            -- Other suites read the earliest retention deadline and the sink log
            -- of the whole store.
            h.exec("DELETE FROM kickside_trigger_item_ledger WHERE owner_id=$1", { id })
            h.exec("DELETE FROM kickside_automation_delivery_history WHERE automation_id=$1", { id })
            h.exec("DELETE FROM round_fixture_log WHERE drive_key='idempotent-sink' AND detail_json LIKE $1", { '%"sink_op":"delete"%' })
        end)

        test.it("removes the cleanup, settles its deletes, keeps the records and sends nothing afterwards", function()
            receive("removed-before")
            h.exec("UPDATE kickside_automation_drive SET reconcile_next_at=$1 WHERE automation_id=$2 AND drive_key='reconcile'", { h.PAST, id })
            for _ = 1, 2 do
                local _, err = env.run(id, "reconcile")
                test.is_nil(err, tostring(err))
            end
            test.eq(sends(), 1, "the cleanup deletes while the source offers its listing")

            receive("kept")
            local kept = receipts()
            hold(SCOPE)
            hold(RECORDS)
            h.exec("UPDATE kickside_automation_drive SET unresolved_count=4,uncertain_count=1 WHERE automation_id=$1 AND drive_key='reconcile'", { id })
            local job_id = tostring((cleanup() :: Map).job_id)
            test.eq(slots(job_id), 1)
            offer(nil)

            local result, err = edit()
            test.is_nil(err, tostring(err))
            test.is_true(result.success)
            expect_off(job_id)
            expect_open(RECORDS)
            test.eq(receipts(), kept)
            test.is_nil(h.read_drive(id, "main").applied.declaration.reconcile)

            h.exec("DELETE FROM kickside_trigger_item_ledger WHERE owner_id=$1 AND source_port=$2", { id, RECORDS })
            run_all()
            offer(port.data.reconcile)
            run_all()
            local _, recover_err = engine_factory.new({}).recover_command(id)
            test.is_nil(recover_err, tostring(recover_err))
            run_all()
            test.eq(sends(), 1)
            test.eq(receipts(), kept)
        end)

        test.it("lets the settled deletes expire with the other tombstones", function()
            hold(SCOPE)
            offer(nil)
            local _, err = edit()
            test.is_nil(err, tostring(err))
            local function prune(): ()
                local db = h.db()
                local tx = assert(db:begin())
                local _, prune_err = ledger.prune_tx(tx, drive.utc_now(), 1000)
                if prune_err then tx:rollback() else tx:commit() end
                db:release()
                test.is_nil(prune_err, tostring(prune_err))
            end
            prune()
            test.eq(#rows(SCOPE), #OPEN, "a fresh tombstone stays for its retention")
            h.exec("UPDATE kickside_trigger_item_ledger SET expires_at=$1 WHERE owner_id=$2", { h.PAST, id })
            prune()
            test.eq(#rows(SCOPE), 0)
        end)

        test.it("waits for a running cleanup, then finishes from the written declaration at any interruption", function()
            hold(SCOPE, "live-round")
            receive("kept")
            h.exec("UPDATE kickside_automation_drive SET round_token=$1,round_until=$2 WHERE automation_id=$3 AND drive_key='reconcile'",
                { "live-round", "2999-01-01T00:00:00Z", id })
            local job_id = tostring((cleanup() :: Map).job_id)
            local lease = h.lease_job(job_id)
            offer(nil)

            local _, err = edit()
            test.not_nil(err)
            test.contains(tostring(err), "pending")
            test.eq((pending() :: Map).kind, "reconfigure_without_reconcile")
            test.is_nil((cleanup() :: Map).round_token, "the running round cannot commit or send")
            test.eq((cleanup() :: Map).uncertain_count, 1)
            expect_open(SCOPE)

            local _, run_err = env.run(id, "reconcile")
            test.is_nil(run_err, tostring(run_err))
            test.eq(env.last_completion().options.record.status, "parked")
            test.is_nil(env.last_completion().options.rearm, "its own lease would hold the removal back")
            expect_open(SCOPE)

            local _, complete_err = jobs.complete(job_id, { token = lease.lease_token, execution_seq = lease.execution_seq },
                { record = { status = "parked", error = "fenced" } })
            test.is_nil(complete_err, tostring(complete_err))
            local interrupted = without_writer({ slot = { wake_dispatcher = slot.wake_dispatcher,
                purge = function(owner: string, key: string): (any?, any)
                    local _, purge_err = slot_purge.purge_slot({ namespace = slot.NAMESPACE, scope = owner, key = key })
                    test.is_nil(purge_err, tostring(purge_err))
                    return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "interrupted after the removal" })
                end } })
            local held, held_err = interrupted.recover_command(id)
            test.is_nil(held_err, tostring(held_err))
            test.eq(held.state, "pending")
            test.eq(slots(job_id), 0)
            test.not_nil(cleanup())
            expect_open(SCOPE)

            local finished, finish_err = without_writer().recover_command(id)
            test.is_nil(finish_err, tostring(finish_err))
            test.eq(finished.state, "succeeded")
            expect_off(job_id)
            run_all()
            test.eq(sends(), 0)
            test.eq(receipts(), 1)
        end)

        test.it("stays pending on a node that does not know the command", function()
            hold(SCOPE)
            local job_id = tostring((cleanup() :: Map).job_id)
            local lease = h.lease_job(job_id)
            offer(nil)
            local _, err = edit()
            test.not_nil(err)

            local known: Map = {}
            for name, value in pairs(command) do known[name] = value end
            known.RECONFIGURE_WITHOUT_RECONCILE = nil
            known.RECONFIGURES = { reconfigure = true }
            local older = engine_factory.new({ command = known })
            local held, held_err = older.recover_command(id)
            test.is_nil(held_err, tostring(held_err))
            test.eq(held.state, "pending")
            for _, key in ipairs({ "main", "reconcile" }) do
                local recovered, recover_err = older.recover_drive(id, key)
                test.is_nil(recover_err, tostring(recover_err))
                test.is_false(recovered.stamp)
                test.eq(recovered.state, "pending")
            end
            test.not_nil((cleanup() :: Map).pending_command_id)
            expect_open(SCOPE)

            local _, complete_err = jobs.complete(job_id, { token = lease.lease_token, execution_seq = lease.execution_seq },
                { record = { status = "parked", error = "fenced" } })
            test.is_nil(complete_err, tostring(complete_err))
            local finished, finish_err = without_writer().recover_command(id)
            test.is_nil(finish_err, tostring(finish_err))
            test.eq(finished.state, "succeeded")
            expect_off(job_id)
            test.eq(sends(), 0)
        end)

        test.it("keeps the cleanup when the declaration is refused", function()
            hold(SCOPE)
            offer(nil)
            -- The writer refuses a command behind the component's fence before its first write.
            h.exec("UPDATE kickside_component_declaration_fence SET applied_command_generation=1000 WHERE component_id=$1", { id })
            local function stored(): Map
                return {
                    component = h.query("SELECT private_context,context_revision FROM kickside_components WHERE component_id=$1", { id }),
                    meta = h.query("SELECT key,value FROM kickside_component_meta WHERE component_id=$1 ORDER BY key", { id }),
                    fence = h.query("SELECT applied_command_generation,command_id,declaration_hash FROM kickside_component_declaration_fence"
                        .. " WHERE component_id=$1", { id }),
                    drives = h.query("SELECT drive_key,applied_json,applied_hash,source_kind,action_json,phase,enabled,job_id,next_run_at,"
                        .. "reconcile_next_at,unresolved_count,uncertain_count,last_error_json FROM kickside_automation_drive"
                        .. " WHERE automation_id=$1 ORDER BY drive_key", { id }),
                    slot = h.query("SELECT id,status FROM kickside_job WHERE id=$1", { (cleanup() :: Map).job_id }),
                    ledger = h.query("SELECT * FROM kickside_trigger_item_ledger WHERE owner_id=$1 ORDER BY item_key", { id }),
                }
            end
            local before = stored()
            test.eq(#before.component, 1)
            test.is_true(#before.meta > 0)
            test.eq(#before.fence, 1)
            test.eq(#before.drives, 2)
            test.eq(#before.slot, 1)
            test.eq(#before.ledger, #OPEN)

            local function expect_unchanged(): ()
                local after = stored()
                for name, rows_before in pairs(before) do
                    test.eq(h.encoded(after[name]), h.encoded(rows_before), name)
                end
            end

            local _, stale_err = edit({ title = "Refused title" })
            test.not_nil(stale_err)
            test.contains(tostring(stale_err), "stale or changed declaration command")
            test.eq((pending() :: Map).kind, "reconfigure_without_reconcile")
            expect_unchanged()

            local _, refuse_err = without_writer().recover_command(id)
            test.not_nil(refuse_err)
            test.is_true(errors.is(refuse_err, errors.PERMISSION_DENIED), tostring(refuse_err))
            test.is_nil(pending())
            expect_unchanged()
        end)
    end)
end

return { run = test.run_cases(define_tests) }
