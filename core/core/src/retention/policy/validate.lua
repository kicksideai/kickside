-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Settings validate_func for Core retention policy values.
local retention_policy = require("retention_policy")
local overrides = require("policy_settings_overrides")

local function run(input: any): table
    if type(input) ~= "table" or not retention_policy.editable(input.key) then
        return {valid = false, error = "Unknown Core retention policy value"}
    end
    local current, read_err = overrides.run()
    if read_err or not current then
        return {valid = false, error = "Core retention policy is unavailable: " .. tostring(read_err)}
    end
    current[input.key] = input.value
    local _, resolve_err = retention_policy.runtime(current)
    if resolve_err then return {valid = false, error = tostring(resolve_err)} end
    return {valid = true}
end

return { run = run }
