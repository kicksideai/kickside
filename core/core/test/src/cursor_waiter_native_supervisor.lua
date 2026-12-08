local fixture = require("fixture")
return {claim_singleton = function(_name: string, _events: table, _dependencies: table): (boolean, boolean, error?, string?)
    return false, false, fixture.source, nil
end}
