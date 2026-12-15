-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Adds stable link ids to external links created before migration 01 declared them.
local uuid = require("uuid")

return require("migration").define(function()
    local function execute(db: any, statement: string, args: { any }?): ()
        local _, err = db:execute(statement, args or {})
        if err then error(tostring(err)) end
    end

    local function has_column(db: any, engine: string): boolean
        local statement = engine == "postgres"
            and "SELECT column_name AS name FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'kickside_external_links'"
            or "PRAGMA table_info(kickside_external_links)"
        local rows, err = db:query(statement)
        if err then error(tostring(err)) end
        for _, row in ipairs(rows) do
            if row.name == "link_id" then return true end
        end
        return false
    end

    local function backfill(db: any): ()
        local rows, err = db:query("SELECT provider, external_id FROM kickside_external_links WHERE link_id IS NULL")
        if err then error(tostring(err)) end
        for _, row in ipairs(rows) do
            execute(db, "UPDATE kickside_external_links SET link_id = $1 WHERE provider = $2 AND external_id = $3",
                { uuid.v7(), row.provider, row.external_id })
        end
    end

    migration("Add stable external link IDs", function()
        database("sqlite", function()
            up(function(db)
                if has_column(db, "sqlite") then return end
                execute(db, "ALTER TABLE kickside_external_links ADD COLUMN link_id TEXT")
                backfill(db)
                execute(db, "CREATE UNIQUE INDEX idx_external_links_link_id ON kickside_external_links(link_id)")
            end)
        end)
        database("postgres", function()
            up(function(db)
                if has_column(db, "postgres") then return end
                execute(db, "ALTER TABLE kickside_external_links ADD COLUMN link_id UUID")
                backfill(db)
                execute(db, "ALTER TABLE kickside_external_links ALTER COLUMN link_id SET NOT NULL")
                execute(db, "CREATE UNIQUE INDEX idx_external_links_link_id ON kickside_external_links(link_id)")
            end)
        end)
    end)
end)
