-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

return require("migration").define(function()
    migration("17 cleanup delegation epochs", function()
        for _, engine in ipairs({"postgres", "sqlite"}) do
            database(engine, function()
                up(function(db)
                    local _, err = db:execute([[
                        DELETE FROM app_user_delegation_epochs
                        WHERE NOT EXISTS (
                            SELECT 1 FROM app_users
                            WHERE app_users.user_id = app_user_delegation_epochs.user_id
                        )
                    ]])
                    if err then error(err) end
                end)
            end)
        end
    end)
end)
