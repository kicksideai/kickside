-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local fixture = require("fixture")

local function get(id)
    fixture.settings_contract = id
    return { open = function()
        return { get_namespace = function(_, args)
            fixture.settings_namespace = args.namespace
            if fixture.settings_error then return { success = false, error = fixture.settings_error } end
            return { success = true, values = { multipart_memory_bytes = fixture.settings_memory_bytes } }
        end }
    end }
end

return { get = get }
