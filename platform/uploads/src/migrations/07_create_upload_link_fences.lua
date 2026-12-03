-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

-- Upload consumers reserve an exact source relation before publishing work that
-- depends on an upload.  The reservation is deliberately owned by Uploads:
-- deletion can fence new reservations and enumerate only the relations it owns,
-- without searching another module's durable event stream.
local function execute(db, statement)
    local _, err = db:execute(statement)
    if err then error(tostring(err)) end
end

return require("migration").define(function()
    migration("07 create upload link fences", function()
        for _, engine in ipairs({ "sqlite", "postgres" }) do
            database(engine, function()
                up(function(db)
                    execute(db, "ALTER TABLE kickside_uploads ADD COLUMN delete_fence INTEGER NOT NULL DEFAULT 0")
                    execute(db, [[CREATE TABLE kickside_upload_links (
                        link_id TEXT PRIMARY KEY,
                        upload_id TEXT NOT NULL,
                        consumer TEXT NOT NULL,
                        target_id TEXT NOT NULL,
                        external_id TEXT NOT NULL,
                        external_version TEXT NOT NULL,
                        expected_head INTEGER NOT NULL,
                        state TEXT NOT NULL DEFAULT 'pending' CHECK (state IN ('pending', 'published')),
                        created_at TEXT NOT NULL,
                        FOREIGN KEY (upload_id) REFERENCES kickside_uploads(uuid) ON DELETE CASCADE,
                        UNIQUE (upload_id, consumer, target_id, external_id, external_version)
                    )]])
                    execute(db, "CREATE INDEX idx_kickside_upload_links_consumer ON kickside_upload_links(upload_id, consumer, link_id)")
                end)
                down(function(db)
                    -- This migration is transactional on supported engines, so a
                    -- rollback cannot strand a half-applied deletion fence.
                    execute(db, "DROP TABLE kickside_upload_links")
                    execute(db, "ALTER TABLE kickside_uploads DROP COLUMN delete_fence")
                end)
            end)
        end
    end)
end)
