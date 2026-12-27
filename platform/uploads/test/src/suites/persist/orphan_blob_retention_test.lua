local sql = require("sql")
local uuid = require("uuid")
local fs = require("fs")
local funcs = require("funcs")
local time = require("time")
local test = require("test")
local cleanup = require("artifact_cleanup_repo")
local resources = require("uploads_resources")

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

local function count(id: string): integer
    local opened = db()
    local rows, err = opened:query("SELECT COUNT(*) AS n FROM kickside_upload_artifact_blobs WHERE blob_id=$1", { id })
    opened:release()
    test.is_nil(err, tostring(err))
    return tonumber(rows[1].n) :: integer
end

local function blob(age: string): (string, string)
    local id = uuid.v4()
    local path = "orphan-retention-" .. id .. ".txt"
    local storage = assert(fs.get("app:uploads"))
    local _, write_err = storage:writefile(path, "orphan bytes")
    test.is_nil(write_err, tostring(write_err))
    exec([[INSERT INTO kickside_upload_artifact_blobs
        (blob_id,checksum,mime_type,size,storage_id,storage_path,created_at,updated_at)
        VALUES ($1,$2,'text/plain',12,'app:uploads',$3,$4,$4)]], { id, id, path, age })
    return id, path
end

return test.run_cases(function()
    test.describe("upload orphan blob retention", function()
        test.it("drains old unreferenced blobs in bounded batches while preserving shared and recent bytes", function()
            test.not_nil(cleanup.prune_orphan_blobs)
            -- Future fixture dates isolate manual batches from the live retention sweeper.
            local old_a, path_a = blob("2998-01-01T00:00:00Z")
            local old_b, path_b = blob("2998-01-01T00:00:00Z")
            local live, live_path = blob("2998-01-01T00:00:00Z")
            local recent, recent_path = blob("2999-01-01T00:00:00Z")
            local upload = uuid.v4()
            exec([[INSERT INTO kickside_uploads
                (uuid,actor_id,size,mime_type,storage_state,storage_id,storage_path,type_id)
                VALUES ($1,'blob-retention',1,'text/plain','completed','app:uploads',$1,'text')]], { upload })
            exec([[INSERT INTO kickside_upload_artifacts
                (artifact_id,upload_id,blob_id,kind,mime_type)
                VALUES ($1,$2,$3,'derived','text/plain')]], { uuid.v4(), upload, live })

            local first, first_err, progress = cleanup.prune_orphan_blobs("2998-12-31T00:00:00Z", 1)
            test.is_nil(first_err, tostring(first_err))
            test.eq(first, 1)
            test.is_true(progress.needs_continue, "a full blob page continues independently")
            test.is_nil(progress.next_at, "orphan eligibility does not add a deadline scan")
            local second, second_err = cleanup.prune_orphan_blobs("2998-12-31T00:00:00Z", 1)
            test.is_nil(second_err, tostring(second_err))
            test.eq(second, 1)
            local storage = assert(fs.get("app:uploads"))
            test.eq(count(old_a) + count(old_b), 0)
            test.is_nil((storage:readfile(path_a)))
            test.is_nil((storage:readfile(path_b)))
            test.eq(count(live), 1)
            test.eq(storage:readfile(live_path), "orphan bytes")
            test.eq(count(recent), 1)
            test.eq(storage:readfile(recent_path), "orphan bytes")

            exec("DELETE FROM kickside_upload_artifacts WHERE upload_id=$1", { upload })
            exec("DELETE FROM kickside_uploads WHERE uuid=$1", { upload })
            exec("DELETE FROM kickside_upload_artifact_blobs WHERE blob_id=$1 OR blob_id=$2", { live, recent })
            storage:remove(live_path)
            storage:remove(recent_path)
        end)

        test.it("issues only the existing candidate scan before bounded blob transactions", function()
            local original = resources.get_db
            local scans = 0
            resources.get_db = function()
                local db, err = original()
                if not db then return nil,err end
                return {
                    query=function(_self,...)
                        scans = scans + 1
                        return db:query(...)
                    end,
                    type=function(_self) return db:type() end,
                    begin=function(_self,...) return db:begin(...) end,
                    release=function(_self) return db:release() end,
                },nil
            end
            local removed, err, progress = cleanup.prune_orphan_blobs("1900-01-01T00:00:00Z",1)
            resources.get_db = original
            test.is_nil(err,tostring(err))
            test.eq(removed,0,"an empty candidate page removes no blobs")
            test.eq(scans,1,"retained blobs add no cross-table deadline scan")
            test.is_false(progress.needs_continue)
        end)

        test.it("bounds a continuous orphan stream by its 30-day window", function()
            local base = assert(time.parse(time.RFC3339,"2099-01-01T00:00:00Z"))
            local ids = {}
            for day = 1,36 do
                for _ = 1,3 do
                    local id = blob(base:add(day*24*time.HOUR):format_rfc3339())
                    ids[#ids+1] = id
                end
                local pages = 0
                repeat
                    local _,err,progress = cleanup.prune_orphan_blobs(
                        base:add((day-30)*24*time.HOUR):format_rfc3339(),2)
                    test.is_nil(err,tostring(err))
                    pages = pages + 1
                    test.is_true(pages < 5)
                    if not progress.needs_continue then break end
                until false
                local retained = 0
                for _,id in ipairs(ids) do retained = retained + count(id) end
                test.eq(retained,math.min(day,30)*3)
            end
            local opened = db()
            local _,err = cleanup.collect_orphan_blobs(opened,ids)
            opened:release()
            test.is_nil(err,tostring(err))
        end)

        test.it("keeps removed bytes unreferenced after a later storage lookup fails", function()
            local id,path = blob("2099-01-01T00:00:00Z")
            local first = "atomic-a-" .. id
            local last = "atomic-z-" .. id
            exec("UPDATE kickside_upload_artifact_blobs SET blob_id=$1 WHERE blob_id=$2",{first,id})
            exec([[INSERT INTO kickside_upload_artifact_blobs
                (blob_id,checksum,mime_type,size,storage_id,storage_path,created_at,updated_at)
                VALUES ($1,$1,'text/plain',0,'app:missing_blob_storage','missing','2099-01-02T00:00:00Z','2099-01-02T00:00:00Z')]],{last})
            local removed,err = cleanup.prune_orphan_blobs("2100-01-01T00:00:00Z",2)
            local first_rows = count(first)
            exec("DELETE FROM kickside_upload_artifact_blobs WHERE blob_id=$1 OR blob_id=$2",{first,last})
            local storage = assert(fs.get("app:uploads"))
            local bytes = storage:readfile(path)
            if bytes then test.is_nil(select(2,storage:remove(path))) end
            test.is_nil(removed)
            test.not_nil(err)
            test.eq(first_rows,0,"removed bytes have no surviving deduplication row")
            test.is_nil(bytes, "the first blob bytes are removed before the second failure")
        end)

        test.it("runs orphan collection from the existing uploads retention callback", function()
            local id, path = blob("1900-01-01T00:00:00Z")
            local result, call_err = funcs.new():call("kickside.uploads:retention", {})
            test.is_nil(call_err, tostring(call_err))
            test.is_true(result.success, tostring(result.error))
            test.eq(count(id), 0)
            test.is_nil((assert(fs.get("app:uploads")):readfile(path)))
        end)

        test.it("reconciles unreferenced disk files past cutoff while preserving recent and catalog-referenced files", function()
            local storage = assert(fs.get("app:uploads"))
            local orphan_path = "reconcile-orphan-" .. uuid.v4() .. ".bin"
            local ref_id, ref_path = blob("2099-01-01T00:00:00Z")
            assert(storage:writefile(orphan_path, "crash-orphan-bytes"))
            -- Grace window check: past cutoff (1 hour ago) must NOT touch freshly written unreferenced file
            local past_cutoff = math.floor(time.now():unix()) - 3600
            local r0, err0 = cleanup.reconcile_orphan_storage(past_cutoff, 50)
            test.is_nil(err0, tostring(err0))
            test.eq(r0, 0, "recent unreferenced file inside grace window must be preserved")
            test.eq(storage:readfile(orphan_path), "crash-orphan-bytes")

            -- Cutoff past mtime: unreferenced orphan file is removed, catalog-referenced blob file is preserved
            local future_cutoff = math.floor(time.now():unix()) + 3600
            local r1, err1 = cleanup.reconcile_orphan_storage(future_cutoff, 50)
            test.is_nil(err1, tostring(err1))
            test.is_true((r1 :: integer) >= 1, "unreferenced orphan file past cutoff must be deleted")
            test.is_nil(storage:readfile(orphan_path), "orphan bytes removed from disk")
            test.not_nil(storage:readfile(ref_path), "catalog-referenced blob bytes preserved")

            -- Repeat reconciliation is idempotent
            local r2, err2 = cleanup.reconcile_orphan_storage(future_cutoff, 50)
            test.is_nil(err2, tostring(err2))
            test.eq(r2, 0, "repeat storage reconciliation is idempotent")

            -- Cleanup referenced test blob
            local opened = db()
            local _, clean_err = cleanup.collect_orphan_blobs(opened, { ref_id })
            opened:release()
            test.is_nil(clean_err, tostring(clean_err))
        end)

        test.it("flushes pending crash-interrupted relocation cleanup queues during retention", function()
            local storage = assert(fs.get("app:uploads"))
            local upload_id = uuid.v4()
            local live_path = "reloc-live-" .. upload_id .. ".bin"
            local stale_path = "reloc-stale-" .. upload_id .. ".bin"
            assert(storage:writefile(live_path, "live-bytes"))
            assert(storage:writefile(stale_path, "superseded-bytes"))
            local meta_json = '{"__relocation_cleanup":[{"storage_id":"app:uploads","storage_path":"' .. stale_path .. '"}]}'
            local now_ts = time.now():utc():format(time.RFC3339)
            exec([[INSERT INTO kickside_uploads
                (uuid, actor_id, storage_id, storage_path, mime_type, size, storage_state, metadata, created_at, updated_at)
                VALUES ($1,'user-reloc','app:uploads',$2,'application/octet-stream',10,'uploaded',$3,$4,$4)]],
                { upload_id, live_path, meta_json, now_ts })

            local result, call_err = funcs.new():call("kickside.uploads:retention", {})
            test.is_nil(call_err, tostring(call_err))
            test.is_true(result.success, tostring(result.error))
            test.is_true((tonumber(result.relocations_flushed) or 0) >= 1, "pending relocation cleanup flushed")
            test.is_nil(storage:readfile(stale_path), "superseded relocation bytes removed")
            test.eq(storage:readfile(live_path), "live-bytes", "live upload bytes preserved")

            -- Cleanup synthetic upload row + file
            exec("DELETE FROM kickside_uploads WHERE uuid=$1", { upload_id })
            storage:remove(live_path)
        end)

        test.it("paginates orphan storage reconciliation past max_scan without hot-looping and reaches tail orphans", function()
            local storage = assert(fs.get("app:uploads"))
            local prefix = "zzz-pag-" .. uuid.v4() .. "-"
            local ref_ids = {}
            local created_paths = {}
            for i = 1, 4 do
                local id = uuid.v4()
                local p = prefix .. string.format("%02d", i) .. "-live.bin"
                assert(storage:writefile(p, "live-" .. tostring(i)))
                exec([[INSERT INTO kickside_upload_artifact_blobs
                    (blob_id,checksum,mime_type,size,storage_id,storage_path,created_at,updated_at)
                    VALUES ($1,$1,'text/plain',6,'app:uploads',$2,'2099-01-01T00:00:00Z','2099-01-01T00:00:00Z')]], { id, p })
                ref_ids[#ref_ids + 1] = id
                created_paths[#created_paths + 1] = p
            end
            local tail_orphan = prefix .. "99-tail-orphan.bin"
            assert(storage:writefile(tail_orphan, "tail-orphan-bytes"))

            local future_cutoff = math.floor(time.now():unix()) + 3600
            local cursor = nil
            local total_removed = 0
            local passes = 0
            repeat
                passes = passes + 1
                local r, err, prog = cleanup.reconcile_orphan_storage(future_cutoff, 50, { cursor = cursor, max_scan = 2 })
                test.is_nil(err, tostring(err))
                test.is_false(prog.needs_continue, "hitting max_scan with < limit removals must not hot-loop")
                total_removed = total_removed + (r :: integer)
                cursor = prog.next_cursor
            until cursor == nil or passes >= 20

            test.is_true(passes >= 2, "must span multiple bounded passes when max_scan < total files")
            test.is_nil(cursor, "pagination must converge and wrap to nil")
            test.is_true(total_removed >= 1, "tail orphan past max_scan must eventually be removed")
            test.is_nil(storage:readfile(tail_orphan), "tail orphan file removed from disk")
            for _, p in ipairs(created_paths) do
                test.not_nil(storage:readfile(p), "live catalog-referenced file preserved: " .. p)
            end

            local opened = db()
            local _, clean_err = cleanup.collect_orphan_blobs(opened, ref_ids)
            opened:release()
            test.is_nil(clean_err, tostring(clean_err))
        end)

        test.it("continues flushing valid relocation cleanups past a poison-pill row without hot-looping", function()
            local storage = assert(fs.get("app:uploads"))
            local bad_id = "00000000-0000-4000-8000-" .. string.sub(uuid.v4(), 25)
            local good_id = "ffffffff-ffff-4fff-bfff-" .. string.sub(uuid.v4(), 25)
            local good_live = "reloc-good-live-" .. good_id .. ".bin"
            local good_stale = "reloc-good-stale-" .. good_id .. ".bin"
            assert(storage:writefile(good_live, "good-live"))
            assert(storage:writefile(good_stale, "good-stale"))
            local now_ts = time.now():utc():format(time.RFC3339)
            local bad_meta = '{"__relocation_cleanup":[{"storage_id":"app:missing_storage","storage_path":"missing.bin"}]}'
            local good_meta = '{"__relocation_cleanup":[{"storage_id":"app:uploads","storage_path":"' .. good_stale .. '"}]}'
            exec([[INSERT INTO kickside_uploads
                (uuid, actor_id, storage_id, storage_path, mime_type, size, storage_state, metadata, created_at, updated_at)
                VALUES ($1,'user-reloc','app:uploads','bad-live.bin','application/octet-stream',1,'uploaded',$2,$3,$3)]],
                { bad_id, bad_meta, now_ts })
            exec([[INSERT INTO kickside_uploads
                (uuid, actor_id, storage_id, storage_path, mime_type, size, storage_state, metadata, created_at, updated_at)
                VALUES ($1,'user-reloc','app:uploads',$2,'application/octet-stream',9,'uploaded',$3,$4,$4)]],
                { good_id, good_live, good_meta, now_ts })

            local result, call_err = funcs.new():call("kickside.uploads:retention", {})
            test.is_nil(call_err, tostring(call_err))
            test.is_true(result.success, tostring(result.error))
            test.is_true((tonumber(result.relocations_flushed) or 0) >= 1, "good row after poison pill must still flush")
            test.is_nil(storage:readfile(good_stale), "superseded bytes of good row removed")
            test.eq(storage:readfile(good_live), "good-live", "live bytes preserved")

            exec("DELETE FROM kickside_uploads WHERE uuid IN ($1,$2)", { bad_id, good_id })
            storage:remove(good_live)
        end)

        test.it("paginates hyphenated and dotted sibling directories/files in segment order without skipping", function()
            local storage = assert(fs.get("app:uploads"))
            local base = "seg-" .. uuid.v4()
            local dir_a = base
            local dir_a2 = base .. "-2"
            local live_in_a = dir_a .. "/1.bin"
            local orphan_in_a2 = dir_a2 .. "/orphan.bin"
            local orphan_dot = base .. ".orphan.bin"

            assert(storage:mkdir(dir_a))
            assert(storage:mkdir(dir_a2))
            assert(storage:writefile(live_in_a, "live-in-a"))
            assert(storage:writefile(orphan_in_a2, "orphan-in-a2"))
            assert(storage:writefile(orphan_dot, "orphan-dot"))
            local ref_id = uuid.v4()
            exec([[INSERT INTO kickside_upload_artifact_blobs
                (blob_id,checksum,mime_type,size,storage_id,storage_path,created_at,updated_at)
                VALUES ($1,$1,'text/plain',9,'app:uploads',$2,'2099-01-01T00:00:00Z','2099-01-01T00:00:00Z')]], { ref_id, live_in_a })

            local future_cutoff = math.floor(time.now():unix()) + 3600
            local cursor = nil
            local passes = 0
            repeat
                passes = passes + 1
                local _, err, prog = cleanup.reconcile_orphan_storage(future_cutoff, 50, { cursor = cursor, max_scan = 1 })
                test.is_nil(err, tostring(err))
                test.is_false(prog.needs_continue)
                cursor = prog.next_cursor
            until cursor == nil or passes >= 50

            test.is_nil(cursor, "segment-ordered walk must converge")
            test.not_nil(storage:readfile(live_in_a), "live file in dir_a preserved")
            test.is_nil(storage:readfile(orphan_in_a2), "orphan in hyphenated sibling dir_a2 must not be skipped")
            test.is_nil(storage:readfile(orphan_dot), "orphan dotted sibling file must not be skipped")

            local opened = db()
            local _, clean_err = cleanup.collect_orphan_blobs(opened, { ref_id })
            opened:release()
            test.is_nil(clean_err, tostring(clean_err))
            storage:remove(dir_a)
            storage:remove(dir_a2)
        end)
    end)
end)
