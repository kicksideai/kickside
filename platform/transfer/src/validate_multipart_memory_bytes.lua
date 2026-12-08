-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function validate(args: { value: number })
    if args.value < 1048576 then
        return { valid = false, error = "Upload memory buffer must be at least 1048576 bytes (1 MiB)" }
    end
    return { valid = true }
end

return { validate = validate }
