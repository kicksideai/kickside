-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local blocks = require("settings_blocks")

return {run = test.run_cases(function()
    test.describe("Settings selector query errors", function()
        test.it("reports permission denied on one block and preserves healthy sections", function()
            local declared, err, diagnostics = blocks.declared()
            test.is_nil(err)
            local catalog = {}
            for _, block in ipairs(blocks.build(assert(declared), {["app.auto"] = true, ["app.literal"] = true})) do
                catalog[block.key] = block
            end
            test.not_nil(catalog.healthy)
            test.not_nil(catalog["app.auto"])
            test.eq("app.literal", catalog.blocked.namespace)
            test.is_nil(catalog["app.literal"])
            test.eq(1, #diagnostics)
            test.eq(errors.PERMISSION_DENIED, diagnostics[1].kind)
            test.eq("Blocked selector", diagnostics[1].details.block_title)
        end)
    end)
end)}
