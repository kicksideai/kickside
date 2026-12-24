local logger = require("logger"):named("kickside.oauth.service.token_refresh")
local process = require("process")
local proc_supervisor = require("proc_supervisor")
local refresh_once = require("refresh_once")
local token_refresh_core = require("token_refresh_core")

local function unavailable(reason: any): any
    return { success = false, error = "Token refresh unavailable: " .. tostring(reason), retriable = true }
end

-- Waits for the owner's end. Returns its answer, nil when it ended without one,
-- and true as the second value when this process is asked to stop.
local function await_owner(events: any, owner: string): (any?, boolean)
    while true do
        local event, open = events:receive()
        if not open or event.kind == process.event.CANCEL then return nil, true end
        if tostring(event.from) == owner and (event.kind == process.event.EXIT
            or event.kind == process.event.LINK_DOWN or event.kind == process.event.MONITOR_DOWN) then
            local result = event.result
            return type(result) == "table" and result.value or nil, false
        end
    end
end

-- The runtime frees a name only after its process has ended. Releasing it here
-- keeps the name from outliving its owner.
local function refresh_as_owner(name: string, request: any): any
    local answer = token_refresh_core.handle(request)
    local _, release_err = process.registry.unregister(name, process.registry.CONSISTENT)
    if release_err then
        logger:error("Token refresh could not release its name", { name = name, error = tostring(release_err) })
    end
    return answer
end

-- A failure of the refresh in progress is the answer for everyone who waited
-- for it. After any other end this process takes the turn and reads the stored
-- token again.
local function handle(request: any): any
    local name = refresh_once.owner_name(tostring(request.args and request.args.component_id))
    local events = process.events()
    local missed: string? = nil
    while true do
        local claimed, owner, claim_err = proc_supervisor.claim_or_owner(name)
        if claim_err then return unavailable(claim_err) end
        if claimed then return refresh_as_owner(name, request) end
        local pid = tostring(owner)
        local _, monitor_err = process.monitor(pid)
        if monitor_err then
            if pid == missed or not errors.is(monitor_err, errors.NOT_FOUND) then return unavailable(monitor_err) end
            missed = pid
        else
            local answer, stopped = await_owner(events, pid)
            if stopped then return unavailable("stopped") end
            if type(answer) == "table" and answer.success == false then return answer end
        end
    end
end

return { handle = handle }
