-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local uuid = require("uuid")
local time = require("time")
local security = require("security")
local core_db = require("core_db")
local envelope = require("error_envelope")
local writer = require("projection_writer")

local function valid_integer(value: any, minimum: number): boolean
    return type(value) == "number" and value >= minimum and value % 1 == 0
end

local function run(cursor: any, target: any, deadline_ns: any, control: boolean?): (boolean?, error?)
    if security.can("threads.freshness.wake", "kickside.core.projections.persist:wake_freshness") ~= true then
        return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "projection wake is internal"})
    end
    if type(cursor) ~= "table" or not uuid.validate(cursor.id) or not uuid.validate(cursor.cursor_id)
        or not uuid.validate(cursor.job_id) or not valid_integer(cursor.generation, 1)
        or type(cursor.freshness_thread_incarnation) ~= "string" or type(cursor.component_incarnation) ~= "string"
        or not valid_integer(target, 1) or not valid_integer(deadline_ns, 0) then
        return nil, errors.new({kind = errors.INVALID, message = "invalid projection wake arguments"})
    end
    if time.now():unix_nano() >= deadline_ns then return true, nil end
    local resource, config_err = core_db.resolve()
    if config_err then return nil, config_err end
    local db, db_err = sql.get(resource :: string)
    if db_err or not db then return nil, db_err end
    local wake_err
    if time.now():unix_nano() < deadline_ns then
        wake_err = writer.wake_freshness(db, cursor, target, function()
            local remaining = (deadline_ns - time.now():unix_nano()) / 1000000
            if remaining <= 0 then
                return nil, errors.new({kind = errors.TIMEOUT, message = "projection wake deadline elapsed"})
            end
            return remaining, nil
        end, control)
    end
    local err = envelope.cleanup(function() return db:release() end, wake_err, "release projection wake database")
    if err then return nil, err end
    return true, nil
end

return {run = run}
