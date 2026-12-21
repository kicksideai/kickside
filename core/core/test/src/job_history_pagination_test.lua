local test = require("test")
local uuid = require("uuid")
local sql = require("sql")
local security = require("security")
local contract = require("contract")
local funcs = require("funcs")
local time = require("time")
local history = require("history")
local jobs = require("jobs")
local lifecycle = require("lifecycle")
local claim = require("claim")
local clock = require("clock")
local teardown = require("teardown")

local function row(id, owner, timestamp, collection)
    local out = { id = id, thread_id = owner }
    out[collection == "runs" and "started_at" or "created_at"] = timestamp
    return out
end

return { run = test.run_cases(function()
    test.describe("Authorized job history pages", function()
        for _, collection in ipairs({ "jobs", "runs" }) do
            local name = collection
            test.it("merges " .. name .. " across every scope page and timestamp shape", function()
                local owner, other = uuid.v7(), uuid.v7()
                local first, second, third = uuid.v7(), uuid.v7(), uuid.v7()
                local calls = {}
                local fixture_jobs = {}
                fixture_jobs[name == "jobs" and "list_jobs" or "list_job_runs"] = function(ids, _, limit, after)
                    calls[#calls + 1] = { ids = ids, limit = limit, after = after }
                    if ids[1] == owner then
                        return { row(third, owner, "2026-01-01 00:00:00", name) }, nil, false
                    end
                    return { row(second, other, "2026-01-01T00:00:00.500000Z", name),
                        row(first, other, "2026-01-01T01:00:00.500001+01:00", name) }, nil, false
                end
                local instance = history.new({ jobs = fixture_jobs,
                    threads_contract = { readable_threads = function(args)
                        if args.offset == 0 then
                            return { thread_ids = { owner }, has_more = true, next_offset = 100 }, nil
                        end
                        test.eq(args.offset, 100)
                        return { thread_ids = { other }, has_more = false, next_offset = 101 }, nil
                    end },
                })
                local result, err = instance.list(name, {}, 2, nil)
                test.is_nil(err)
                test.eq(result.rows[1].id, first)
                test.eq(result.rows[2].id, second)
                test.eq(result.has_more, true)
                test.not_nil(result.cursor)
                test.eq(#calls, 2)
                test.eq(calls[1].limit, 3)
            end)
            test.it("returns a complete empty " .. name .. " page after unmapped scope pages", function()
                local calls = 0
                local instance = history.new({ jobs = {}, threads_contract = { readable_threads = function(args)
                    calls = calls + 1
                    return { thread_ids = {}, has_more = args.offset == 0, next_offset = args.offset + 100 }, nil
                end } })
                local result, err = instance.list(name, {}, 2, nil)
                test.is_nil(err)
                test.eq(#result.rows, 0)
                test.eq(result.has_more, false)
                test.is_nil(result.cursor)
                test.eq(calls, 2)
            end)
            test.it("reauthorizes " .. name .. " anchor owners before any Jobs query", function()
                local id, owner = uuid.v7(), uuid.v7()
                local cursor = "v1:" .. name .. ":" .. id .. ":" .. owner
                local instance = history.new({ jobs = {}, thread_resource = { find = function(args)
                    test.eq(args.thread_id, owner)
                    return nil, nil
                end }, threads_contract = { readable_threads = function() error("scope read after refused anchor") end } })
                local result, err = instance.list(name, {}, 2, cursor)
                test.is_nil(result)
                test.is_true(errors.is(err, errors.INVALID))
            end)
            test.it("deduplicates authorized " .. name .. " anchor-owner rows across scopes", function()
                local id, owner, other = uuid.v7(), uuid.v7(), uuid.v7()
                local repeated, newer = uuid.v7(), uuid.v7()
                local read = function(ids, _, _, after)
                    test.eq(after.id, id)
                    test.eq(after.owner_id, owner)
                    test.eq(ids[#ids], owner)
                    local rows = { row(repeated, owner, "2026-01-01 00:00:00", name) }
                    if ids[1] == other then rows[#rows + 1] = row(newer, other, "2026-01-01 00:00:01", name) end
                    return rows, nil, false
                end
                local instance = history.new({ jobs = { list_jobs = read, list_job_runs = read },
                    thread_resource = { find = function() return { id = owner }, nil end },
                    threads_contract = { readable_threads = function(args)
                        return { thread_ids = args.offset == 0 and { owner } or { other },
                            has_more = args.offset == 0, next_offset = args.offset + 100 }, nil
                    end },
                })
                local result, err = instance.list(name, {}, 3, "v1:" .. name .. ":" .. id .. ":" .. owner)
                test.is_nil(err)
                test.eq(#result.rows, 2)
                test.eq(result.rows[1].id, newer)
                test.eq(result.rows[2].id, repeated)
                test.eq(result.has_more, false)
                test.is_nil(result.cursor)
            end)
            test.it("uses ids to break equal " .. name .. " timestamps", function()
                local owner, a, b = uuid.v7(), uuid.v7(), uuid.v7()
                local ids = { a, b }
                table.sort(ids, function(x, y) return x > y end)
                local read = function()
                    return { row(ids[2], owner, "2026-01-01 00:00:00", name),
                        row(ids[1], owner, "2026-01-01T00:00:00Z", name) }, nil, false
                end
                local instance = history.new({ jobs = { list_jobs = read, list_job_runs = read },
                    threads_contract = { readable_threads = function()
                        return { thread_ids = { owner }, has_more = false, next_offset = 1 }, nil
                    end },
                })
                local result, err = instance.list(name, {}, 1)
                test.is_nil(err)
                test.eq(result.rows[1].id, ids[1])
                test.eq(result.cursor, "v1:" .. name .. ":" .. ids[1] .. ":" .. owner)
            end)
        end
        for _, case in ipairs({
            { name = "invalid", cursor = "invalid" },
            { name = "v2:jobs:id:owner", cursor = "v2:jobs:id:owner" },
            { name = "runs collection", cursor = "v1:runs:" .. uuid.v7() .. ":" .. uuid.v7() },
            { name = "invalid job id", cursor = "v1:jobs:invalid:" .. uuid.v7() },
            { name = "invalid owner id", cursor = "v1:jobs:" .. uuid.v7() .. ":invalid" },
        }) do
            test.it("rejects malformed or cross-collection cursor " .. case.name, function()
                local instance = history.new({ jobs = {}, threads_contract = {} })
                local result, err = instance.list("jobs", {}, 2, case.cursor)
                test.is_nil(result)
                test.is_true(errors.is(err, errors.INVALID))
            end)
        end
        for _, stage in ipairs({ "scope", "anchor", "rows" }) do
            local boundary = stage
            test.it("preserves typed " .. boundary .. " failures", function()
                local failure = errors.new({ kind = errors.UNAVAILABLE, message = "history unavailable" })
                local owner = uuid.v7()
                local instance = history.new({
                    thread_resource = { find = function() return nil, failure end },
                    threads_contract = { readable_threads = function()
                        if boundary == "scope" then return nil, failure end
                        return { thread_ids = { owner }, has_more = false, next_offset = 1 }, nil
                    end }, jobs = { list_jobs = function() return nil, failure end },
                })
                local cursor = boundary == "anchor" and ("v1:jobs:" .. uuid.v7() .. ":" .. owner) or nil
                local result, err = instance.list("jobs", {}, 2, cursor)
                test.is_nil(result)
                test.eq(err, failure)
            end)
        end
        test.it("reads rows beyond the former five-thousand-thread cutoff", function()
            local owner, id = uuid.v7(), uuid.v7()
            local calls = 0
            local instance = history.new({ jobs = { list_jobs = function()
                return { row(id, owner, "2026-01-01 00:00:00", "jobs") }, nil, false
            end }, threads_contract = { readable_threads = function(args)
                calls = calls + 1
                return { thread_ids = args.offset == 5000 and { owner } or {},
                    has_more = args.offset < 5000, next_offset = args.offset + 100 }, nil
            end } })
            local result, err = instance.list("jobs", {}, 2)
            test.is_nil(err)
            test.eq(result.rows[1].id, id)
            test.eq(calls, 51)
            test.eq(result.has_more, false)
        end)
        test.it("refuses a scope page that does not advance", function()
            local instance = history.new({ jobs = {}, threads_contract = { readable_threads = function()
                return { thread_ids = {}, has_more = true, next_offset = 0 }, nil
            end } })
            local result, err = instance.list("jobs", {}, 2)
            test.is_nil(result)
            test.is_true(errors.is(err, errors.INTERNAL))
        end)
        test.it("refuses malformed stored timestamps", function()
            local owner = uuid.v7()
            local instance = history.new({ jobs = { list_jobs = function()
                return { row(uuid.v7(), owner, "invalid", "jobs") }, nil, false
            end }, threads_contract = { readable_threads = function()
                return { thread_ids = { owner }, has_more = false, next_offset = 1 }, nil
            end } })
            local result, err = instance.list("jobs", {}, 2)
            test.is_nil(result)
            test.is_true(errors.is(err, errors.INTERNAL))
        end)

        test.it("paginates jobs and runs across 106 owned threads, rejects bad cursors, and empties on delete", function()
            local suffix = uuid.v4():sub(1, 8)
            local owner_actor = "history-owner-" .. suffix
            local stranger_actor = "history-stranger-" .. suffix
            local pol = assert(security.policy("app:test_scope_policy"))
            local test_scope = assert(security.new_scope({ pol }))

            local function history_as(subject_id: string): any
                local actor = security.new_actor(subject_id, { security_groups = {} })
                local threads_def = assert(contract.get("kickside.core:threads"))
                local threads = assert(threads_def:with_actor(actor):with_scope(test_scope):open())
                return history.new({
                    jobs = jobs,
                    thread_resource = { find = function(args) return threads:find(args) end },
                    threads_contract = {
                        readable_threads = function(args)
                            return funcs.new():with_actor(actor):with_scope(test_scope)
                                :call("kickside.core.threads:component_scope.readable_threads", args)
                        end,
                    },
                })
            end

            local db = assert(sql.get("app:db"))
            local dbtype = tostring(db:type())
            local tx = assert(db:begin())
            local owned_ids: string[] = {}
            local foreign_id = uuid.v7()
            local all_entries: { { id: string, principal: string } } = {}
            for _ = 1, 106 do
                local id = uuid.v7()
                owned_ids[#owned_ids + 1] = id
                all_entries[#all_entries + 1] = { id = id, principal = owner_actor }
            end
            all_entries[#all_entries + 1] = { id = foreign_id, principal = stranger_actor }
            for _, entry in ipairs(all_entries) do
                local id = entry.id
                local path = dbtype == sql.type.POSTGRES and id:gsub("%-", "") or "/" .. id .. "/"
                assert(tx:execute([[INSERT INTO kickside_components
                    (component_id,impl_id,private_context,position,path)
                    VALUES ($1,'kickside.core:thread','{}','n',$2)]], { id, path }))
                assert(tx:execute([[INSERT INTO kickside_component_ancestor
                    (component_id,ancestor_id,depth) VALUES ($1,$2,0)]], { id, id }))
                assert(tx:execute([[INSERT INTO kickside_component_meta
                    (meta_id,component_id,key,value) VALUES ($1,$2,'owner',$3)]], { uuid.v7(), id, entry.principal }))
                assert(tx:execute([[INSERT INTO kickside_component_meta
                    (meta_id,component_id,key,value) VALUES ($1,$2,'type','thread')]], { uuid.v7(), id }))
                assert(tx:execute([[INSERT INTO kickside_component_meta
                    (meta_id,component_id,key,value) VALUES ($1,$2,'thread_class','history-pagination')]], { uuid.v7(), id }))
                assert(tx:execute([[INSERT INTO kickside_component_access
                    (access_id,subject_type,subject_id,component_id,source_component_id,access_mask,inherited)
                    VALUES ($1,'user',$2,$3,$4,15,0)]], { uuid.v7(), entry.principal, id, id }))
                assert(tx:execute([[INSERT INTO kickside_thread
                    (id,thread_class,component_id) VALUES ($1,'history-pagination',$2)]], { id, id }))
            end
            assert(tx:commit())
            db:release()

            local function drop_components(ids: string[])
                local handle = assert(sql.get("app:db"))
                for _, id in ipairs(ids) do
                    handle:execute("DELETE FROM kickside_job_thread_cleanup_receipt WHERE thread_id=$1", { id })
                    handle:execute("DELETE FROM kickside_job_thread_cleanup WHERE thread_id=$1", { id })
                    handle:execute("DELETE FROM kickside_job_run WHERE thread_id=$1", { id })
                    handle:execute("DELETE FROM kickside_job WHERE thread_id=$1", { id })
                    handle:execute("DELETE FROM kickside_thread WHERE id=$1", { id })
                    handle:execute("DELETE FROM kickside_component_access WHERE component_id=$1", { id })
                    handle:execute("DELETE FROM kickside_component_meta WHERE component_id=$1", { id })
                    handle:execute("DELETE FROM kickside_component_ancestor WHERE component_id=$1", { id })
                    handle:execute("DELETE FROM kickside_components WHERE component_id=$1", { id })
                end
                handle:release()
            end

            local open_db: sql.DB? = nil
            local ok, body_err = pcall(function()
                local seeded_threads = { owned_ids[1], owned_ids[106], foreign_id }
                local expected: { { id: string, run_id: string, rank: integer } } = {}
                local instant = time.now():utc()
                local tied = clock.format(instant, dbtype)
                local newer = clock.format(instant:add(time.MILLISECOND), dbtype)
                for _, thread_id in ipairs(seeded_threads) do
                    for index = 1, 3 do
                        local enqueued = assert(jobs.enqueue({
                            namespace = "history-int-" .. suffix,
                            scope = thread_id,
                            key = tostring(index),
                            owner_locator = { kind = "thread", id = thread_id },
                            job_type = "app:history_parked",
                            immutable_payload = {},
                            parked = true,
                        }))
                        open_db = assert(sql.get("app:db"))
                        local handle = open_db :: sql.DB
                        local lease_tx = assert(handle:begin())
                        local token = uuid.v4()
                        local now_str = time.now():utc():format_rfc3339()
                        local leased = assert(claim.lease_row(lease_tx, dbtype, enqueued.id, token,
                            time.now():utc():add("45s"):format_rfc3339(), now_str))
                        assert(lease_tx:commit())
                        local job_row = {
                            id = enqueued.id,
                            thread_id = thread_id,
                            job_type = "app:history_parked",
                            owner_kind = "thread",
                            owner_id = thread_id,
                            lease_token = token,
                            execution_seq = leased.execution_seq,
                            attempts = leased.attempts,
                        }
                        local run = assert(lifecycle.start_job_run(handle, dbtype, job_row, "history-test", 1))
                        test.is_nil(lifecycle.finalize_job_run(handle, dbtype, run, "success", {}, {}, nil))
                        test.is_nil(lifecycle.complete_job(handle, job_row, dbtype, { terminal = true }))
                        local rank = (thread_id == owned_ids[1] and index == 1) and 1 or 0
                        local stamp = rank == 1 and newer or tied
                        assert(handle:execute("UPDATE kickside_job SET created_at=$1 WHERE id=$2", { stamp, enqueued.id }))
                        assert(handle:execute("UPDATE kickside_job_run SET started_at=$1 WHERE id=$2", { stamp, run.id }))
                        handle:release()
                        open_db = nil
                        if thread_id ~= foreign_id then
                            expected[#expected + 1] = { id = enqueued.id, run_id = run.id, rank = rank }
                        end
                    end
                end

                local owner_history = history_as(owner_actor)
                local stranger_history = history_as(stranger_actor)
                local saved: { [string]: string } = {}
                for _, spec in ipairs({
                    { collection = "jobs", id_key = "id" },
                    { collection = "runs", id_key = "run_id" },
                }) do
                    local cursor: string? = nil
                    local seen: string[] = {}
                    local seen_set: { [string]: boolean } = {}
                    local seen_cursors: { [string]: boolean } = {}
                    local first_cursor: string? = nil
                    while true do
                        local page, page_err = owner_history.list(spec.collection, {}, 2, cursor)
                        test.is_nil(page_err, tostring(page_err))
                        test.eq(page.count, #page.rows)
                        test.is_true(#page.rows <= 2)
                        test.eq(type(page.has_more), "boolean")
                        for _, item in ipairs(page.rows) do
                            test.is_nil(seen_set[item.id])
                            test.is_true(item.thread_id ~= foreign_id)
                            seen_set[item.id] = true
                            seen[#seen + 1] = item.id
                        end
                        if not page.has_more then
                            test.is_nil(page.cursor)
                            break
                        end
                        test.eq(type(page.cursor), "string")
                        test.is_nil(seen_cursors[page.cursor])
                        seen_cursors[page.cursor] = true
                        first_cursor = first_cursor or page.cursor
                        cursor = page.cursor
                    end
                    local want: { { id: string, run_id: string, rank: integer } } = {}
                    for _, item in ipairs(expected) do want[#want + 1] = item end
                    table.sort(want, function(a, b)
                        if a.rank == b.rank then return a[spec.id_key] > b[spec.id_key] end
                        return a.rank > b.rank
                    end)
                    test.eq(#seen, #want)
                    for i, item in ipairs(want) do test.eq(seen[i], item[spec.id_key]) end
                    local bad_res, bad_err = owner_history.list(spec.collection, {}, 2, "invalid")
                    test.is_nil(bad_res)
                    test.is_true(errors.is(bad_err, errors.INVALID))
                    local foreign_res, foreign_err = stranger_history.list(spec.collection, {}, 2, first_cursor)
                    test.is_nil(foreign_res)
                    test.is_true(errors.is(foreign_err, errors.INVALID))
                    saved[spec.collection] = first_cursor :: string
                end

                local cross_res, cross_err = owner_history.list("runs", {}, 2, saved.jobs)
                test.is_nil(cross_res)
                test.is_true(errors.is(cross_err, errors.INVALID))

                open_db = assert(sql.get("app:db"))
                local purge_db = open_db :: sql.DB
                for _, id in ipairs(owned_ids) do
                    local purged, purge_err = teardown.purge_thread(purge_db, id, nil)
                    test.is_nil(purge_err, tostring(purge_err))
                    test.is_true(purged.purged)
                end
                purge_db:release()
                open_db = nil

                for _, collection in ipairs({ "jobs", "runs" }) do
                    local spent_res, spent_err = owner_history.list(collection, {}, 2, saved[collection])
                    test.is_nil(spent_res)
                    test.is_true(errors.is(spent_err, errors.INVALID))
                    local empty_res, empty_err = owner_history.list(collection, {}, 2, nil)
                    test.is_nil(empty_err, tostring(empty_err))
                    test.eq(empty_res.count, 0)
                    test.eq(empty_res.has_more, false)
                    test.is_nil(empty_res.cursor)
                end
            end)
            if open_db then (open_db :: sql.DB):release() end
            drop_components(owned_ids)
            drop_components({ foreign_id })
            if not ok then error(body_err) end
        end)
    end)
end) }
