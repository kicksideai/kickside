-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Stored uploads keep their files, read model, artifacts and chunks.
-- from: 0.1.71
-- covers: kickside.uploads.migrations:06_index_terminal_checkpoints
-- with: kickside/execution@0.2.3 kickside/contract@0.2.4 kickside/component@0.2.5 kickside/core@0.2.6 kickside/jobs@0.1.55 kickside/doc2md@0.8.12
local test = require("test")

local function execute(db, statement)
    local _, err = db:execute(statement)
    test.is_nil(err, statement)
end

local function one(db, from)
    local rows, err = db:query("SELECT COUNT(*) AS n FROM " .. from)
    test.is_nil(err, from)
    test.eq(tonumber(rows[1].n), 1, from)
end

local function upload(db, id, state)
    execute(db, "INSERT INTO kickside_uploads (uuid,actor_id,size,mime_type,storage_state,storage_id,storage_path,content_sha256,"
        .. "created_at,updated_at) VALUES ('" .. id .. "','acme:user',12,'text/plain','" .. state .. "','acme:files','files/" .. id
        .. "','sha-" .. id .. "','2026-10-01T00:00:00Z','2026-10-02T00:00:00Z')")
end

return {
    seed = function(db)
        upload(db, "upload-done", "completed")
        upload(db, "upload-new", "uploaded")
        execute(db, "INSERT INTO kickside_upload_read_model (upload_id,component_id,status,filename,size,last_event_seq,updated_at)"
            .. " VALUES ('upload-done','component-1','completed','notes.txt',12,3,'2026-10-02T00:00:00Z')")
        execute(db, "INSERT INTO kickside_upload_artifact_blobs (blob_id,checksum,mime_type,size,storage_id,storage_path,created_at)"
            .. " VALUES ('blob-1','sum-1','text/plain',12,'acme:files','blobs/1','2026-10-01T00:00:00Z')")
        execute(db, "INSERT INTO kickside_upload_artifacts (artifact_id,upload_id,blob_id,kind,mime_type,ordinal)"
            .. " VALUES ('artifact-1','upload-done','blob-1','text','text/plain',0)")
        execute(db, "INSERT INTO kickside_upload_chunks (chunk_id,upload_id,artifact_id,kind,content,ordinal)"
            .. " VALUES ('chunk-1','upload-done','artifact-1','text','stored words',0)")
    end,
    check = function(db)
        for id, state in pairs({ ["upload-done"] = "completed", ["upload-new"] = "uploaded" }) do
            one(db, "kickside_uploads WHERE uuid='" .. id .. "' AND storage_state='" .. state .. "' AND actor_id='acme:user'"
                .. " AND size=12 AND storage_path='files/" .. id .. "' AND content_sha256='sha-" .. id
                .. "' AND processing_intent_state IS NULL AND processing_job_id IS NULL")
        end
        one(db, "kickside_upload_read_model WHERE upload_id='upload-done' AND status='completed' AND filename='notes.txt' AND last_event_seq=3")
        one(db, "kickside_upload_artifacts WHERE artifact_id='artifact-1' AND upload_id='upload-done' AND blob_id='blob-1'")
        one(db, "kickside_upload_artifact_blobs WHERE blob_id='blob-1' AND checksum='sum-1'")
        one(db, "kickside_upload_chunks WHERE chunk_id='chunk-1' AND artifact_id='artifact-1' AND content='stored words'")
    end,
    upgraded = function(db)
        local kind = tostring(db:type())
        local statement = kind == "db.sql.postgres"
            and "SELECT COUNT(*) AS n FROM pg_indexes WHERE schemaname=current_schema() AND tablename='kickside_uploads' AND indexname='idx_upload_checkpoint_candidates'"
            or "SELECT COUNT(*) AS n FROM sqlite_schema WHERE type='index' AND name='idx_upload_checkpoint_candidates'"
        one(db, "(" .. statement .. ") AS idx WHERE idx.n=1")
    end,
}
