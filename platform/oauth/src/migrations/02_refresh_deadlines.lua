-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Adds durable refresh state to connections created before migration 01 declared it.
return require("migration").define(function()
    local function has_column(db: any, engine: string): boolean
        local statement = engine == "postgres"
            and "SELECT column_name AS name FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'kickside_oauth_connections'"
            or "PRAGMA table_info(kickside_oauth_connections)"
        local rows, err = db:query(statement)
        if err then error(tostring(err)) end
        for _, row in ipairs(rows) do
            if row.name == "refresh_wake_generation" then return true end
        end
        return false
    end

    local function upgrade(db: any): ()
        for _, statement in ipairs({
            "ALTER TABLE kickside_oauth_connections ADD COLUMN refresh_issued_at TEXT",
            "ALTER TABLE kickside_oauth_connections ADD COLUMN refresh_enabled BOOLEAN NOT NULL DEFAULT true",
            "ALTER TABLE kickside_oauth_connections ADD COLUMN refresh_wake_generation BIGINT NOT NULL DEFAULT 1",
            "ALTER TABLE kickside_oauth_connections ADD COLUMN refresh_wake_applied_generation BIGINT NOT NULL DEFAULT 0",
            "ALTER TABLE kickside_oauth_connections ADD COLUMN refresh_retry_at TEXT",
            "UPDATE kickside_oauth_connections SET refresh_issued_at=updated_at,refresh_enabled=(connection_state='connected'),schedule_id=NULL",
            "CREATE INDEX idx_oauth_refresh_demand ON kickside_oauth_connections(refresh_retry_at,component_id)",
        }) do
            local _, err = db:execute(statement)
            if err then error(tostring(err)) end
        end
    end

    migration("Native OAuth Jobs refresh deadlines", function()
        for _, engine in ipairs({ "postgres", "sqlite" }) do
            database(engine, function()
                up(function(db)
                    if not has_column(db, engine) then upgrade(db) end
                end)
            end)
        end
    end)
end)
