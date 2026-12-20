-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local process = require("process")
local keeper_loop = require("keeper_loop")

local function make_driver(migrations_result: any, migrations_err: any): any
    local trace = {}
    local function mark(name: string): () trace[#trace + 1] = name end
    local inbox = { case_receive = function(): any return "inbox" end }
    local lifecycle = { case_receive = function(): any return "lifecycle" end }
    local membership = {
        channel = function(): any return { case_receive = function(): any return "membership" end } end,
        close = function(): () mark("membership_close") end,
    }
    local scope = {
        join = function(): (boolean, nil) mark("join") return true, nil end,
        monitor = function(): (any, nil, nil) return membership, nil, nil end,
        leave = function(): (boolean, nil) mark("leave") return true, nil end,
        broadcast_local = function(): (boolean, nil) mark("broadcast") return true, nil end,
    }
    local revision: number? = nil
    local deps = {
        pg = { open = function(): (any, nil) mark("open") return scope, nil end },
        process = {
            listen = function(): any return inbox end,
            events = function(): any return lifecycle end,
            event = process.event,
        },
        channel = { select = function(): any
            mark("serve")
            return { ok = true, channel = lifecycle, value = { kind = process.event.CANCEL } }
        end },
        cache = { revision = function(): number? return revision end },
        writer = {
            stored_revision = function(): (number, nil) mark("stored_revision") return 1, nil end,
            reload = function(): (boolean, nil) mark("reload") revision = 1 return true, nil end,
        },
        retention_notifier = { notify = function(): (boolean, nil) return true, nil end },
        logger = { named = function(): any return { error = function(): () end } end },
        migrations_ready = function(): (any, any)
            mark("migrations_ready")
            return migrations_result, migrations_err
        end,
    }
    return { deps = deps, trace = trace }
end

local function index_of(trace: {string}, name: string): number?
    for i, value in ipairs(trace) do
        if value == name then return i end
    end
    return nil
end

local function define_tests()
    test.describe("settings keeper start", function()
        test.it("joins the keeper group, waits for migrations, then reads the stored revision", function()
            local driver = make_driver(true, nil)
            local result, err = keeper_loop.run(driver.deps)
            test.is_nil(err)
            test.eq(result.status, "stopped")
            local joined = index_of(driver.trace, "join")
            local ready = index_of(driver.trace, "migrations_ready")
            local read = index_of(driver.trace, "stored_revision")
            test.not_nil(ready, "start waits for migrations")
            test.is_true(joined < ready, "the group is joined before the wait")
            test.is_true(ready < read, "the first read follows the wait")
        end)

        test.it("answers a cancelled wait as the start error without reading", function()
            local failure = errors.new({ kind = errors.CANCELED, message = "migration wait cancelled" })
            local driver = make_driver(nil, failure)
            local result, err = keeper_loop.run(driver.deps)
            test.is_nil(result)
            test.eq(err, failure)
            test.is_nil(index_of(driver.trace, "stored_revision"))
        end)

        test.it("answers the wait error without reading and closes what it opened", function()
            local failure = errors.new({ kind = errors.TIMEOUT, message = "migrations pending" })
            local driver = make_driver(nil, failure)
            local result, err = keeper_loop.run(driver.deps)
            test.is_nil(result)
            test.eq(err, failure)
            test.is_nil(index_of(driver.trace, "stored_revision"))
            test.is_nil(index_of(driver.trace, "reload"))
            test.is_nil(index_of(driver.trace, "serve"))
            test.not_nil(index_of(driver.trace, "membership_close"))
            test.not_nil(index_of(driver.trace, "leave"))
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

local function run(options)
    return run_cases(options)
end

return { run = run }
