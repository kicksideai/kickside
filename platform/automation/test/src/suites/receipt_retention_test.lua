local sql = require("sql")
local uuid = require("uuid")
local test = require("test")
local retention = require("receipt_retention")

local function db(): any
    local opened, err = sql.get("app:db")
    if err or not opened then error(tostring(err)) end
    return opened
end

local function exec(statement: string, args: { any }): ()
    local opened = db()
    local _, err = opened:execute(statement, args)
    opened:release()
    test.is_nil(err, tostring(err))
end

local function count(owner: string): integer
    local opened = db()
    local rows, err = opened:query("SELECT COUNT(*) AS n FROM kickside_automation_receipt WHERE owner_id=$1", { owner })
    opened:release()
    test.is_nil(err, tostring(err))
    return tonumber(rows[1].n) :: integer
end

-- What one maintenance statement reads at rest: blocks on PostgreSQL, full
-- receipt walks in the plan on SQLite.
local function visited(opened: any, statement: string, params: { any }): (integer, string)
    if tostring(opened:type()) == sql.type.SQLITE then
        local rows, err = opened:query("EXPLAIN QUERY PLAN " .. statement, params)
        test.is_nil(err, tostring(err))
        local walks, plan = 0, {}
        for _, row in ipairs(rows) do
            local detail = tostring(row.detail)
            plan[#plan + 1] = detail
            if detail:find("idx_automation_receipt_retention", 1, true) or detail == "SCAN r" then walks = walks + 1 end
        end
        return walks, table.concat(plan, "\n")
    end
    local tx = assert(opened:begin())
    local rows, err = tx:query("EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON) " .. statement, params)
    test.is_nil(select(2, tx:rollback()))
    test.is_nil(err, tostring(err))
    local plan = tostring(rows[1]["QUERY PLAN"])
    local blocks = 0
    for _, name in ipairs({ "Shared Hit Blocks", "Shared Read Blocks" }) do
        blocks = blocks + math.floor(tonumber(plan:match('"' .. name .. '":%s*(%d+)')) or 0)
    end
    return blocks, plan
end

-- A database that notes every statement sent through it.
local function recording(opened: any): (any, { any })
    local statements: { any } = {}
    return {
        type = function() return opened:type() end,
        db_type = function() return opened:type() end,
        query = function(_: any, statement: string, params: any?)
            statements[#statements + 1] = { statement, params or {} }
            return opened:query(statement, params or {})
        end,
        execute = function(_: any, statement: string, params: any?)
            statements[#statements + 1] = { statement, params or {} }
            return opened:execute(statement, params or {})
        end,
    }, statements
end

return test.run_cases(function()
    test.describe("automation orphan receipt retention", function()
        test.it("drains old deleted-owner receipts in bounded batches and keeps recoverable receipts", function()
            local orphan, active, pending, recent = uuid.v7(), uuid.v7(), uuid.v7(), uuid.v7()
            exec([[INSERT INTO kickside_automation_drive (automation_id,drive_key,source_kind)
                VALUES ($1,'main','none')]], { active })
            exec([[INSERT INTO kickside_automation_command
                (automation_id,generation,pending_request_id,pending_digest,pending_kind,
                 pending_input_json,pending_drives_json,pending_step)
                VALUES ($1,1,'install','digest','install','{}','[]','install')]], { pending })
            for _, row in ipairs({
                { orphan, "old-a", "2000-01-01T00:00:00Z" },
                { orphan, "old-b", "2000-01-01T00:00:00Z" },
                { active, "live", "2000-01-01T00:00:00Z" },
                { pending, "pending", "2000-01-01T00:00:00Z" },
                { recent, "recent", "2999-01-01T00:00:00Z" },
            }) do
                exec([[INSERT INTO kickside_automation_receipt
                    (owner_id,source_port,item_key,map_slot,identity_key,updated_at)
                    VALUES ($1,'source',$2,'slot',$2,$3)]], row)
            end
            local opened = db()
            local tx, begin_err = opened:begin()
            test.is_nil(begin_err, tostring(begin_err))
            local first, first_err = retention.prune_orphans_tx(tx, "2020-01-01T00:00:00Z", 1)
            test.is_nil(first_err, tostring(first_err))
            test.eq(first, 1)
            local second, second_err = retention.prune_orphans_tx(tx, "2020-01-01T00:00:00Z", 1)
            test.is_nil(second_err, tostring(second_err))
            test.eq(second, 1)
            local _, commit_err = tx:commit()
            opened:release()
            test.is_nil(commit_err, tostring(commit_err))
            test.eq(count(orphan), 0)
            test.eq(count(active), 1)
            test.eq(count(pending), 1)
            test.eq(count(recent), 1)
            for _, owner in ipairs({ orphan, active, pending, recent }) do
                exec("DELETE FROM kickside_automation_receipt WHERE owner_id=$1", { owner })
                exec("DELETE FROM kickside_automation_drive WHERE automation_id=$1", { owner })
                exec("DELETE FROM kickside_automation_command WHERE automation_id=$1", { owner })
            end
        end)

        test.it("retires settled event mappings by age in resumable bounded batches without deleting destinations", function()
            local owner, destination = uuid.v7(), uuid.v7()
            exec("INSERT INTO kickside_thread (id) VALUES ($1)", { destination })
            exec([[INSERT INTO kickside_automation_drive (automation_id,drive_key,source_kind,action_json)
                VALUES ($1,'main','event','{"source_ref":"events"}')]], { owner })
            for _, item in ipairs({ "first", "second", "recent" }) do
                exec([[INSERT INTO kickside_automation_receipt
                    (owner_id,source_port,item_key,map_slot,identity_key,dest_ref_json,updated_at)
                    VALUES ($1,'events',$2,'slot',$2,$3,$4)]],
                    { owner, item, '{"id":"' .. destination .. '"}',
                        item == "recent" and "2999-01-01T00:00:00Z" or "2020-01-01T00:00:00Z" })
            end
            for expected = 2, 1, -1 do
                local opened = db()
                local tx = assert(opened:begin())
                local removed, err = retention.prune_orphans_tx(tx, "2020-01-01T00:00:00Z", 1)
                test.is_nil(err, tostring(err))
                test.is_nil(select(2, tx:commit()))
                opened:release()
                test.eq(removed, 1)
                test.eq(count(owner), expected)
            end
            local opened = db()
            local tx = assert(opened:begin())
            local removed, err = retention.prune_orphans_tx(tx, "2020-01-01T00:00:00Z", 1)
            test.is_nil(err, tostring(err))
            test.is_nil(select(2, tx:commit()))
            test.eq(removed, 0)
            local destinations, read_err = opened:query("SELECT id FROM kickside_thread WHERE id=$1", { destination })
            opened:release()
            test.is_nil(read_err, tostring(read_err))
            test.eq(#destinations, 1)
            exec("DELETE FROM kickside_automation_receipt WHERE owner_id=$1", { owner })
            exec("DELETE FROM kickside_automation_drive WHERE automation_id=$1", { owner })
            exec("DELETE FROM kickside_thread WHERE id=$1", { destination })
        end)

        test.it("preserves event mappings with delivery, replay, or reconciliation obligations", function()
            for _, obligation in ipairs({ "retrying", "waiting", "uncertain", "parked", "dead", "resolved",
                    "command", "prepared", "admission", "round", "reconcile", "collection", "port", "pass", "proven_collection" }) do
                local owner = uuid.v7()
                exec([[INSERT INTO kickside_automation_drive (automation_id,drive_key,source_kind,action_json)
                    VALUES ($1,'main','event','{"source_ref":"events"}')]], { owner })
                exec([[INSERT INTO kickside_automation_receipt
                    (owner_id,source_port,item_key,map_slot,identity_key,dest_ref_json,updated_at)
                    VALUES ($1,'events','item','slot','identity','{"id":"remote"}','2000-01-01T00:00:00Z')]], { owner })
                if obligation ~= "port" then
                    exec("UPDATE kickside_automation_receipt SET source_kind=$1 WHERE owner_id=$2",
                        { obligation == "proven_collection" and "collection" or "event", owner })
                end
                if obligation == "command" then
                    exec([[INSERT INTO kickside_automation_command
                        (automation_id,generation,pending_request_id,pending_digest,pending_kind,pending_input_json,pending_drives_json,pending_step)
                        VALUES ($1,1,'request','digest','resync_event','{}','[]','pins')]], { owner })
                elseif obligation == "prepared" then
                    exec([[INSERT INTO kickside_automation_prepared (automation_id,idempotency_key,payload_hash,prepared_json,created_at)
                        VALUES ($1,'key','hash','{}','2000-01-01T00:00:00Z')]], { owner })
                elseif obligation == "admission" then
                    exec([[UPDATE kickside_automation_drive SET admission_json='{"delivery":{"prepared_key":"key"}}' WHERE automation_id=$1]], { owner })
                elseif obligation == "round" then
                    exec("UPDATE kickside_automation_drive SET round_token='round' WHERE automation_id=$1", { owner })
                elseif obligation == "reconcile" then
                    exec([[INSERT INTO kickside_automation_drive (automation_id,drive_key,source_kind,action_json)
                        VALUES ($1,'reconcile','reconcile','{"source_ref":"events"}')]], { owner })
                elseif obligation == "collection" then
                    exec("UPDATE kickside_automation_drive SET source_kind='collection' WHERE automation_id=$1", { owner })
                elseif obligation == "port" then
                    exec([[UPDATE kickside_automation_drive SET action_json='{"source_ref":"other"}' WHERE automation_id=$1]], { owner })
                elseif obligation == "pass" then
                    exec("UPDATE kickside_automation_receipt SET pass_id='pass' WHERE owner_id=$1", { owner })
                elseif obligation ~= "proven_collection" then
                    exec([[INSERT INTO kickside_trigger_item_ledger
                        (owner_id,source_port,item_key,dedup_key,identity_key,envelope_json,state,first_failed_at,last_failed_at,created_at,updated_at)
                        VALUES ($1,'events','item','item','delivery','{}',$2,'2000-01-01T00:00:00Z','2000-01-01T00:00:00Z',
                            '2000-01-01T00:00:00Z','2000-01-01T00:00:00Z')]], { owner, obligation })
                end
                local opened = db()
                local tx = assert(opened:begin())
                local removed, err = retention.prune_orphans_tx(tx, "2020-01-01T00:00:00Z", 1000)
                test.is_nil(err, tostring(err))
                test.is_nil(select(2, tx:commit()))
                opened:release()
                test.eq(count(owner), 1, obligation)
                for _, table_name in ipairs({ "kickside_automation_receipt", "kickside_trigger_item_ledger" }) do
                    exec("DELETE FROM " .. table_name .. " WHERE owner_id=$1", { owner })
                end
                for _, table_name in ipairs({ "kickside_automation_drive", "kickside_automation_command", "kickside_automation_prepared" }) do
                    exec("DELETE FROM " .. table_name .. " WHERE automation_id=$1", { owner })
                end
            end
        end)

        test.it("drains completed occurrences and orphaned collection mappings while preserving live mappings", function()
            local timer, manual, orphan, collection = uuid.v7(), uuid.v7(), uuid.v7(), uuid.v7()
            for _, drive in ipairs({ { timer, "timer" }, { manual, "manual" }, { collection, "collection" } }) do
                exec([[INSERT INTO kickside_automation_drive (automation_id,drive_key,source_kind,occurrence_key)
                    VALUES ($1,'main',$2,'main:2')]], drive)
            end
            for _, receipt in ipairs({
                { timer, "timer:main", "main:1", "timer" },
                { manual, "timer:main", "main:1", "manual" },
                { orphan, "source", "orphan-a", "collection" },
                { orphan, "source", "orphan-b", "collection" },
                { timer, "timer:main", "main:2", "timer" },
                { manual, "timer:main", "main:2", "manual" },
                { collection, "source", "live", "collection" },
            }) do
                exec([[INSERT INTO kickside_automation_receipt
                    (owner_id,source_port,item_key,map_slot,identity_key,source_kind,dest_ref_json,updated_at)
                    VALUES ($1,$2,$3,'slot',$3,$4,'{"id":"remote"}','2000-01-01T00:00:00Z')]], receipt)
            end
            local opened = db()
            local tx = assert(opened:begin())
            for _, expected in ipairs({ 2, 2, 0 }) do
                local removed, err = retention.prune_orphans_tx(tx, "2020-01-01T00:00:00Z", 2)
                test.is_nil(err, tostring(err))
                test.eq(removed, expected)
            end
            test.is_nil(select(2, tx:commit()))
            opened:release()
            test.eq(count(orphan), 0)
            for _, owner in ipairs({ timer, manual, collection }) do
                local opened = db()
                local rows, err = opened:query("SELECT item_key FROM kickside_automation_receipt WHERE owner_id=$1", { owner })
                opened:release()
                test.is_nil(err, tostring(err))
                test.eq(#rows, 1)
                test.eq(rows[1].item_key, owner == collection and "live" or "main:2")
                exec("DELETE FROM kickside_automation_receipt WHERE owner_id=$1", { owner })
                exec("DELETE FROM kickside_automation_drive WHERE automation_id=$1", { owner })
            end
        end)

        test.it("visits no receipt of a live collection when nothing can be retired", function()
            local owners: { string } = {}
            for index = 1, 40 do
                owners[index] = uuid.v7()
                exec([[INSERT INTO kickside_automation_drive (automation_id,drive_key,source_kind,action_json)
                    VALUES ($1,'main','collection','{"source_ref":"records"}')]], { owners[index] })
                exec([[INSERT INTO kickside_automation_receipt
                    (owner_id,source_port,item_key,map_slot,identity_key,source_kind,dest_ref_json,updated_at)
                    WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM n WHERE x<1000)
                    SELECT $1,'records',CAST(x AS TEXT),'slot',CAST(x AS TEXT),'collection','{"id":"remote"}',
                        '2000-01-01T00:00:00Z' FROM n]], { owners[index] })
            end
            local opened = db()
            if tostring(opened:type()) == sql.type.POSTGRES then
                test.is_nil(select(2, opened:execute("VACUUM ANALYZE kickside_automation_receipt")))
            end
            local recorder, statements = recording(opened)
            local oldest, oldest_err = retention.oldest_eligible(recorder)
            local removed, prune_err = retention.prune_orphans_tx(recorder, "2020-01-01T00:00:00Z", 1000)
            test.is_nil(oldest_err, tostring(oldest_err))
            test.is_nil(prune_err, tostring(prune_err))
            test.is_true(oldest == nil or oldest > "2020-01-01T00:00:00Z", tostring(oldest))
            test.eq(removed, 0)
            local reads, plans = 0, {}
            for index, entry in ipairs(statements) do
                local count, plan = visited(opened, entry[1], entry[2])
                reads = reads + count
                plans[index] = plan
            end
            local limit = tostring(opened:type()) == sql.type.SQLITE and 0 or 1000
            opened:release()
            for _, owner in ipairs(owners) do
                exec("DELETE FROM kickside_automation_receipt WHERE owner_id=$1", { owner })
                exec("DELETE FROM kickside_automation_drive WHERE automation_id=$1", { owner })
            end
            test.is_true(reads <= limit, "a pass at rest reads " .. tostring(reads) .. "\n" .. table.concat(plans, "\n"))
        end)

        test.it("reads the next receipt deadline without visiting the receipts behind it", function()
            local owner = uuid.v7()
            exec([[INSERT INTO kickside_automation_drive (automation_id,drive_key,source_kind,action_json)
                VALUES ($1,'main','event','{"source_ref":"events"}')]], { owner })
            exec([[INSERT INTO kickside_automation_receipt
                (owner_id,source_port,item_key,map_slot,identity_key,source_kind,dest_ref_json,updated_at)
                WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM n WHERE x<10000)
                SELECT $1,'events',CAST(x AS TEXT),'slot',CAST(x AS TEXT),'event','{"id":"remote"}',
                    CASE WHEN x=1 THEN '2000-01-01T00:00:00Z' ELSE '2000-01-02T00:00:00Z' END FROM n]], { owner })
            local opened = db()
            if tostring(opened:type()) == sql.type.POSTGRES then
                test.is_nil(select(2, opened:execute("VACUUM ANALYZE kickside_automation_receipt")))
            end
            local recorder, statements = recording(opened)
            local oldest, oldest_err = retention.oldest_eligible(recorder)
            test.is_nil(oldest_err, tostring(oldest_err))
            test.eq(oldest, "2000-01-01T00:00:00Z")
            local reads, plans = 0, {}
            for index, entry in ipairs(statements) do
                local count, plan = visited(opened, entry[1], entry[2])
                reads = reads + count
                plans[index] = plan
            end
            local limit = tostring(opened:type()) == sql.type.SQLITE and 0 or 200
            opened:release()
            exec("DELETE FROM kickside_automation_receipt WHERE owner_id=$1", { owner })
            exec("DELETE FROM kickside_automation_drive WHERE automation_id=$1", { owner })
            test.is_true(reads <= limit, "the deadline reads " .. tostring(reads) .. "\n" .. table.concat(plans, "\n"))
        end)

        test.it("drains a backlog of 10,000 with a full page in every pass", function()
            for _, live in ipairs({ true, false }) do
                local owner = uuid.v7()
                if live then
                    exec([[INSERT INTO kickside_automation_drive (automation_id,drive_key,source_kind,action_json)
                        VALUES ($1,'main','event','{"source_ref":"events"}')]], { owner })
                end
                exec([[INSERT INTO kickside_automation_receipt
                    (owner_id,source_port,item_key,map_slot,identity_key,source_kind,dest_ref_json,updated_at)
                    WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM n WHERE x<10000)
                    SELECT $1,'events',CAST(x AS TEXT),'slot',CAST(x AS TEXT),'event','{"id":"remote"}',
                        '2000-01-01T00:00:00Z' FROM n]], { owner })
                local opened = db()
                for page = 1, 10 do
                    local oldest, oldest_err = retention.oldest_eligible(opened)
                    test.is_nil(oldest_err, tostring(oldest_err))
                    test.eq(oldest, "2000-01-01T00:00:00Z", "the backlog stays due before page " .. tostring(page))
                    local tx = assert(opened:begin())
                    local removed, err = retention.prune_orphans_tx(tx, "2020-01-01T00:00:00Z", 1000)
                    test.is_nil(err, tostring(err))
                    test.is_nil(select(2, tx:commit()))
                    test.eq(removed, 1000)
                end
                opened:release()
                test.eq(count(owner), 0)
                exec("DELETE FROM kickside_automation_drive WHERE automation_id=$1", { owner })
            end
        end)

        test.it("retains a mapped orphan until destination deletion is proven", function()
            local owner = uuid.v7()
            exec([[INSERT INTO kickside_automation_receipt
                (owner_id,source_port,item_key,map_slot,identity_key,dest_ref_json,updated_at)
                VALUES ($1,'source','ambiguous','default','ambiguous','{"id":"remote"}','2000-01-01T00:00:00Z')]], { owner })
            local opened = db()
            local tx = assert(opened:begin())
            local removed, err = retention.prune_orphans_tx(tx, "2020-01-01T00:00:00Z", 10)
            test.is_nil(err, tostring(err))
            test.eq(removed, 0)
            test.is_nil(select(2, tx:commit()))
            opened:release()
            test.eq(count(owner), 1)
            exec("DELETE FROM kickside_automation_receipt WHERE owner_id=$1", { owner })
        end)
    end)
end)
