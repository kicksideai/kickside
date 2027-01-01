local test = require("test")
local h = require("round_harness")
local json = require("json")
local time = require("time")
local drive = require("drive")
local claim = require("round_claim")
local automation_db = require("automation_db")
local deletion_worker = require("deletion_worker")
local component = require("component")
local execution_identity = require("execution_identity")
local registry = require("registry")
local uuid = require("uuid")

type Map = { [string]: any }
local PORT = "kickside.automation.round.fixture:records"
local environments: {Map} = {}
local registry_version: any = nil
local READER = "kickside.automation:test_outcome_reader"
local SECOND_READER = "kickside.automation:test_second_outcome_reader"

local function history(id: string): {Map}
    return h.query("SELECT * FROM kickside_automation_delivery_history WHERE automation_id=$1 ORDER BY round_at,round_token,source_port,item_key,identity_key", {id})
end

local function setup(items: {Map}): Map
    local env = h.setup("delivery_history")
    environments[#environments+1] = env
    h.new_drive({automation_id=env.automation_id,drive_key="history",source_kind="collection",
        action={source_ref=PORT,config={items=items},schedule={type="interval",expression="1h"}}})
    h.set_drive(env.automation_id,"history","next_run_at=$1",{h.PAST})
    return env
end

local function round(env: Map): ()
    local _,err=env.run(env.automation_id,"history")
    test.is_nil(err,tostring(err))
end

local function read_history(env: Map): {Map}
    local response, err = env.caller:call("kickside.automation:history_read_public", {id=env.automation_id})
    test.is_nil(err, tostring(err))
    test.eq(response.status, 200, h.encoded(response.body))
    test.is_true(response.body.success)
    return response.body.entries :: {Map}
end

local function advertise_reader(id: string): ()
    local entry = assert(registry.get(id))
    entry.meta = {type="automation.publication_outcomes_reader"}
    local changes = assert(registry.snapshot()):changes()
    changes:update(entry)
    assert(changes:apply())
end

local function define_tests()
    test.describe("AUTOMATION-DELIVERY-HISTORY committed admission evidence",function()
        test.after_each(function()
            if registry_version then
                assert(registry.apply_version(registry_version))
                registry_version = nil
            end
            for _,env in ipairs(environments) do
                local _,delete_err=env.caller:call("kickside.automation.agent:automations_manage",
                    {action="uninstall",id=env.automation_id})
                test.is_nil(delete_err,tostring(delete_err))
                local removed,remove_err=deletion_worker.run(env.automation_id)
                test.is_nil(remove_err,tostring(remove_err))
                test.is_true(removed.deleted)
            end
            environments={}
        end)

        test.it("reads optional publication outcomes by type under the history caller", function()
            local env = setup({{key="a"}, {key="b"}, {key="c"}, {key="d"}})
            local restricted = h.setup("restricted_publication")
            environments[#environments+1] = restricted
            round(env)
            for _, key in ipairs({"a", "b", "c"}) do
                local ref = {kb_id=key == "b" and restricted.automation_id or env.automation_id,
                    external_id=key, publication_id=uuid.v7()}
                h.exec("UPDATE kickside_automation_delivery_history SET publication_ref_json=$1 WHERE automation_id=$2 AND item_key=$3",
                    {h.encoded(ref), env.automation_id, key})
            end

            local function outcomes(expected: Map): ()
                local entries = read_history(env)
                test.eq(#entries, 4)
                for _, entry in ipairs(entries) do
                    test.is_nil(entry.publication_ref)
                    if expected[entry.item_key] then
                        test.not_nil(entry.indexing, tostring(entry.item_key))
                        test.eq(entry.indexing.status, "indexed")
                        test.eq(entry.indexing.reason, env.owner .. ":" .. entry.item_key)
                    else
                        test.is_nil(entry.indexing)
                    end
                end
            end

            outcomes({})
            registry_version = assert(registry.current_version())
            advertise_reader(READER)
            outcomes({a=true, c=true})
            advertise_reader(SECOND_READER)
            outcomes({})
        end)

        test.it("projects only the source URL of each delivered item", function()
            local env = setup({})
            local function source(identity: any, target: string, args: any, opts: any): (any?, any)
                if target == "kickside.automation:round_acquire" then
                    return {success=true, items={
                        {item_key="direct", dedup_key="direct", op="upsert", payload={source_url="https://example.test/one",
                            attachment={ref={source_url="https://example.test/ignored"}}}},
                        {item_key="attachment", dedup_key="attachment", op="upsert", payload={
                            source_url="javascript:void(0)",
                            attachment={ref={source_url="https://example.test/two", private="internal"}}}},
                        {item_key="plain", dedup_key="plain", op="upsert", payload={}},
                        {item_key="failed", dedup_key="failed", op="upsert", payload={directive="fail_dead",
                            source_url="https://example.test/failed"}},
                    }, next_cursor={}, has_more=false}, nil
                end
                return env.run_as(identity, target, args, opts)
            end
            local _, err = env.run(env.automation_id, "history", source)
            test.is_nil(err, tostring(err))
            local entries = read_history(env)
            test.eq(#entries, 4)
            local urls = {direct="https://example.test/one", attachment="https://example.test/two"}
            for _, entry in ipairs(entries) do
                test.eq(entry.source_url, urls[entry.item_key])
                test.is_nil(entry.payload)
                test.is_nil(entry.attachment)
            end
        end)
        test.it("returns both new child-rooted and stored inherited identities from public delivery history", function()
            local env = h.setup("child_history")
            environments[#environments+1] = env
            local child, install_err = env.caller:call("kickside.automation:history_install_child", {parent_id = env.thread_id})
            test.is_nil(install_err, tostring(install_err))
            test.is_true(child.success)
            environments[#environments+1] = {caller = env.caller, automation_id = child.id}

            local receipt, receipt_err = component.get_identity_receipt(child.id)
            test.is_nil(receipt_err, tostring(receipt_err))
            local original = receipt.execution_identity
            test.eq(original.principal.id, env.owner)
            test.eq(original.authorized_by.id, env.owner)
            test.eq(original.component_id, child.id)
            h.set_drive(child.id, "main", "next_run_at=$1", {h.PAST})
            local _, run_err = env.run(child.id, "main", execution_identity.run_as)
            test.is_nil(run_err, tostring(run_err))

            local rows = history(child.id)
            test.eq(#rows, 1)
            local inherited = assert(json.decode(rows[1].execution_identity_json))
            inherited.identity.component_id = env.thread_id
            h.exec([[INSERT INTO kickside_automation_delivery_history
                (automation_id,drive_key,round_token,source_port,item_key,identity_key,state,
                    execution_identity_json,round_at,expires_at)
                SELECT automation_id,drive_key,round_token,source_port,$1,identity_key,state,$2,round_at,expires_at
                FROM kickside_automation_delivery_history WHERE automation_id=$3 AND item_key=$4]],
                {"inherited-item", h.encoded(inherited), child.id, "board-item"})

            local entries = read_history({caller = env.caller, automation_id = child.id})
            test.eq(#entries, 2)
            local expected = {["board-item"] = original, ["inherited-item"] = inherited.identity}
            for _, entry in ipairs(entries) do
                test.eq(entry.state, "resolved")
                test.eq(entry.evidence_status, "recorded")
                test.eq(h.encoded(entry.evidence.identity), h.encoded(expected[entry.item_key]))
            end
        end)

        for _,case in ipairs({{directive="observe_identity",state="resolved"},
            {directive="skip",state="resolved"},{directive="fail_dead",state="dead"},
            {directive="fail_always",state="retrying"},{directive="wait",state="waiting"},
            {directive="uncertain",state="uncertain"}}) do
            test.it("retains " .. case.directive .. " and authoritative ledger state",function()
                local env=setup({{key="one",directive=case.directive}})
                round(env)
                local rows=history(env.automation_id)
                if case.directive == "skip" then
                    test.eq(#rows,0)
                    test.is_nil(h.ledger_row(env.automation_id,"one"))
                    return
                end
                test.eq(#rows,1)
                test.eq(rows[1].state,case.state)
                test.eq(rows[1].drive_key,"history")
                test.eq(rows[1].source_port,PORT)
                test.eq(rows[1].item_key,"one")
                test.eq(rows[1].round_at,h.read_drive(env.automation_id,"history").last_round_at)
                test.not_nil(rows[1].round_token)
                test.not_nil(rows[1].identity_key)
                test.is_true(rows[1].expires_at > rows[1].round_at)
                local admitted,decode_err=json.decode(rows[1].execution_identity_json)
                test.is_nil(decode_err,tostring(decode_err))
                test.eq(admitted.identity.principal.id,env.owner)
                test.eq(admitted.identity.authorized_by.id,env.owner)
                test.is_nil(admitted.inferred)
                if case.state == "resolved" then test.is_nil(h.ledger_row(env.automation_id,"one"))
                else test.eq(h.ledger_row(env.automation_id,"one").state,case.state) end
                test.eq(next(h.read_drive(env.automation_id,"history").admission),nil)
                local before=h.encoded(rows)
                round(env)
                test.eq(h.encoded(history(env.automation_id)),before,"A round without work rewrites historical evidence")
            end)
        end

        test.it("does not append unchanged skipped items on later scheduled scans",function()
            local env=setup({})
            local function source(identity: any,target: string,args: any,opts: any): (any?,any)
                if target == "kickside.automation:round_acquire" then
                    return {success=true,items={{item_key="unchanged",dedup_key="unchanged",op="upsert",
                        payload={directive="skip"}}},next_cursor={},has_more=false},nil
                end
                return env.run_as(identity,target,args,opts)
            end
            for scan=1,4 do
                h.set_drive(env.automation_id,"history","next_run_at=$1",{h.PAST})
                local _,err=env.run(env.automation_id,"history",source)
                test.is_nil(err,tostring(err))
            end
            test.eq(#history(env.automation_id),0,"skips append no delivery or state transition")
            local before=h.encoded(h.ledger_row(env.automation_id,"unchanged"))
            h.exec("DELETE FROM kickside_automation_delivery_history WHERE automation_id=$1",{env.automation_id})
            h.set_drive(env.automation_id,"history","next_run_at=$1",{h.PAST})
            local _,err=env.run(env.automation_id,"history",source)
            test.is_nil(err,tostring(err))
            test.eq(#history(env.automation_id),0,"history eviction preserves unchanged classification")
            test.eq(h.encoded(h.ledger_row(env.automation_id,"unchanged")),before,"unchanged classifications write no ledger state")
        end)

        test.it("reevaluates a retained skip and records a later delivery of the same identity",function()
            local env=setup({})
            local skip=true
            local function source(identity: any,target: string,args: any,opts: any): (any?,any)
                if target == "kickside.automation:round_acquire" then
                    return {success=true,items={{item_key="filtered",dedup_key="filtered",op="upsert",
                        payload=skip and {directive="skip"} or {}}},next_cursor={},has_more=false},nil
                end
                return env.run_as(identity,target,args,opts)
            end
            for scan=1,2 do
                h.set_drive(env.automation_id,"history","next_run_at=$1",{h.PAST})
                local _,err=env.run(env.automation_id,"history",source)
                test.is_nil(err,tostring(err))
                skip=false
            end
            local rows=history(env.automation_id)
            test.eq(#rows,1)
            test.eq(rows[1].state,"resolved")
            test.is_nil(h.ledger_row(env.automation_id,"filtered"))
        end)

        test.it("retains actual deliveries even when their resolved state repeats",function()
            local env=setup({})
            local function source(identity: any,target: string,args: any,opts: any): (any?,any)
                if target == "kickside.automation:round_acquire" then
                    return {success=true,items={{item_key="delivered",dedup_key="delivered",op="upsert",payload={}}},
                        next_cursor={},has_more=false},nil
                end
                return env.run_as(identity,target,args,opts)
            end
            for scan=1,3 do
                h.set_drive(env.automation_id,"history","next_run_at=$1",{h.PAST})
                local _,err=env.run(env.automation_id,"history",source)
                test.is_nil(err,tostring(err))
            end
            test.eq(#history(env.automation_id),3)
        end)

        test.it("waits for the next cadence when a completed idle pull outlasts its interval",function()
            local env=h.setup("idle_cadence")
            environments[#environments+1] = env
            h.new_drive({automation_id=env.automation_id,drive_key="history",source_kind="collection",
                action={source_ref=PORT,config={items={}},schedule={type="interval",expression="1s"}}})
            h.set_drive(env.automation_id,"history","next_run_at=$1",{h.PAST})
            local started = time.now():utc()
            local finished = started:add(2 * time.SECOND)
            local clock = started
            local original_now, original_after = drive.utc_now, drive.utc_after
            drive.utc_now = function(): string return clock:format(time.RFC3339) end
            drive.utc_after = function(ms: integer): string
                return clock:add(ms * time.MILLISECOND):format(time.RFC3339)
            end
            local function pull(identity: any, target: string, args: any, opts: any): (any?, any)
                local response, err = env.run_as(identity, target, args, opts)
                if target == "kickside.automation:round_acquire" then clock = finished end
                return response, err
            end
            -- The runner returns after the harness captures jobs.complete.
            local ok, result, err = pcall(env.run, env.automation_id, "history", pull)
            drive.utc_now, drive.utc_after = original_now, original_after
            if not ok then error(tostring(result)) end
            test.is_nil(err, tostring(err))
            test.is_true(result.self_completed)
            test.eq(#env.completions, 1)
            local completion = env.last_completion()
            test.eq(completion.id, env.last_job.id)
            test.eq(completion.options.rearm, finished:add(time.SECOND):format(time.RFC3339))
            local completed = h.read_drive(env.automation_id, "history")
            test.eq(completed.next_run_at, completion.options.rearm)
            local decision_at = finished:format(time.RFC3339)
            test.is_true(drive.after(completed.next_run_at,decision_at),"an idle pull rearms in the future")
            local decision,claim_err=automation_db.in_tx(function(tx)
                return claim.stamp_tx(tx,env.automation_id,"history",{token=env.last_job.lease_token},decision_at,{ms=60000})
            end)
            test.is_nil(claim_err,tostring(claim_err))
            test.eq(decision.state,claim.STATE.IDLE)
            test.eq(decision.rearm,completed.next_run_at)
            test.eq(h.read_drive(env.automation_id,"history").round_seq,completed.round_seq)
            test.eq(#history(env.automation_id),0)
        end)

        test.it("appends a retry outcome without rewriting its original admission or first failure",function()
            local env=setup({{key="retry",directive="fail_retry"}})
            round(env)
            local first=history(env.automation_id)
            test.eq(#first,1)
            test.eq(first[1].state,"retrying")
            h.exec("UPDATE kickside_trigger_item_ledger SET next_attempt_at=$1 WHERE owner_id=$2",{h.PAST,env.automation_id})
            round(env)
            local rows=history(env.automation_id)
            test.eq(#rows,2)
            local retained: Map?=nil
            local resolved: Map?=nil
            for _,row in ipairs(rows) do
                if row.round_token == first[1].round_token then retained=row else resolved=row end
            end
            test.eq(h.encoded(retained),h.encoded(first[1]))
            test.eq(resolved.state,"resolved")
            test.eq(resolved.execution_identity_json,first[1].execution_identity_json)
            test.eq(resolved.identity_key,first[1].identity_key)
            test.eq(h.ledger_row(env.automation_id,"retry").state,"resolved")
        end)

        test.it("keeps history isolated by automation even when source and item keys match",function()
            local first=setup({{key="shared"}})
            local second=setup({{key="shared"}})
            round(first);round(second)
            for _,env in ipairs({first,second}) do
                local rows=history(env.automation_id)
                test.eq(#rows,1)
                local admitted,decode_err=json.decode(rows[1].execution_identity_json)
                test.is_nil(decode_err,tostring(decode_err))
                test.eq(admitted.identity.principal.id,env.owner)
            end
        end)
    end)
end

local run_cases=test.run_cases(define_tests)
return {run=function(options: any): any return run_cases(options) end}
