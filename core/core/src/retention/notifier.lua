local process = require("process")
local funcs = require("funcs")
local logger = require("logger"):named("kickside.core.retention")
local M = {}
M.NAME = "kickside.core.retention.service:sweeper_process"
M.TOPIC = "kickside.core.retention.changed"
M.DELIVER = "kickside.core.retention:notify"

-- Producers publish a change through the retention-owned deliver function,
-- which messages the sweeper under the retention identity.
function M.notify(change: table): (boolean?, error?)
    local delivered, call_err = funcs.call(M.DELIVER, change)
    if call_err then return nil, call_err end
    return delivered == true, nil
end

-- The commit is the caller's answer. A change whose delivery fails waits for a
-- later full rotation, which starts with a timer, another change or a restart.
-- A caller that keeps a retry of its own repeats it on the returned error.
function M.notify_committed(change: table): error?
    local _, err = M.notify(change)
    if err then
        logger:warn("retention notification failed after a commit", { kind = change.kind, error = tostring(err) })
    end
    return err
end

function M.deliver(change: table): (boolean?, error?)
    local pid, lookup_err = process.registry.lookup(M.NAME, process.registry.CONSISTENT)
    if lookup_err then
        if errors.is(lookup_err, errors.NOT_FOUND) then return false, nil end
        return nil, errors.wrap(lookup_err, "retention process lookup failed")
    end
    -- A missing process is recovered by its boot sweep before it listens.
    if not pid then return false, nil end
    local _, send_err = process.send(pid :: string, M.TOPIC, change)
    if send_err then
        return nil, errors.wrap(send_err, "retention process message failed")
    end
    return true, nil
end

return M
