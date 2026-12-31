-- Pending command recovery and the command dispatcher (design v5 §4.7;
-- CONTRACTS §19 dispatcher protocol). A pending declaration command is
-- executable from the command alone: recovery runs its writer step, finalizes
-- it and gives an install's drives their slots. A dispatch pass executes the
-- due pending commands, wakes every drive slot with unacknowledged control
-- demand before acknowledging exactly the demand it observed, and provisions
-- the slot of any drive left without one. Runs on SQLite and PostgreSQL.

type Map = { [string]: any }
type Writer = (string, Map) -> (any?, any)

local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local errors = require("errors")
local time = require("time")
local drive = require("drive")
local retry_clock = require("retry_clock")
local command = require("command")
local slot = require("slot")
local automation_test_engine = require("automation_test_engine")
local cf = require("control_fixture")

local DB = "app:db"
local WRITER_CREATE = "kickside.automation:declaration_writer_create"
local shared = require("recovery_shared")
local open_db, in_tx, read_drive = shared.open_db, shared.in_tx, shared.read_drive
local command_state, op_of = shared.command_state, shared.op_of
local reserve_install, reserve_reconfigure = shared.reserve_install, shared.reserve_reconfigure
local engine, writer_ok = shared.engine, shared.writer_ok

-- These dispatcher cases own a clean Automation fixture. Earlier suites
-- intentionally leave pending commands and retention evidence; none of that
-- state belongs to the command-only assertions or these maintenance cases.
local function clean_fixture(): ()
    local db = open_db()
    for _, table_name in ipairs({ "kickside_automation_prepared",
            "kickside_automation_delivery_history",
            "kickside_automation_receipt", "kickside_trigger_item_ledger", "kickside_automation_op",
            "kickside_automation_command", "kickside_automation_drive" }) do
        local _, err = db:execute("DELETE FROM " .. table_name)
        if err then db:release(); error(tostring(err)) end
    end
    db:release()
end

