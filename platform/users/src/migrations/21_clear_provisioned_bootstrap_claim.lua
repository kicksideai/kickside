-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

return require("migration").define(function()
    migration("21 clear claims from credential provisioning", function()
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
                    -- A closed setup stays closed on rollback.
                end)
            end)
        end
    end)
end)
