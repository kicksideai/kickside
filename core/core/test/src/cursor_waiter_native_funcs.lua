local fixture = require("fixture")
return {call = function(target, payload)
    fixture.calls = fixture.calls + 1
    fixture.target, fixture.payload = target, payload
    if fixture.stage == "call" then return nil, fixture.source end
    return false, nil
end}
