-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Additive migration: user-defined workflow folders (groups), optional description,
-- and precomputed bounded Mini-DAG preview_json on workflow_def_state.

return require("migration").define(function()
    migration("15 workflow groups and preview", function()
        database("postgres", function()
            up(function(db)
                local _, err = db:execute([=[
                    CREATE TABLE IF NOT EXISTS workflow_groups (
                        "id" text NOT NULL,
                        "name" text NOT NULL,
                        "color" text NOT NULL DEFAULT 'slate'::text,
                        "sort_order" integer NOT NULL DEFAULT 0,
                        "created_by" text,
                        "created_at" text NOT NULL,
                        "updated_at" text NOT NULL,
                        CONSTRAINT "workflow_groups_pkey" PRIMARY KEY (id)
                    )
                ]=])
                if err then error(tostring(err)) end
                local _, err = db:execute([[
                    ALTER TABLE workflow_def_state ADD COLUMN IF NOT EXISTS "group_id" text
                ]])
                if err then error(tostring(err)) end
                local _, err = db:execute([[
                    ALTER TABLE workflow_def_state ADD COLUMN IF NOT EXISTS "description" text NOT NULL DEFAULT ''::text
                ]])
                if err then error(tostring(err)) end
                local _, err = db:execute([[
                    ALTER TABLE workflow_def_state ADD COLUMN IF NOT EXISTS "preview_json" text NOT NULL DEFAULT '{}'::text
                ]])
                if err then error(tostring(err)) end
                local _, err = db:execute([[
                    CREATE INDEX IF NOT EXISTS idx_wf_def_state_group ON workflow_def_state USING btree (group_id)
                ]])
                if err then error(tostring(err)) end
            end)
            down(function(db)
                local _, err = db:execute("DROP INDEX IF EXISTS idx_wf_def_state_group")
                if err then error(tostring(err)) end
                local _, err = db:execute("ALTER TABLE workflow_def_state DROP COLUMN IF EXISTS preview_json")
                if err then error(tostring(err)) end
                local _, err = db:execute("ALTER TABLE workflow_def_state DROP COLUMN IF EXISTS description")
                if err then error(tostring(err)) end
                local _, err = db:execute("ALTER TABLE workflow_def_state DROP COLUMN IF EXISTS group_id")
                if err then error(tostring(err)) end
                local _, err = db:execute("DROP TABLE IF EXISTS workflow_groups")
                if err then error(tostring(err)) end
            end)
        end)
        database("sqlite", function()
            up(function(db)
                local _, err = db:execute([=[
                    CREATE TABLE IF NOT EXISTS workflow_groups (
                        id          TEXT PRIMARY KEY,
                        name        TEXT NOT NULL,
                        color       TEXT NOT NULL DEFAULT 'slate',
                        sort_order  INTEGER NOT NULL DEFAULT 0,
                        created_by  TEXT,
                        created_at  TEXT NOT NULL,
                        updated_at  TEXT NOT NULL
                    )
                ]=])
                if err then error(tostring(err)) end
                local cols, cerr = db:query("PRAGMA table_info(workflow_def_state)")
                if cerr then error(tostring(cerr)) end
                local have = {}
                for _, col in ipairs(cols or {}) do have[tostring(col.name or "")] = true end
                if not have["group_id"] then
                    local _, err = db:execute("ALTER TABLE workflow_def_state ADD COLUMN group_id TEXT")
                    if err then error(tostring(err)) end
                end
                if not have["description"] then
                    local _, err = db:execute("ALTER TABLE workflow_def_state ADD COLUMN description TEXT NOT NULL DEFAULT ''")
                    if err then error(tostring(err)) end
                end
                if not have["preview_json"] then
                    local _, err = db:execute("ALTER TABLE workflow_def_state ADD COLUMN preview_json TEXT NOT NULL DEFAULT '{}'")
                    if err then error(tostring(err)) end
                end
                local _, err = db:execute("CREATE INDEX IF NOT EXISTS idx_wf_def_state_group ON workflow_def_state (group_id)")
                if err then error(tostring(err)) end
            end)
            down(function(db)
                local _, err = db:execute("DROP INDEX IF EXISTS idx_wf_def_state_group")
                if err then error(tostring(err)) end
                local _, err = db:execute("DROP TABLE IF EXISTS workflow_groups")
                if err then error(tostring(err)) end
            end)
        end)
    end)
end)
