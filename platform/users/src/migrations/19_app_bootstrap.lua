-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local bootstrap_schema = require("bootstrap_schema")

return require("migration").define(function()
    migration("19 seal established database bootstrap", function()
        for _, engine in ipairs({"postgres", "sqlite"}) do
            database(engine, function()
                up(function(db)
                    bootstrap_schema.ensure(db, "sealed")
                end)
                down(function()
                    -- The singleton retains its state across migration rollback.
                end)
            end)
        end
    end)
end)
