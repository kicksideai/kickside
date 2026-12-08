-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sources = require("user_group_sources_repo")

return require("migration").define(function()
    migration("17 remove redundant human sign-in scope memberships", function()
        for _, engine in ipairs({ "postgres", "sqlite" }) do
            database(engine, function()
                up(function(db)
                    local _, err = sources.remove_implicit_baseline_in(db)
                    if err then error(tostring(err)) end
                end)
                down(function() end)
            end)
        end
    end)
end)
