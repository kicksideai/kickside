-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
return require("migration").define(function()
    migration("23 thread freshness key", function()
        for _, dialect in ipairs({"sqlite", "postgres"}) do
            database(dialect, function()
                up(function(db)
                    local _, err = db:execute([[CREATE TABLE kickside_thread_freshness_key (
                        singleton INTEGER PRIMARY KEY CHECK (singleton = 1),
                        key_id TEXT NOT NULL,
                        key_material TEXT NOT NULL
                    )]])
                    if err then error(err) end
                end)
            end)
        end
    end)
end)
