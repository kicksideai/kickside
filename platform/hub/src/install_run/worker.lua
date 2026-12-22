-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local process = require("process")
local channel = require("channel")
local security = require("security")
local time = require("time")
local logger = require("logger")
local installer = require("installer")
local state = require("state")
local steps = require("steps")
local failure = require("failure")
local launch = require("launch")

local log = logger:named("kickside.hub.install_run")

-- A module that stays in a temporary failure after this many passes is failed.
local TEMPORARY_PASSES = 3
local WAIT_SECONDS = { 2, 4, 8 }

-- main runs one requested install run to its end. It is the only writer of the run record: every write
-- expects the revision it last wrote, so a record replaced by another run is never overwritten.
local function main(run_id: string, starter: string?): number
    local lifecycle = process.events()
    local stop = channel.new(0)
    local stopping = false
    coroutine.spawn(function()
        while true do
            local event, open = lifecycle:receive()
            if not open or (type(event) == "table" and event.kind == process.event.CANCEL) then
                stopping = true
                stop:close()
                return
            end
        end
    end)

    local registered, register_err = process.registry.register(launch.NAME, nil, process.registry.CONSISTENT)
    -- The starter answers once a worker holds the name: this one, or the one already running.
    if starter then process.send(starter, launch.STARTED, run_id) end
    if not registered and errors.is(register_err, errors.ALREADY_EXISTS) then return 0 end

    local revision: number? = nil
    local actor = security.actor()
    local keeper = steps.keeper(actor and actor:id() or "")
    local deps: installer.Dependencies = {
        env_modules = function(): (unknown, unknown?) return nil, nil end,
        read_state = function(): (table?, unknown?)
            local value, _, err = state.read(launch.KEY)
            return value, err
        end,
        write_state = function(value: installer.Run): (boolean, unknown?)
            value.updated_at = time.now():utc():format_rfc3339()
            local ok, next_revision, err = state.write(value :: table, revision, launch.KEY)
            if ok then revision = next_revision end
            return ok, err
        end,
        installed = keeper.installed,
        plan = keeper.plan,
        install = keeper.install,
        setup = keeper.setup,
        now = function(): number return time.now():unix() end,
        stopping = function() return stopping end,
        requested = true,
    }

    local record: installer.Run? = nil
    local function run(): unknown?
        if not registered then return register_err end
        local value, read_revision, read_err = state.read(launch.KEY)
        if read_err then return read_err end
        local current = value :: installer.Run
        if current.id ~= run_id or current.status ~= "running" then return nil end
        record, revision = current, read_revision
        if installer.normalize(current) then
            local save_err = installer.save(deps, current)
            if save_err then return save_err end
        end
        local temporary: { [string]: number } = {}
        local pass = 0
        while true do
            local _, pass_err = installer.pass(deps, current)
            if pass_err then return pass_err end
            if current.status ~= "running" then return nil end
            local exhausted: { installer.Item } = {}
            for _, item in ipairs(current.modules or {}) do
                if installer.open(item) and not installer.waiting(item) then
                    temporary[item.component] = (temporary[item.component] or 0) + 1
                    if temporary[item.component] >= TEMPORARY_PASSES then exhausted[#exhausted + 1] = item end
                end
            end
            if #exhausted > 0 then
                local fail_err = installer.fail(deps, current, exhausted, nil, "Keeper stayed unavailable. Retry this module later.")
                if fail_err then return fail_err end
                if current.status ~= "running" then return nil end
            end
            pass = pass + 1
            local timer = time.after(tostring(WAIT_SECONDS[math.min(pass, #WAIT_SECONDS)]) .. "s")
            channel.select({ stop:case_receive(), timer:case_receive() })
            if stopping then return errors.new({ kind = errors.CANCELED, message = "the install run is stopping" }) end
        end
    end

    local err = run()
    if not err then return 0 end
    local cause = failure.inspect(err)
    -- Shutdown leaves the run running for the restart; a conflict means the record is no longer this run's.
    if cause.kind == errors.CANCELED or cause.kind == errors.CONFLICT then return 0 end
    log:warn("requested module install run stopped", { run = run_id, kind = cause.kind, code = cause.code, message = cause.message })
    if not record then
        local value, read_revision, read_err = state.read(launch.KEY)
        if read_err then
            log:warn("requested module install run was not settled", { run = run_id, message = failure.inspect(read_err).message })
            return 0
        end
        local current = value :: installer.Run
        if current.id ~= run_id or current.status ~= "running" then return 0 end
        record, revision = current, read_revision
    end
    local settled = record :: installer.Run
    local open: { installer.Item } = {}
    for _, item in ipairs(settled.modules or {}) do
        if installer.open(item) then open[#open + 1] = item end
    end
    local settle_err = installer.fail(deps, settled, open, "RUN_INTERRUPTED",
        "The install stopped before this module finished.", cause.message or tostring(err))
    if settle_err then
        log:warn("requested module install run was not settled", { run = run_id, message = failure.inspect(settle_err).message })
    end
    return 0
end

return { main = main }
