-- The SQLite rule (design v5 §4.8): one serialized connection; "database is
-- locked" means the design is violated, never something to wait out.
-- Projection slots and jobs share this connection, and a suite that changes
-- its session state hands the changed state to every later suite.

local test = require("test")
local sql = require("sql")
local core_db = require("core_db")

local function busy_timeout(): (number?, boolean)
    local db, err = sql.get(core_db.id())
    if err or not db then error(tostring(err)) end
    if tostring(db:type()) ~= sql.type.SQLITE then db:release(); return nil, false end
    local rows, query_err = db:query("PRAGMA busy_timeout")
    db:release()
    test.is_nil(query_err, tostring(query_err))
    local value = 0
    for _, v in pairs((rows :: any)[1]) do value = tonumber(v) or value end
    return value, true
end

local function set_busy_timeout(value: number)
    local db, err = sql.get(core_db.id())
    if err or not db then error(tostring(err)) end
    local _, set_err = db:execute("PRAGMA busy_timeout = " .. tostring(math.floor(value)))
    db:release()
    test.is_nil(set_err, tostring(set_err))
end

local baseline: number? = nil

local function define_tests()
    test.describe("sqlite connection", function()
        test.it("serves every acquisition from the one connection that keeps its session state", function()
            local initial, sqlite = busy_timeout()
            if not sqlite then return end
            baseline = initial
            set_busy_timeout(0)
            local seen = busy_timeout()
            set_busy_timeout(initial :: number)
            test.eq(seen, 0)
        end)

        test.it("hands the shared connection to later suites with the busy timeout it had", function()
            local current, sqlite = busy_timeout()
            if not sqlite then return end
            test.eq(current, baseline)
        end)
    end)
end

return test.run_cases(define_tests)
