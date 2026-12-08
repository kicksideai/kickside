local fixture = require("fixture")
local process = require("process")
local M: any = {}
for key, value in pairs(process) do M[key] = value end
M.registry = {CONSISTENT = process.registry.CONSISTENT, EVENTUAL = process.registry.EVENTUAL, lookup = function(name, consistency)
    fixture.lookups = fixture.lookups + 1
    fixture.name, fixture.consistency = name, consistency
    if fixture.stage == "lookup" then return nil, fixture.source end
    return fixture.pid, nil
end}
M.send = function(pid, topic, payload)
    fixture.sends = fixture.sends + 1
    fixture.target, fixture.topic, fixture.payload = pid, topic, payload
    if topic == "cursor_waiter.register" then fixture.registered = payload.request_id end
    if fixture.stage == "send" then return nil, fixture.source end
    return true, nil
end
M.listen = function(topic)
    fixture.listens = fixture.listens + 1
    if fixture.stage == "listen" then return nil, fixture.source end
    if fixture.stage == "timeout" or fixture.stage == "absent" then return process.listen(topic) end
    return {topic = topic}, nil
end
M.unlisten = function(listener)
    fixture.unlistens = fixture.unlistens + 1
    if fixture.stage == "timeout" or fixture.stage == "absent" then process.unlisten(listener) end
end
M.set_options = function(_options) end
M.events = function()
    if fixture.stage == "timeout" or fixture.stage == "absent" then return process.events() end
    return {}
end
M.monitor = function() return true end
M.unmonitor = function() return true end
return M
