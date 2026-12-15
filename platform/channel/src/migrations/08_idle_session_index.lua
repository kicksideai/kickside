-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Indexes idle conversation mappings created before migration 01 declared the index.
return require("migration").define(function()
    migration("Index idle channel mappings for owner retention", function()
        for _, engine in ipairs({ "postgres", "sqlite" }) do
            database(engine, function()
                up(function(db)
                    local _, err = db:execute([[CREATE INDEX IF NOT EXISTS idx_channel_session_idle
                        ON kickside_channel_sessions (updated_at, provider, external_id)]])
                    if err then error(tostring(err)) end
                end)
            end)
        end
    end)
end)
