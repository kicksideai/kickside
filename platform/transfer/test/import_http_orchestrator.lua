local fixture = require("fixture")
local orchestrator = require("orchestrator")
return {
    import_file = function(storage, bundle_path, opts)
        if fixture.use_orchestrator then
            return orchestrator.import_file(storage, bundle_path, opts)
        end
        return fixture.import_file(storage, bundle_path, opts)
    end,
    discard = orchestrator.discard,
}
