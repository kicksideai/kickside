-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- kickside_models_revision: one row counting committed provider-profile and
-- model-card mutations. Every write bumps it in the same transaction so every
-- cluster node can verify cache freshness on peer broadcasts, member joins, and
-- lookup misses without polling.

return require("migration").define(function()
    migration("kickside models revision", function()
        database("postgres", function()
            up(function(db)
                db:execute([[
                    CREATE TABLE IF NOT EXISTS kickside_models_revision (
                        id       INTEGER PRIMARY KEY CHECK (id = 1),
                        revision BIGINT NOT NULL
                    )
                ]])
                db:execute([[
                    INSERT INTO kickside_models_revision (id, revision)
                    VALUES (1, 0)
                    ON CONFLICT (id) DO NOTHING
                ]])
                return true
            end)
            down(function(db)
                db:execute([[DROP TABLE IF EXISTS kickside_models_revision]])
                return true
            end)
        end)

        database("sqlite", function()
            up(function(db)
                db:execute([[
                    CREATE TABLE IF NOT EXISTS kickside_models_revision (
                        id       INTEGER PRIMARY KEY CHECK (id = 1),
                        revision INTEGER NOT NULL
                    )
                ]])
                db:execute([[
                    INSERT OR IGNORE INTO kickside_models_revision (id, revision)
                    VALUES (1, 0)
                ]])
                return true
            end)
            down(function(db)
                db:execute([[DROP TABLE IF EXISTS kickside_models_revision]])
                return true
            end)
        end)
    end)
end)
