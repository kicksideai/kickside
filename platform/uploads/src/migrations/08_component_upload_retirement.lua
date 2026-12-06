-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

return require("migration").define(function()
    migration("08 component upload retirement", function()
        for _, engine in ipairs({ "sqlite", "postgres" }) do
            database(engine, function()
                up(function(db)
                    -- Existing collecting rows belong to reap. Only the owning
                    -- staging transition can set the retirement marker.
                    local _, err = db:execute([[ALTER TABLE kickside_uploads
                        ADD COLUMN component_retiring INTEGER NOT NULL DEFAULT 0 CHECK (component_retiring IN (0, 1))]])
                    if err then error(tostring(err)) end
                end)
                down(function(db)
                    local _, err = db:execute("ALTER TABLE kickside_uploads DROP COLUMN component_retiring")
                    if err then error(tostring(err)) end
                end)
            end)
        end
    end)
end)
