-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local test = require("test")
local sql = require("sql")
local fs = require("fs")
local uuid = require("uuid")
local hash = require("hash")
local uploads = require("uploads")
local query = require("query")
local records = require("records")
local types = require("types")

return {run = test.run_cases(function()
    test.describe("Component upload reaping", function()
        for _, address in ipairs({"path", "backend"}) do
            test.it("leaves a replacement unfenced after its " .. address .. " changes", function()
                local component, version, old_path = uuid.v4(), uuid.v4(), uuid.v4()
                local new_path = address == "path" and uuid.v4() or old_path
                local owner = types.component_owner_key(component)
                local storage_id = "app:uploads"
                local storage = assert(fs.get(storage_id))
                local new_storage_id = address == "backend" and "app:other_uploads" or storage_id
                local new_storage = assert(fs.get(new_storage_id))
                local metadata = {filename = "file.txt", _component_owner_impl = types.IMPL, _component_write_until_ms = 0}
                assert(records.create(version, owner, 5, "text/plain", storage_id, old_path,
                    "kickside.uploads:types.generic", metadata, types.ASSET_STAGING, hash.sha256("bytes")))
                assert(storage:writefile(old_path, "stale"))
                assert(new_storage:writefile(new_path, "bytes"))

                -- Return the real snapshot after another writer replaces its address.
                local get = query.get
                local replaced = false
                query.get = function(id)
                    local row, err = get(id)
                    if id == version and not replaced then
                        test.eq(row.storage_path, old_path)
                        local db = assert(sql.get("app:db"))
                        local result, update_err = db:execute(
                            "UPDATE kickside_uploads SET storage_path=$1, storage_id=$2 WHERE uuid=$3 AND storage_path=$4",
                            {new_path, new_storage_id, version, old_path})
                        db:release()
                        test.is_nil(update_err, tostring(update_err))
                        test.eq(tonumber(result.rows_affected), 1)
                        replaced = true
                    end
                    return row, err
                end
                local called, deleted, reap_err = pcall(uploads.reap_component_file, component, version, types.IMPL)
                query.get = get

                test.is_true(called, tostring(deleted))
                test.is_true(replaced)
                test.is_nil(deleted)
                test.is_true(errors.is(reap_err, errors.NOT_FOUND), tostring(reap_err))
                local db = assert(sql.get("app:db"))
                local rows = assert(db:query("SELECT storage_path, storage_id, delete_fence FROM kickside_uploads WHERE uuid=$1", {version}))
                db:release()
                test.eq(rows[1].storage_path, new_path)
                test.eq(rows[1].storage_id, new_storage_id)
                test.eq(rows[1].delete_fence, 0, "a stale reaper must leave the replacement unfenced")
                test.eq(assert(storage:readfile(old_path)), "stale")
                test.eq(assert(new_storage:readfile(new_path)), "bytes")
                assert(records.complete_component_upload(version, owner, new_path))
                test.eq(assert(query.get(version)).storage_state, "completed")
                assert(storage:remove(old_path))
                assert(uploads.reap_component_file(component, version, types.IMPL))
                local exists, exists_err = new_storage:exists(new_path)
                test.is_nil(exists_err, tostring(exists_err))
                test.is_false(exists)
            end)
        end
    end)
end)}
