local fixture = require("fixture")
local sql = require("sql")
local process = require("process")
local time = require("time")

local function pause(args: table)
    assert(process.send(args.parent_pid, "grant_cleanup_boundary", {phase = args.phase}))
    time.sleep("30s")
end

local function get(id: string): (any?, error?)
    local args = fixture.crash
    if not args then return fixture.get(id) end
    local db, open_err = sql.get(id)
    if open_err then return nil, open_err end
    return {
        release = function() return db:release() end,
        begin = function()
            local tx, begin_err = db:begin()
            if begin_err then return nil, begin_err end
            return {
                query = function(_, ...) return tx:query(...) end,
                execute = function(_, ...) return tx:execute(...) end,
                rollback = function() return tx:rollback() end,
                commit = function()
                    if args.phase == "before" then pause(args) end
                    local ok, err = tx:commit()
                    if ok and args.phase == "after" then pause(args) end
                    return ok, err
                end,
            }, nil
        end,
    }, nil
end

return {get = get}
