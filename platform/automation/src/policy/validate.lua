-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Settings validate_func for Automation retention policy values.
local runtime_policy = require("runtime_policy")
local overrides = require("policy_settings_overrides")

local function run(input: any): table
    if type(input) ~= "table" or not runtime_policy.editable(input.key) then
        return {valid = false, error = "Unknown Automation policy value"}
    end
    local current, read_err = overrides.run()
    if read_err or not current then
        return {valid = false, error = "Automation policy is unavailable: " .. tostring(read_err)}
    end
    current[input.key] = input.value
    local _, resolve_err = runtime_policy.runtime(current)
    if resolve_err then return {valid = false, error = tostring(resolve_err)} end
    return {valid = true}
end

return { run = run }
