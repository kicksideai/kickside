-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local channel = require("channel")
local process = require("process")
local registry = require("registry")
local sql = require("sql")
local test = require("test")
local time = require("time")

local INSTANCE_CHECK = "kickside.users:instance_check.service"

local function shallow_copy(src: { [string]: any }?): { [string]: any }
    local dst: { [string]: any } = {}
    if src then
        for k, v in pairs(src) do
            dst[k] = v
        end
    end
    return dst
end

local function append_dep(list: { any }?, dep: string): { any }
    local out: { any } = {}
    if type(list) == "table" then
        for _, v in ipairs(list) do
            out[#out + 1] = v
        end
    end
    out[#out + 1] = dep
    return out
end

local function define_tests()
    test.describe("live hot-update of core host, storage, and gateway entries", function()
        test.it("updates process.host meta.depends_on cleanly while lifecycle.depends_on changes are rejected", function()
            local entry, get_err = registry.get("app:hot_update_host")
            test.is_nil(get_err)
            test.not_nil(entry)

            -- 0.2.111 -> 0.2.113 shape: gate boot via meta.depends_on while leaving lifecycle unchanged.
            local updated_meta = shallow_copy(entry.meta)
            updated_meta.depends_on = append_dep(updated_meta.depends_on, INSTANCE_CHECK)
            local changes = registry.snapshot():changes()
            changes:update({
                id = entry.id,
                kind = entry.kind,
                meta = updated_meta,
                data = entry.data,
            })
            local _, apply_err = changes:apply()
            test.is_nil(apply_err, "process.host meta.depends_on update must apply live without error")

            -- Confirm the live process.host still spawns and runs actors cleanly after update.
            local topic = "hot.update.probe"
            local inbox = process.listen(topic)
            local pid, spawn_err = process.spawn("app:hot_update_probe", "app:hot_update_host", tostring(process.pid()), topic)
            test.is_nil(spawn_err)
            test.not_nil(pid)
            local res = channel.select({ inbox:case_receive(), time.after("5s"):case_receive() })
            test.eq(res.channel, inbox, "hot-updated process.host did not execute spawned process")
            test.eq(res.value, "ok")

            -- Negative control: the broken 0.2.112 shape (mutating lifecycle.depends_on) is rejected by runtime.
            local current = assert(registry.get("app:hot_update_host"))
            local bad_data = shallow_copy(current.data)
            local bad_lifecycle = shallow_copy(bad_data.lifecycle)
            bad_lifecycle.depends_on = { INSTANCE_CHECK }
            bad_data.lifecycle = bad_lifecycle
            local bad_changes = registry.snapshot():changes()
            bad_changes:update({
                id = current.id,
                kind = current.kind,
                meta = current.meta,
                data = bad_data,
            })
            local _, bad_err = bad_changes:apply()
            test.not_nil(bad_err, "mutating process.host lifecycle.depends_on must fail on live update")
            test.is_true(
                tostring(bad_err):find("unsupported runtime changes", 1, true) ~= nil,
                "expected unsupported runtime changes error, got: " .. tostring(bad_err)
            )
        end)

        test.it("updates app:db and http.service meta.depends_on cleanly without disrupting database access", function()
            local db_entry, db_get_err = registry.get("app:db")
            test.is_nil(db_get_err)
            test.not_nil(db_entry)
            local orig_db_meta = shallow_copy(db_entry.meta)

            local next_db_meta = shallow_copy(db_entry.meta)
            next_db_meta.depends_on = append_dep(next_db_meta.depends_on, INSTANCE_CHECK)
            local db_changes = registry.snapshot():changes()
            db_changes:update({
                id = db_entry.id,
                kind = db_entry.kind,
                meta = next_db_meta,
                data = db_entry.data,
            })
            local _, db_apply_err = db_changes:apply()
            test.is_nil(db_apply_err, "app:db meta.depends_on update must apply live without error")

            local db, open_err = sql.get("app:db")
            test.is_nil(open_err)
            test.not_nil(db)
            local rows, query_err = db:query("SELECT 1 AS ok")
            db:release()
            test.is_nil(query_err)
            test.not_nil(rows)
            test.eq(rows[1].ok, 1)

            -- Restore app:db metadata so sibling test suites see the original entry.
            local restore_changes = registry.snapshot():changes()
            restore_changes:update({
                id = db_entry.id,
                kind = db_entry.kind,
                meta = orig_db_meta,
                data = db_entry.data,
            })
            local _, restore_err = restore_changes:apply()
            test.is_nil(restore_err)

            local gw_entry, gw_get_err = registry.get("app:hot_update_gateway")
            test.is_nil(gw_get_err)
            test.not_nil(gw_entry)
            local next_gw_meta = shallow_copy(gw_entry.meta)
            next_gw_meta.depends_on = append_dep(next_gw_meta.depends_on, INSTANCE_CHECK)
            local gw_changes = registry.snapshot():changes()
            gw_changes:update({
                id = gw_entry.id,
                kind = gw_entry.kind,
                meta = next_gw_meta,
                data = gw_entry.data,
            })
            local _, gw_apply_err = gw_changes:apply()
            test.is_nil(gw_apply_err, "http.service meta.depends_on update must apply live without error")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