local function define_tests()
    test.describe("command dispatcher pass", function()
        test.before_each(clean_fixture)
        test.after_each(retry_clock.release)
        for _, state in ipairs({ "missing", "done", "dead", "cancelled" }) do
            test.it("repairs a " .. state .. " job and acknowledges only its accepted replacement wake", function()
                local id, missing_job = uuid.v7(), uuid.v7()
                local _, insert_err = in_tx(function(tx)
                    local _, err = drive.insert_tx(tx, { automation_id = id, drive_key = "main",
                        source_kind = "collection", job_id = missing_job, cursor = "committed-position", event_seq = 17 })
                    if err then return nil, err end
                    return tx:execute("UPDATE kickside_automation_drive SET wake_generation=3, wake_applied_generation=1, command_generation=4, revision=6 WHERE automation_id=$1", { id })
                end)
                test.is_nil(insert_err, tostring(insert_err))
                local db = open_db()
                local _, ledger_err = db:execute([[INSERT INTO kickside_trigger_item_ledger
                    (owner_id,source_port,item_key,dedup_key,identity_key,envelope_json,state,
                     first_failed_at,last_failed_at,created_at,updated_at)
                    VALUES ($1,'source','item','dedup','identity','{}','retrying',$2,$2,$2,$2)]], { id, drive.utc_now() })
                db:release()
                test.is_nil(ledger_err, tostring(ledger_err))
                if state ~= "missing" then
                    db = open_db()
                    local _, job_err = db:execute([[INSERT INTO kickside_job
                        (id,job_type,payload,status,job_identity,owner_kind,owner_id)
                        VALUES ($1,'kickside.automation:round','{}',$2,$3,'automation',$4)]],
                        { missing_job, state, missing_job, id })
                    db:release()
                    test.is_nil(job_err, tostring(job_err))
                end
                local before = read_drive(id, "main")
                local lib = automation_test_engine.new()
                local pass, err = lib.dispatch({ limit = 1000 })
                test.is_nil(err, tostring(err))
                local after = read_drive(id, "main")
                test.eq(after.wake_applied_generation, before.wake_generation)
                test.eq(pass.woken, 1)
                test.eq(pass.provisioned, 1)
                test.eq(pass.failures, 0)
                test.is_true(after.job_id ~= missing_job)
                test.not_nil(after.job_id)
                test.is_nil(after.repair_next_at)
                for _, key in ipairs({ "cursor", "event_seq", "command_generation", "revision", "rewind_generation",
                        "pending_command_id", "round_token", "round_seq", "delivery_revision", "wake_generation" }) do
                    test.eq(after[key], before[key], key)
                end
                local second, second_err = lib.dispatch({ limit = 1000 })
                test.is_nil(second_err, tostring(second_err))
                test.eq(second.woken, 0)
                test.eq(second.provisioned, 0)
                test.eq(read_drive(id, "main").job_id, after.job_id)
                db = open_db()
                local rows, ledger_read_err = db:query("SELECT item_key,dedup_key,identity_key,envelope_json,state FROM kickside_trigger_item_ledger WHERE owner_id=$1", { id })
                db:release()
                test.is_nil(ledger_read_err, tostring(ledger_read_err))
                test.eq(#rows, 1)
                test.eq(rows[1].item_key, "item")
                test.eq(rows[1].dedup_key, "dedup")
                test.eq(rows[1].identity_key, "identity")
                test.eq(rows[1].envelope_json, "{}")
                test.eq(rows[1].state, "retrying")
            end)

        end
        for _, failure in ipairs({ "provision", "replacement-wake" }) do
            test.it("retains demand and defers retry when stale-slot " .. failure .. " fails", function()
                local id, old = uuid.v7(), uuid.v7()
                local _, insert_err = in_tx(function(tx)
                    local _, err = drive.insert_tx(tx, { automation_id = id, drive_key = "main",
                        source_kind = "collection", job_id = old })
                    if err then return nil, err end
                    return tx:execute("UPDATE kickside_automation_drive SET wake_generation=3, wake_applied_generation=1 WHERE automation_id=$1", {id})
                end)
                test.is_nil(insert_err)
                local provisions = 0
                local lib = automation_test_engine.new({ slot = {
                    provision = function(owner: string, key: string): (any?, any)
                        provisions = provisions + 1
                        if failure == "provision" then
                            return nil, errors.new({kind = errors.UNAVAILABLE, message = "jobs unavailable"})
                        end
                        return slot.provision(owner, key)
                    end,
                    wake = function(_job: string): (any?, any) return {woken = false}, nil end,
                } })
                local pass, err = lib.dispatch({limit = 1000})
                test.is_nil(err, tostring(err))
                local after = read_drive(id, "main")
                test.eq(provisions, 1)
                test.eq(pass.failures, 1)
                test.eq(pass.woken, 0)
                test.eq(after.wake_applied_generation, 1)
                test.eq(after.wake_generation, 3)
                test.not_nil(after.repair_next_at)
                test.is_true(drive.after(after.repair_next_at, drive.utc_now()))
                local early, early_err = lib.dispatch({limit = 1000})
                test.is_nil(early_err)
                test.eq(early.failures, 0)
                test.eq(provisions, 1, "retry floor must prevent another repair")
                test.eq(early.next_deadline, pass.next_deadline)
            end)
        end

        test.it("keeps newer demand pending when a replacement accepts the observed wake", function()
            local id, old = uuid.v7(), uuid.v7()
            local _, insert_err = in_tx(function(tx)
                local _, err = drive.insert_tx(tx, { automation_id = id, drive_key = "main",
                    source_kind = "collection", job_id = old })
                if err then return nil, err end
                return tx:execute("UPDATE kickside_automation_drive SET wake_generation=3, wake_applied_generation=1 WHERE automation_id=$1", {id})
            end)
            test.is_nil(insert_err)
            local lib = automation_test_engine.new({ slot = {
                provision = slot.provision,
                wake = function(job: string): (any?, any)
                    if job ~= old then
                        local _, err = in_tx(function(tx)
                            return tx:execute("UPDATE kickside_automation_drive SET wake_generation=wake_generation+1 WHERE automation_id=$1", {id})
                        end)
                        if err then return nil, err end
                    end
                    return slot.wake(job)
                end,
            } })
            local pass, err = lib.dispatch({limit = 1000})
            test.is_nil(err, tostring(err))
            local after = read_drive(id, "main")
            test.eq(pass.woken, 1)
            test.eq(pass.provisioned, 1)
            test.eq(after.wake_applied_generation, 3)
            test.eq(after.wake_generation, 4)
            test.is_true(pass.next_deadline <= drive.utc_now())
        end)

        test.it("does not provision an unserved slot while its declaration command is pending", function()
            local id = uuid.v7()
            local _, insert_err = in_tx(function(tx)
                local _, err = drive.insert_tx(tx, { automation_id = id, drive_key = "main",
                    source_kind = "collection", job_id = uuid.v7() })
                if err then return nil, err end
                return drive.fence_for_command_tx(tx, id, {"main"}, "pending-declaration", 1)
            end)
            test.is_nil(insert_err)
            local calls: Map = {slot_inactive = true}
            local pass, err = engine(writer_ok({}), calls).dispatch({limit = 1000})
            test.is_nil(err, tostring(err))
            test.eq(#calls.provisioned, 0)
            test.eq(pass.woken, 0)
            local after = read_drive(id, "main")
            test.is_true(after.wake_generation > after.wake_applied_generation)
        end)

        test.it("does not schedule maintenance for retained prepared output without settlement proof", function()
            local owner = uuid.v7()
            local db = open_db()
            local _, seed_err = db:execute([[INSERT INTO kickside_automation_prepared
                (automation_id,idempotency_key,payload_hash,prepared_json,created_at)
                VALUES ($1,'unproven','hash','{}','1900-01-01T00:00:00Z')]], {owner})
            db:release()
            test.is_nil(seed_err)
            local pass, err = automation_test_engine.new().dispatch({limit = 1000})
            test.is_nil(err)
            test.eq(pass.pruned_prepared, 0)
            test.is_nil(pass.next_deadline, "unprunable evidence must not cause an immediate maintenance loop")
            db = open_db()
            local rows, read_err = db:query("SELECT idempotency_key FROM kickside_automation_prepared WHERE automation_id=$1", {owner})
            db:release()
            test.is_nil(read_err)
            test.eq(#rows, 1)
        end)

        test.it("retains settlement proof until its prepared output is pruned across bounded passes", function()
            local prepared_first = "00000000-0000-7000-8000-000000000002"
            local ledger_first = "00000000-0000-7000-8000-000000000001"
            local db = open_db()
            for _, pair in ipairs({{owner = prepared_first, created = "1900-01-01T00:00:00Z"},
                    {owner = ledger_first, created = "1901-01-01T00:00:00Z"}}) do
                local _, prepared_err = db:execute([[INSERT INTO kickside_automation_prepared
                    (automation_id,idempotency_key,payload_hash,prepared_json,created_at)
                    VALUES ($1,'settled','hash','{}',$2)]], {pair.owner, pair.created})
                test.is_nil(prepared_err)
                local _, ledger_err = db:execute([[INSERT INTO kickside_trigger_item_ledger
                    (owner_id,source_port,item_key,dedup_key,identity_key,envelope_json,state,
                     first_failed_at,last_failed_at,created_at,updated_at,expires_at)
                    VALUES ($1,'source','item','item','settled','{}','resolved',$2,$2,$2,$2,$2)]],
                    {pair.owner, "1900-01-01T00:00:00Z"})
                test.is_nil(ledger_err)
            end
            db:release()
            local lib = automation_test_engine.new()
            local first, first_err = lib.dispatch({limit = 1})
            test.is_nil(first_err)
            test.eq(first.pruned_prepared, 1)
            db = open_db()
            local proof, read_err = db:query("SELECT identity_key FROM kickside_trigger_item_ledger WHERE owner_id=$1", {ledger_first})
            db:release()
            test.is_nil(read_err)
            test.eq(#proof, 1, "a bounded ledger page must retain the next prepared row's proof")
            local second, second_err = lib.dispatch({limit = 1})
            test.is_nil(second_err)
            test.eq(second.pruned_prepared, 1)
            test.is_nil(second.next_deadline)
        end)

        test.it("retains expired settlement proof while a live owner still holds prepared output", function()
            local owner = uuid.v7()
            local db = open_db()
            test.not_nil((db:execute([[INSERT INTO kickside_automation_drive
                (automation_id,drive_key,source_kind) VALUES ($1,'main','none')]], {owner})))
            test.not_nil((db:execute([[INSERT INTO kickside_automation_prepared
                (automation_id,idempotency_key,payload_hash,prepared_json,created_at)
                VALUES ($1,'settled','hash','{}','1900-01-01T00:00:00Z')]], {owner})))
            test.not_nil((db:execute([[INSERT INTO kickside_trigger_item_ledger
                (owner_id,source_port,item_key,dedup_key,identity_key,envelope_json,state,
                 first_failed_at,last_failed_at,created_at,updated_at,expires_at)
                VALUES ($1,'source','item','item','settled','{}','resolved',$2,$2,$2,$2,$2)]],
                {owner, "1900-01-01T00:00:00Z"})))
            db:release()
            local lib = automation_test_engine.new()
            local first, first_err = lib.dispatch({limit = 1000})
            test.is_nil(first_err)
            test.eq(first.pruned, 0)
            test.eq(first.pruned_prepared, 0)
            test.is_nil(first.next_deadline)
            db = open_db()
            test.not_nil((db:execute("DELETE FROM kickside_automation_drive WHERE automation_id=$1", {owner})))
            db:release()
            local second, second_err = lib.dispatch({limit = 1000})
            test.is_nil(second_err)
            test.eq(second.pruned_prepared, 1)
            test.eq(second.pruned, 1)
            test.is_nil(second.next_deadline)
        end)

        test.it("persists a failed slot provisioning deadline instead of immediately looping", function()
            local id = uuid.v7()
            local _, insert_err = in_tx(function(tx)
                return drive.insert_tx(tx, { automation_id = id, drive_key = "main", source_kind = "collection" })
            end)
            test.is_nil(insert_err, tostring(insert_err))
            local pass, err = engine(writer_ok({}), { provision_error = errors.new({ kind = errors.UNAVAILABLE, message = "jobs unavailable" }) }).dispatch({ limit = 1 })
            test.is_nil(err, tostring(err))
            local d = read_drive(id, "main")
            test.not_nil(d.repair_next_at)
            test.eq(pass.next_deadline, d.repair_next_at)
            test.is_true(pass.next_deadline > drive.utc_now())
        end)

        test.it("stores a repair deadline that covers a retry delay shorter than a second", function()
            local id = uuid.v7()
            in_tx(function(tx)
                return drive.insert_tx(tx, { automation_id = id, drive_key = "main", source_kind = "collection" })
            end)
            local now = drive.utc_now()
            retry_clock.fix(now)
            local pass, err = engine(writer_ok({}), { policy = retry_clock.policy(),
                provision_error = errors.new({ kind = errors.UNAVAILABLE, message = "jobs unavailable" }) }).dispatch({ limit = 1 })
            test.is_nil(err, tostring(err))
            test.eq((read_drive(id, "main") :: Map).repair_next_at, retry_clock.next_second(now))
            test.eq(pass.next_deadline, retry_clock.next_second(now))
        end)

        test.it("backs off a whole retry delay shorter than a second when retention makes no progress", function()
            local now = drive.utc_now()
            retry_clock.fix(now)
            local pass, err = automation_test_engine.new({
                policy = retry_clock.policy(),
                receipt_retention = {
                    oldest_eligible = function(_db: any): (string?, error?) return "2000-01-01T00:00:00Z", nil end,
                    prune_orphans_tx = function(_tx: any, _cutoff: string, _limit: integer): (integer?, error?) return 0, nil end,
                },
            }).dispatch({ limit = 1 })
            test.is_nil(err, tostring(err))
            test.eq(pass.next_deadline, retry_clock.next_second(now))
        end)

        test.it("propagates a failed dispatcher notification after a durable command commit", function()
            local id = uuid.v7()
            reserve_install(id)
            local result, err = engine(writer_ok({}), { dispatcher_error = errors.new({ kind = errors.UNAVAILABLE, message = "jobs unavailable" }) }).recover_command(id)
            test.is_nil(result)
            test.not_nil(err)
            test.eq(err:kind(), errors.UNAVAILABLE)
        end)

        test.it("continues immediately when a dispatcher page leaves known wake demand", function()
            for _ = 1, 3 do
                local id = uuid.v7()
                in_tx(function(tx)
                    local _, insert_err = drive.insert_tx(tx, { automation_id = id, drive_key = "main", source_kind = "collection", job_id = uuid.v7() })
                    if insert_err then return nil, insert_err end
                    return nil, drive.fence_for_command_tx(tx, id, { "main" }, "req", 1)
                end)
            end
            local pass, err = engine(writer_ok({}), {}).dispatch({ limit = 1 })
            test.is_nil(err, tostring(err))
            test.not_nil(pass.next_deadline)
            test.is_true(pass.next_deadline <= drive.utc_now(), "remaining eligible work requires immediate continuation")
        end)

        test.it("persists a failed wake retry deadline and arms it without hot continuation", function()
            local id = uuid.v7()
            in_tx(function(tx)
                local _, insert_err = drive.insert_tx(tx, { automation_id = id, drive_key = "main", source_kind = "collection", job_id = uuid.v7() })
                if insert_err then return nil, insert_err end
                return nil, drive.fence_for_command_tx(tx, id, { "main" }, "req", 1)
            end)
            local before = drive.utc_now()
            local pass, err = engine(writer_ok({}), { wake_error = errors.new({ kind = errors.UNAVAILABLE, message = "jobs unavailable" }) }).dispatch({ limit = 1000 })
            test.is_nil(err, tostring(err))
            test.not_nil(pass.next_deadline)
            test.is_true(pass.next_deadline > before and pass.next_deadline < drive.utc_after(60000), "known failed wake must arm its retry")
            local db = open_db()
            local rows, read_err = db:query("SELECT repair_next_at FROM kickside_automation_drive WHERE automation_id=$1", { id })
            db:release()
            test.is_nil(read_err, tostring(read_err))
            test.not_nil(rows[1].repair_next_at)
        end)

        test.it("schedules maintenance for an aged terminal state owned by a live drive", function()
            local id = uuid.v7()
            local db = open_db()
            local _, drive_err = db:execute([[INSERT INTO kickside_automation_drive
                (automation_id,drive_key,source_kind) VALUES ($1,'main','none')]], {id})
            test.is_nil(drive_err)
            local _, seed_err = db:execute([[INSERT INTO kickside_trigger_item_ledger
                (owner_id,source_port,item_key,dedup_key,identity_key,envelope_json,state,
                    first_failed_at,last_failed_at,created_at,updated_at,expires_at)
                VALUES ($1,'source','item','item','item','{}','dead',$2,$2,$2,$2,$3)]],
                {id, "2000-01-01T00:00:00Z", "2999-01-01T00:00:00Z"})
            test.is_nil(seed_err)
            db:release()
            local dispatched, err = engine(writer_ok({}), {}).dispatch({limit = 1000})
            test.is_nil(err)
            test.eq(dispatched.next_deadline,"2999-01-01T00:00:00Z")
            db = open_db()
            local rows, read_err = db:query("SELECT state FROM kickside_trigger_item_ledger WHERE owner_id=$1", {id})
            test.is_nil(read_err)
            test.eq(#rows, 1)
            test.eq(rows[1].state, "dead")
            db:release()
        end)

        test.it("arms the event receipt expiry and drains aged mappings on the existing dispatcher", function()
            local id = uuid.v7()
            local age = 3 * 24 * 60 * 60 * 1000
            local updated = drive.utc_after(-age + 60000)
            local parsed = assert(time.parse(time.RFC3339, updated))
            local expiry = parsed:utc():add(age * time.MILLISECOND):format(time.RFC3339)
            local db = open_db()
            test.is_nil(select(2, db:execute([[INSERT INTO kickside_automation_drive
                (automation_id,drive_key,source_kind,action_json,job_id)
                VALUES ($1,'main','event','{"source_ref":"events"}',$2)]], { id, uuid.v7() })))
            for _, key in ipairs({ "old-a", "old-b", "recent" }) do
                test.is_nil(select(2, db:execute([[INSERT INTO kickside_automation_receipt
                    (owner_id,source_port,item_key,map_slot,identity_key,dest_ref_json,updated_at)
                    VALUES ($1,'events',$2,'slot',$2,'{"id":"remote"}',$3)]],
                    { id, key, key == "recent" and updated or "2000-01-01T00:00:00Z" })))
            end
            db:release()
            local lib = engine(writer_ok({}), {})
            local first, first_err = lib.dispatch({ limit = 1 })
            test.is_nil(first_err, tostring(first_err))
            test.eq(first.pruned_receipts, 1)
            test.is_true(first.next_deadline <= drive.utc_now())
            local second, second_err = lib.dispatch({ limit = 1 })
            test.is_nil(second_err, tostring(second_err))
            test.eq(second.pruned_receipts, 1)
            test.eq(second.next_deadline, expiry)
            local third, third_err = lib.dispatch({ limit = 1 })
            test.is_nil(third_err, tostring(third_err))
            test.eq(third.pruned_receipts, 0)
            test.eq(third.next_deadline, expiry)
        end)

        test.it("backs off instead of spinning at now when an overdue retention source makes no progress", function()
            local db = open_db()
            local id = uuid.v7()
            test.is_nil(select(2, db:execute([[INSERT INTO kickside_automation_receipt
                (owner_id,source_port,item_key,map_slot,identity_key,updated_at)
                VALUES ($1,'events','unpruned','slot','unpruned','2000-01-01T00:00:00Z')]], { id })))
            db:release()
            local before = drive.utc_now()
            local lib = automation_test_engine.new({
                receipt_retention = {
                    oldest_eligible = function(_db: any): (string?, error?) return "2000-01-01T00:00:00Z", nil end,
                    prune_orphans_tx = function(_tx: any, _cutoff: string, _limit: integer): (integer?, error?) return 0, nil end,
                },
            })
            local pass, err = lib.dispatch({ limit = 1 })
            test.is_nil(err, tostring(err))
            test.eq(pass.pruned_receipts, 0)
            test.is_true(pass.next_deadline ~= nil and pass.next_deadline > before,
                "overdue unpruned source must back off past now instead of spinning")
            local cleanup = open_db()
            test.is_nil(select(2, cleanup:execute("DELETE FROM kickside_automation_receipt WHERE owner_id=$1", { id })))
            cleanup:release()
        end)

        test.it("arms the exact earliest terminal ledger retention expiry", function()
            local id = uuid.v7()
            local expiry = drive.utc_after(5000)
            local db = open_db()
            local _, insert_err = db:execute([[INSERT INTO kickside_trigger_item_ledger
                (owner_id,source_port,item_key,dedup_key,identity_key,envelope_json,state,
                 first_failed_at,last_failed_at,created_at,updated_at,expires_at)
                VALUES ($1,'retention','x','x','x','{}','resolved',$2,$2,$2,$2,$3)]], { id, drive.utc_now(), expiry })
            test.is_nil(insert_err, tostring(insert_err))
            db:release()
            local pass, err = engine(writer_ok({}), {}).dispatch({ limit = 1000 })
            test.is_nil(err, tostring(err))
            test.eq(pass.next_deadline, expiry)
        end)

        test.it("arms and prunes delivery history with the existing dispatcher retention budget",function()
            local id=uuid.v7()
            local expiry=drive.utc_after(5000)
            local live_at=time.parse(time.RFC3339,expiry):add(-3*24*60*60*time.SECOND):format(time.RFC3339)
            local db=open_db()
            for _,key in ipairs({"expired","live"}) do
                local _,insert_err=db:execute([[INSERT INTO kickside_automation_delivery_history
                    (automation_id,drive_key,round_token,source_port,item_key,identity_key,state,round_at,expires_at)
                    VALUES ($1,'history','round','source',$2,$2,'resolved',$3,$4)]],
                    {id,key,key == "expired" and "2000-01-01T00:00:00Z" or live_at,key == "expired" and "2000-01-01T00:00:00Z" or expiry})
                test.is_nil(insert_err,tostring(insert_err))
            end
            db:release()
            local pass,err=engine(writer_ok({}),{}).dispatch({limit=1})
            test.is_nil(err,tostring(err))
            test.eq(pass.next_deadline,expiry)
            db=open_db()
            local rows,read_err=db:query("SELECT item_key FROM kickside_automation_delivery_history WHERE automation_id=$1",{id})
            db:release()
            test.is_nil(read_err,tostring(read_err))
            test.eq(#rows,1)
            test.eq(rows[1].item_key,"live")
        end)

        test.it("rearms bounded history draining until its backlog is empty",function()
            local id=uuid.v7()
            local db=open_db()
            local _,seed_err=db:execute([[WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM n WHERE x<250)
                INSERT INTO kickside_automation_delivery_history
                (automation_id,drive_key,round_token,source_port,item_key,identity_key,state,round_at,expires_at)
                SELECT $1,'main',CAST(x AS TEXT),'source',CAST(x AS TEXT),CAST(x AS TEXT),'resolved',
                    '2000-01-01T00:00:00Z','2999-01-01T00:00:00Z' FROM n]],{id})
            db:release()
            test.is_nil(seed_err,tostring(seed_err))
            local lib=engine(writer_ok({}),{})
            for _,remaining in ipairs({150,50,0}) do
                local pass,err=lib.dispatch({limit=100})
                test.is_nil(err,tostring(err))
                db=open_db()
                local rows,read_err=db:query("SELECT COUNT(*) AS n FROM kickside_automation_delivery_history WHERE automation_id=$1",{id})
                db:release()
                test.is_nil(read_err,tostring(read_err));test.eq(tonumber(rows[1].n),remaining)
                if remaining>0 then
                    test.not_nil(pass.next_deadline)
                    test.is_true(pass.next_deadline<=drive.utc_now(),"a backlog immediately rearms maintenance")
                else test.is_nil(pass.next_deadline) end
            end
        end)

        test.it("drains stored delivery expiries independently of the round age", function()
            local id = uuid.v7()
            local db = open_db()
            local recorded, future = drive.utc_now(), drive.utc_after(60000)
            local _, seed_err = db:execute([[WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM n WHERE x<5)
                INSERT INTO kickside_automation_delivery_history
                (automation_id,drive_key,round_token,source_port,item_key,identity_key,state,round_at,expires_at)
                SELECT $1,'main',CAST(x AS TEXT),'source',CAST(x AS TEXT),CAST(x AS TEXT),'resolved',$2,
                    CASE WHEN x=5 THEN $3 ELSE '2000-01-01T00:00:00Z' END FROM n]], { id, recorded, future })
            db:release()
            test.is_nil(seed_err, tostring(seed_err))
            local lib = engine(writer_ok({}), {})
            for _, remaining in ipairs({ 3, 1 }) do
                local pass, err = lib.dispatch({ limit = 2 })
                test.is_nil(err, tostring(err))
                db = open_db()
                local rows, read_err = db:query([[SELECT item_key FROM kickside_automation_delivery_history
                    WHERE automation_id=$1 ORDER BY item_key]], { id })
                db:release()
                test.is_nil(read_err, tostring(read_err))
                test.eq(#rows, remaining)
                test.eq(rows[#rows].item_key, "5")
                if remaining > 1 then
                    test.is_true(pass.next_deadline <= drive.utc_now())
                else
                    test.eq(pass.next_deadline, future)
                end
            end
            db = open_db()
            local _, cleanup_err = db:execute("DELETE FROM kickside_automation_delivery_history WHERE automation_id=$1", { id })
            db:release()
            test.is_nil(cleanup_err, tostring(cleanup_err))
        end)

        test.it("executes a due pending command and leaves one whose retry floor is ahead", function()
            local due = uuid.v7()
            local later = uuid.v7()
            reserve_install(due)
            reserve_install(later, "2999-01-01T00:00:00Z")
            local writes: { Map } = {}
            local lib = engine(writer_ok(writes), {})

            local pass, err = lib.dispatch({ limit = 1000 })
            test.is_nil(err, tostring(err))
            test.is_true(pass.commands >= 1)
            test.is_nil(command_state(due).pending)
            test.not_nil(command_state(later).pending)
            for _, w in ipairs(writes) do test.is_true(w.automation_id ~= later) end
        end)

        test.it("wakes the dispatcher when a command step is deferred with a new retry floor (A52 no polling)", function()
            local id = uuid.v7()
            reserve_install(id)
            local calls: Map = {}
            local lib = engine(function(): (any?, any)
                return nil, errors.new({ message = "component database unavailable", kind = errors.UNAVAILABLE })
            end, calls)

            local result, err = lib.recover_command(id)
            test.is_nil(err, tostring(err))
            test.eq(result.state, "pending")
            test.is_true(calls.dispatcher_woken >= 1, "a deferred command's new next_attempt_at must wake the dispatcher, never wait for a timer")
        end)

        test.it("wakes the dispatcher when a command finalizes and releases its drives' control demand (A52 no polling)", function()
            local id = uuid.v7()
            reserve_install(id)
            local writes: { Map } = {}
            local calls: Map = {}
            local lib = engine(writer_ok(writes), calls)

            local result, err = lib.recover_command(id)
            test.is_nil(err, tostring(err))
            test.eq(result.state, "succeeded")
            test.is_true(calls.dispatcher_woken >= 1, "the release a finalize commits must wake the dispatcher, never wait for a timer")
        end)

        test.it("wakes the slot of a drive with control demand and acknowledges only the demand it observed", function()
            local id = uuid.v7()
            in_tx(function(tx)
                local _, e = drive.insert_tx(tx, { automation_id = id, drive_key = "main", source_kind = "collection", job_id = uuid.v7() })
                if e then return nil, e end
                return nil, drive.fence_for_command_tx(tx, id, { "main" }, "req-1", 1)
            end)
            local calls: Map = {}
            local lib = engine(writer_ok({}), calls)
            local before = read_drive(id, "main") :: Map
            test.is_true(before.wake_generation > before.wake_applied_generation)

            local _, err = lib.dispatch({ limit = 1000 })
            test.is_nil(err, tostring(err))
            local after = read_drive(id, "main") :: Map
            test.eq(after.wake_applied_generation, before.wake_generation)
            local woke = false
            for _, job_id in ipairs(calls.woken) do if job_id == before.job_id then woke = true end end
            test.is_true(woke)
        end)

        test.it("acknowledges control demand on a drive without a source whose slot job is no longer active", function()
            local id = uuid.v7()
            in_tx(function(tx)
                local _, e = drive.insert_tx(tx, { automation_id = id, drive_key = "main", source_kind = "none", job_id = uuid.v7() })
                if e then return nil, e end
                return nil, drive.fence_for_command_tx(tx, id, { "main" }, "req-1", 1)
            end)
            local calls: Map = { slot_inactive = true }
            local before = read_drive(id, "main") :: Map
            local _, err = engine(writer_ok({}), calls).dispatch({ limit = 1000 })
            test.is_nil(err, tostring(err))
            local after = read_drive(id, "main") :: Map
            test.eq(#calls.provisioned, 0, "a wake never provisions a slot")
            test.eq(after.job_id, before.job_id)
            test.eq(after.wake_applied_generation, before.wake_generation)
        end)

        test.it("keeps control demand when the slot cannot be woken", function()
            local id = uuid.v7()
            in_tx(function(tx)
                local _, e = drive.insert_tx(tx, { automation_id = id, drive_key = "main", source_kind = "collection", job_id = uuid.v7() })
                if e then return nil, e end
                return nil, drive.fence_for_command_tx(tx, id, { "main" }, "req-1", 1)
            end)
            local lib = engine(writer_ok({}), { wake_error = errors.new({ message = "jobs down", kind = errors.UNAVAILABLE }) })
            local _, err = lib.dispatch({ limit = 1000 })
            test.is_nil(err, tostring(err))
            local after = read_drive(id, "main") :: Map
            test.is_true(after.wake_generation > after.wake_applied_generation)
        end)

        test.it("serves a run_now control on a drive whose slot job is missing", function()
            local id, missing_job = uuid.v7(), uuid.v7()
            local _, insert_err = in_tx(function(tx)
                return drive.insert_tx(tx, { automation_id = id, drive_key = "main",
                    source_kind = "collection", job_id = missing_job })
            end)
            test.is_nil(insert_err, tostring(insert_err))
            local controls = cf.engine_with("operator", cf.component_stub({ sets = {}, access = {} }, { [id] = 15 }))
            local accepted, control_err = controls.control(id, { control = "run_now", request_id = uuid.v7() })
            test.is_nil(control_err, tostring(control_err))
            test.not_nil(accepted)
            local before = read_drive(id, "main") :: Map
            test.is_true(before.wake_generation > before.wake_applied_generation, "the accepted control demands a wake")

            local pass, err = automation_test_engine.new().dispatch({ limit = 1000 })
            test.is_nil(err, tostring(err))
            test.eq(pass.failures, 0)
            local after = read_drive(id, "main") :: Map
            test.not_nil(after.job_id)
            test.is_true(after.job_id ~= missing_job, "the dispatcher provisions a replacement slot")
            test.eq(after.wake_applied_generation, before.wake_generation)
        end)

        test.it("provisions the slot of a drive left without one", function()
            local id = uuid.v7()
            in_tx(function(tx)
                return drive.insert_tx(tx, { automation_id = id, drive_key = "main", source_kind = "collection" })
            end)
            local calls: Map = {}
            local lib = engine(writer_ok({}), calls)
            local _, err = lib.dispatch({ limit = 1000 })
            test.is_nil(err, tostring(err))
            test.not_nil((read_drive(id, "main") :: Map).job_id)
        end)

        test.it("prunes both expired terminal states and preserves unresolved delivery", function()
            local id = uuid.v7()
            local db = open_db()
            local _, drive_err = db:execute([[INSERT INTO kickside_automation_drive
                (automation_id,drive_key,source_kind) VALUES ($1,'main','none')]], { id })
            test.is_nil(drive_err, tostring(drive_err))
            for _, state in ipairs({ "resolved", "dead", "retrying", "uncertain" }) do
                local _, insert_err = db:execute([[INSERT INTO kickside_trigger_item_ledger
                    (owner_id,source_port,item_key,dedup_key,identity_key,envelope_json,state,
                     first_failed_at,last_failed_at,created_at,updated_at,expires_at)
                    VALUES ($1,'source',$2,$2,$2,'{}',$3,$4,$4,$4,$4,$4)]],
                    { id, state, state, "2000-01-01T00:00:00Z" })
                test.is_nil(insert_err, tostring(insert_err))
            end
            db:release()
            local pass, err = engine(writer_ok({}), {}).dispatch({ limit = 1000 })
            test.is_nil(err, tostring(err))
            test.eq(pass.pruned, 2)
            db = open_db()
            local rows, query_err = db:query("SELECT state FROM kickside_trigger_item_ledger WHERE owner_id=$1 ORDER BY state", { id })
            db:release()
            test.is_nil(query_err, tostring(query_err))
            test.eq(#rows, 2)
            test.eq(rows[1].state, "retrying")
            test.eq(rows[2].state, "uncertain")
        end)

        test.it("prunes old terminal command outcomes and keeps pending and recent outcomes", function()
            local id = uuid.v7()
            local db = open_db()
            for _, item in ipairs({
                { id = "old-success", state = "succeeded", at = "2000-01-01T00:00:00Z" },
                { id = "old-failure", state = "failed", at = "2000-01-01T00:00:00Z" },
                { id = "old-pending", state = "pending", at = "2000-01-01T00:00:00Z" },
                { id = "recent", state = "succeeded", at = "2999-01-01T00:00:00Z" },
            }) do
                local _, insert_err = db:execute([[INSERT INTO kickside_automation_op
                    (automation_id,request_id,generation,digest,state,created_at,completed_at)
                    VALUES ($1,$2,1,'digest',$3,$4,$4)]], { id, item.id, item.state, item.at })
                test.is_nil(insert_err, tostring(insert_err))
            end
            db:release()
            local pass, err = engine(writer_ok({}), {}).dispatch({ limit = 1000 })
            test.is_nil(err, tostring(err))
            test.is_true(pass.pruned_ops >= 2)
            db = open_db()
            local rows, query_err = db:query("SELECT request_id FROM kickside_automation_op WHERE automation_id=$1 ORDER BY request_id", { id })
            db:release()
            test.is_nil(query_err, tostring(query_err))
            test.eq(#rows, 2)
            test.eq(rows[1].request_id, "old-pending")
            test.eq(rows[2].request_id, "recent")
        end)

        test.it("drains terminal command outcomes by their later timestamp across dispatcher pages", function()
            local id = uuid.v7()
            local future = drive.utc_after(60000)
            local db = open_db()
            local _, seed_err = db:execute([[WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM n WHERE x<5)
                INSERT INTO kickside_automation_op
                (automation_id,request_id,generation,digest,state,created_at,completed_at)
                SELECT $1,CAST(x AS TEXT),1,'digest','succeeded',
                    CASE WHEN x=4 THEN $2 ELSE '2000-01-02T00:00:00Z' END,
                    CASE WHEN x=5 THEN $2 ELSE '2000-01-01T00:00:00Z' END FROM n]], { id, future })
            test.is_nil(seed_err, tostring(seed_err))
            local postgres = db:type() == sql.type.POSTGRES
            local tx = assert(db:begin())
            local _, setup_err
            if postgres then _, setup_err = tx:execute("SET LOCAL enable_seqscan = off") end
            local plan
            local _, plan_err = command.oldest_terminal({
                query = function(_, statement, params)
                    local explain_err
                    plan, explain_err = tx:query((postgres and "EXPLAIN " or "EXPLAIN QUERY PLAN ") .. statement, params)
                    if explain_err then return nil, explain_err end
                    return tx:query(statement, params)
                end,
            })
            local _, rollback_err = tx:rollback()
            db:release()
            test.is_nil(setup_err, tostring(setup_err))
            test.is_nil(plan_err, tostring(plan_err))
            test.is_nil(rollback_err, tostring(rollback_err))
            local details = {}
            for _, node in ipairs(plan) do details[#details + 1] = node.detail or node["QUERY PLAN"] end
            test.contains(table.concat(details, "\n"), "idx_automation_op_retention")
            local lib = engine(writer_ok({}), {})
            for _, expected in ipairs({ 2, 1, 0 }) do
                local pass, err = lib.dispatch({ limit = 2 })
                test.is_nil(err, tostring(err))
                test.eq(pass.pruned_ops, expected)
                if expected == 2 then test.is_true(pass.next_deadline <= drive.utc_now()) end
            end
            db = open_db()
            local rows, err = db:query([[SELECT request_id FROM kickside_automation_op
                WHERE automation_id=$1 ORDER BY request_id]], { id })
            db:release()
            test.is_nil(err, tostring(err))
            test.eq(#rows, 2)
            test.eq(rows[1].request_id, "4")
            test.eq(rows[2].request_id, "5")
        end)

        test.it("prunes aged prepared output with no recovery owner", function()
            local orphan, active, pending, recent = uuid.v7(), uuid.v7(), uuid.v7(), uuid.v7()
            in_tx(function(tx)
                return drive.insert_tx(tx, { automation_id = active, drive_key = "main", source_kind = "none" })
            end)
            local db = open_db()
            local _, command_err = db:execute([[INSERT INTO kickside_automation_command
                (automation_id,generation,pending_request_id,pending_digest,pending_kind,
                 pending_input_json,pending_drives_json,pending_step)
                VALUES ($1,1,'install','digest','install','{}','[]','install')]], { pending })
            test.is_nil(command_err, tostring(command_err))
            for _, item in ipairs({
                { id = orphan, at = "2000-01-01T00:00:00Z" },
                { id = active, at = "2000-01-01T00:00:00Z" },
                { id = pending, at = "2000-01-01T00:00:00Z" },
                { id = recent, at = "2999-01-01T00:00:00Z" },
            }) do
                local _, insert_err = db:execute([[INSERT INTO kickside_automation_prepared
                    (automation_id,idempotency_key,payload_hash,prepared_json,created_at)
                    VALUES ($1,'output','hash','{}',$2)]], { item.id, item.at })
                test.is_nil(insert_err, tostring(insert_err))
            end
            db:release()
            db = open_db()
            local _, proof_err = db:execute([[INSERT INTO kickside_trigger_item_ledger
                (owner_id,source_port,item_key,dedup_key,identity_key,envelope_json,state,
                 first_failed_at,last_failed_at,created_at,updated_at,resolved_at,expires_at)
                VALUES ($1,'source','output','output','output','{}','resolved',$2,$2,$2,$2,$2,$2)]],
                {orphan, "2000-01-01T00:00:00Z"})
            db:release()
            test.is_nil(proof_err)
            local pass, err = engine(writer_ok({}), {}).dispatch({ limit = 1000 })
            test.is_nil(err, tostring(err))
            test.eq(pass.pruned_prepared, 1)
            db = open_db()
            local rows, query_err = db:query([[SELECT automation_id FROM kickside_automation_prepared
                WHERE automation_id IN ($1,$2,$3,$4)]], { orphan, active, pending, recent })
            db:release()
            test.is_nil(query_err, tostring(query_err))
            test.eq(#rows, 3)
            local kept: { [string]: boolean } = {}
            for _, row in ipairs(rows) do kept[tostring(row.automation_id)] = true end
            test.is_nil(kept[orphan])
            test.is_true(kept[active] and kept[pending] and kept[recent])
        end)
    end)
end

return test.run_cases(define_tests)
