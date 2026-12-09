local automation = require("automation")
local component = require("component")
local automation_test_engine = require("automation_test_engine")
local M = {}
function M.call(args)
    if args.operation == "identity" then
        return automation.set_execution_identity(args.id, { principal = { kind = "user", id = "recurring_other" },
            request_id = args.request_id, expected_identity_generation = 0 })
    elseif args.operation == "reconfigure" then
        return automation.reconfigure(args.id, args.input, args.options)
    elseif args.operation == "patch_state" then
        return automation.patch_state(args.id, args.input)
    elseif args.operation == "config_snapshot" then
        return component.get_context_snapshot(args.id, component.ACCESS.READ, true)
    elseif args.operation == "config" then
        return automation.read_config(args.id)
    elseif args.operation == "legacy_config" then
        local legacy = automation_test_engine.new({ component = {
            ACCESS = component.ACCESS,
            query = component.query,
            get_context = component.get_context,
        } })
        return legacy.read_config(args.id)
    elseif args.operation == "state" then
        return automation.read_state(args.id, component.ACCESS.WRITE)
    end
    return automation.control(args.id, { control = "pause", request_id = args.request_id })
end
return M
