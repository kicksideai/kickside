-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- An automation command holds one database connection from its first statement
-- to its commit. Settings overrides reload from the database while their cache
-- is empty, so each command runs here right after the cache is emptied; SQLite
-- has a single connection to give.
local test = require("test")
local drive = require("drive")
local h = require("round_harness")
local deletion_worker = require("deletion_worker")

type Map = { [string]: any }

local TOOL = "kickside.automation.agent:recurring_tasks"
local MANAGE_TOOL = "kickside.automation.agent:automations_manage"
local PORT = "kickside.automation.recurring.fixture:action"

return { run = test.run_cases(function()
    test.describe("automation commands while the Settings cache is empty", function()
        test.it("creates, edits, pauses and deletes a recurring task", function()
            local env = h.setup("cold_settings")
            test.is_true(h.settings_cached(), "the installed fixture leaves the Settings snapshot cached")
            local function call(args: Map): (any, any) return env.caller:call(TOOL, args) end
            local created = h.completes_uncached("create", function(): (any, any)
                return call({ action = "create", title = "Cold settings", schedule = { type = "interval", expression = "1h" },
                    target = { kind = "action", port = PORT, input = { text = "tick" } } })
            end)
            local id = tostring(created.id)
            h.completes_uncached("update", function(): (any, any)
                return call({ action = "update", id = id, schedule = { type = "interval", expression = "2h" } })
            end)
            test.eq(h.read_drive(id, "main").action.schedule.expression, "2h")
            h.completes_uncached("pause", function(): (any, any) return call({ action = "pause", id = id }) end)
            test.is_false(h.read_drive(id, "main").enabled)
            h.completes_uncached("delete", function(): (any, any) return call({ action = "delete", id = id }) end)
            local finished = h.completes_uncached("deletion worker", function(): (any, any) return deletion_worker.run(id) end)
            test.is_true(finished.deleted)
            test.eq(#h.query("SELECT automation_id FROM kickside_automation_drive WHERE automation_id=$1", { id }), 0)
        end)

        test.it("discards an unconfirmed item, and repeats its answer while Settings is unreadable", function()
            local env = h.setup("cold_discard")
            h.new_drive({ automation_id = env.automation_id, drive_key = "cold", source_kind = "event",
                source_thread_id = env.thread_id, action = { source_ref = "fixture:cold", event_type = h.EVENT_TYPE } })
            env.append("uncertain")
            env.run(env.automation_id, "cold")
            local items = h.query("SELECT item_key FROM kickside_trigger_item_ledger WHERE owner_id=$1 AND source_port=$2 AND state='uncertain'",
                { env.automation_id, "fixture:cold" })
            test.eq(#items, 1)
            local function discard(request_id: string, key: string): (any, any)
                return env.caller:call(MANAGE_TOOL, { action = "control", id = env.automation_id, control = "discard",
                    drive_key = "cold", request_id = request_id, keys = { key } })
            end
            local item_key = tostring(items[1].item_key)
            local refused, refused_err = h.without_settings(function(): (any, any) return discard("refused-discard", item_key) end)
            test.is_nil(refused)
            test.not_nil(refused_err)
            test.eq(h.read_drive(env.automation_id, "cold").uncertain_count, 1)

            local earliest = drive.utc_after(5 * 86400000)
            local discarded = h.completes_uncached("discard", function(): (any, any)
                return h.with_retention("retention.ledger_resolved", "5d", function(): (any, any) return discard("cold-discard", item_key) end)
            end)
            local kept = h.query("SELECT expires_at FROM kickside_trigger_item_ledger WHERE owner_id=$1 AND source_port=$2 AND item_key=$3",
                { env.automation_id, "fixture:cold", item_key })
            local expires_at = tostring(kept[1].expires_at)
            test.is_true(expires_at >= earliest and expires_at <= drive.utc_after(5 * 86400000), expires_at)
            test.eq(discarded.outcome.discarded, 1)
            test.eq(h.read_drive(env.automation_id, "cold").uncertain_count, 0)

            local repeated, repeated_err = h.without_settings(function(): (any, any) return discard("cold-discard", item_key) end)
            test.is_nil(repeated_err, tostring(repeated_err))
            test.eq(repeated.generation, discarded.generation)
            test.eq(repeated.outcome.discarded, 1)
            local changed, changed_err = h.without_settings(function(): (any, any) return discard("cold-discard", "other-item") end)
            test.is_nil(changed)
            test.contains(tostring(changed_err), "different input")
        end)
    end)
end) }
