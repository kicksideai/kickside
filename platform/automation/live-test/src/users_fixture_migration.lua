-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
return require("migration").define(function()
    migration("Create fixture app_users table for wippy.session migrations", function()
        local function create_users(db)
            local _, err = db:execute("CREATE TABLE IF NOT EXISTS app_users (user_id TEXT PRIMARY KEY)")
            if err then error(err) end
        end
        for _, dialect in ipairs({ "sqlite", "postgres" }) do
            database(dialect, function() up(create_users) end)
        end
    end)
end)
