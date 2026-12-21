-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local settings_blocks = require("settings_blocks")

local NAMESPACE = "kickside.core.jobs"

return { run = test.run_cases(function()
    test.describe("Jobs in the Settings catalog", function()
        test.it("lists one entry with a readable title, an icon and a section heading", function()
            local visible = {[NAMESPACE] = true}
            local declared, err, diagnostics = settings_blocks.declared(visible)
            test.is_nil(err, tostring(err))
            test.is_nil(diagnostics)

            local listed: {any} = {}
            for _, block in ipairs(settings_blocks.build(assert(declared), visible)) do
                if block.namespace == NAMESPACE then listed[#listed + 1] = block end
            end

            test.eq(#listed, 1)
            test.eq(listed[1].title, "Background jobs")
            test.eq(listed[1].group, "Application")
            test.not_nil(listed[1].icon)
        end)
    end)
end) }
