-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
return require("migration").define(function()
    migration("22 explicit deny mask on component access", function()
        for _, engine in ipairs({"postgres", "sqlite"}) do
            database(engine, function()
                up(function(db)
                    local columns, read_err = db:query(engine == "postgres"
                        and "SELECT column_name AS name FROM information_schema.columns WHERE table_schema=current_schema() AND table_name='kickside_component_access'"
                        or "PRAGMA table_info(kickside_component_access)")
                    if read_err then error(read_err) end
                    for _, column in ipairs(columns) do
                        if column.name == "deny_mask" then return end
                    end
                    local _, err = db:execute([[ALTER TABLE kickside_component_access
                        ADD COLUMN deny_mask INTEGER NOT NULL DEFAULT 0 CHECK (deny_mask >= 0 AND deny_mask <= 15)]])
                    if err then error(err) end
                end)
                down(function(db)
                    local _, err = db:execute("ALTER TABLE kickside_component_access DROP COLUMN deny_mask")
                    if err then error(err) end
                end)
            end)
        end
    end)
end)
