-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

return require("migration").define(function()
    migration("20 clear legacy provisioned bootstrap claim", function()
        for _, engine in ipairs({"postgres", "sqlite"}) do
            database(engine, function()
                up(function(db)
                    local _, err = db:execute([[
                        UPDATE app_bootstrap SET claim = NULL
                        WHERE state = 'sealed' AND claim = 'provisioned'
                    ]])
                    if err then error(tostring(err)) end
                end)
                down(function()
                    -- The earlier meaning of a provisioned claim cannot be reconstructed.
                end)
            end)
        end
    end)
end)
