-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- An automation command holds one database connection from its first statement
-- to its commit. Settings overrides reload from the database while their cache
-- is empty, so each command runs here right after the cache is emptied; SQLite
-- has a single connection to give.
local test = require("test")
local channel = require("channel")
local time = require("time")
local store = require("store")
local h = require("round_harness")
local deletion_worker = require("deletion_worker")

type Map = { [string]: any }

local TOOL = "kickside.automation.agent:recurring_tasks"
local PORT = "kickside.automation.recurring.fixture:action"

local SNAPSHOT = "snapshot-v2"

local function settings_cached(): boolean
    local cache = assert(store.get("kickside.settings:cache"))
    local held = cache:has(SNAPSHOT)
    cache:release()
    return held == true
end

local function empty_settings_cache(): ()
    if not settings_cached() then return end
    local cache = assert(store.get("kickside.settings:cache"))
    assert(cache:delete(SNAPSHOT))
    cache:release()
end

-- completes(what, work) -> work's result, which arrives without the suite's
-- time limit: a command waiting for its own connection never answers.
local function completes(what: string, work: () -> (any, any)): Map
    empty_settings_cache()
    local done = channel.new(1)
    coroutine.spawn(function()
        local result, err = work()
        done:send({ result = result, err = err })
    end)
    local limit = time.after("20s")
    local selected = channel.select({ done:case_receive(), limit:case_receive() })
    if selected.channel ~= done then error(what .. " waits for a second database connection") end
    test.is_nil(selected.value.err, what .. ": " .. tostring(selected.value.err))
    return selected.value.result :: Map
end

return { run = test.run_cases(function()
    test.describe("automation commands while the Settings cache is empty", function()
        test.it("creates, edits, pauses and deletes a recurring task", function()
            local env = h.setup("cold_settings")
            test.is_true(settings_cached(), "the installed fixture leaves the Settings snapshot cached")
            local function call(args: Map): (any, any) return env.caller:call(TOOL, args) end
            local created = completes("create", function(): (any, any)
                return call({ action = "create", title = "Cold settings", schedule = { type = "interval", expression = "1h" },
                    target = { kind = "action", port = PORT, input = { text = "tick" } } })
            end)
            local id = tostring(created.id)
            completes("update", function(): (any, any)
                return call({ action = "update", id = id, schedule = { type = "interval", expression = "2h" } })
            end)
            test.eq(h.read_drive(id, "main").action.schedule.expression, "2h")
            completes("pause", function(): (any, any) return call({ action = "pause", id = id }) end)
            test.is_false(h.read_drive(id, "main").enabled)
            completes("delete", function(): (any, any) return call({ action = "delete", id = id }) end)
            local finished = completes("deletion worker", function(): (any, any) return deletion_worker.run(id) end)
            test.is_true(finished.deleted)
            test.eq(#h.query("SELECT automation_id FROM kickside_automation_drive WHERE automation_id=$1", { id }), 0)
        end)
    end)
end) }
