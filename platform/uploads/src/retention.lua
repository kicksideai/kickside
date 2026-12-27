-- The existing core retention tick invokes the uploads owner callback.
local time = require("time")
local contract = require("contract")
local policy = require("uploads_retention_policy")
local read_model_module = require("upload_read_model_retention")
local artifact_cleanup = require("artifact_cleanup_repo")
local relocation_cleanup = require("relocation_cleanup_repo")
local processing_hooks = require("processing_hooks")
local upload_query_repo = require("upload_query_repo")
local resources = require("uploads_resources")
local process_job = require("process_job")
local upload_types = require("upload_types")
local clock = require("clock")
local jobs = require("jobs")
local persisted_json = require("persisted_json")

local M = {}
local PROCESS_JOB = "kickside.uploads.service:process_job_proc"
local MIN_ORPHAN_STORAGE_GRACE_SECONDS = 86400
local orphan_storage_cursor: string? = nil

local function missing(what: string): error
    return (errors.new({ message = "uploads retention " .. what .. " returned no result",
        kind = errors.INTERNAL, retryable = true }) :: error)
end

-- A processing job names the upload it settles.
local function processed_upload(job_id: string): (string?, any?)
    local job, job_err = jobs.get_job(job_id)
    if job_err then return nil, job_err end
    if not job or job.job_type ~= PROCESS_JOB then return nil, nil end
    local payload, payload_err = persisted_json.decode_table(job.payload, "upload job payload")
    if payload_err then return nil, payload_err end
    if type(payload.upload_id) ~= "string" or payload.upload_id == "" then
        return nil, errors.new({ message = "upload job " .. job_id .. " names no upload",
            kind = errors.INVALID, retryable = false })
    end
    return payload.upload_id, nil
end

function M.run(input: table?): any
    local cursor = type(input) == "table" and input.cursor or nil
    local change = type(input) == "table" and input.change or nil
    local released = type(change) == "table" and change.kind == "lease_released"
    local locator = released and change.owner_locator or nil
    -- Upload processing jobs belong to the uploading user.
    if released and (type(locator) ~= "table" or locator.kind ~= "user" or type(change.job_id) ~= "string") then
        return { success = true, deleted = 0, cursor = cursor, needs_continue = cursor ~= nil }
    end
    local upload_id: string? = nil
    if released then
        local job_err
        upload_id, job_err = processed_upload(change.job_id)
        if job_err then return { success = false, error = job_err } end
        if not upload_id then return { success = true, deleted = 0, cursor = cursor, needs_continue = cursor ~= nil } end
    end
    local settings, policy_err = policy.policy()
    if policy_err or not settings then return { success = false, error = policy_err or missing("policy") } end
    local db, db_err = resources.get_db()
    if db_err or not db then return { success = false, error = db_err or missing("database") } end
    local checkpoints, checkpoint_err, next_cursor
    if released then
        checkpoints, checkpoint_err = upload_query_repo.list_checkpoints(1, nil, db, upload_id)
    else
        checkpoints, checkpoint_err, next_cursor =
            upload_query_repo.list_checkpoints(settings.batch_deleted_read_model, cursor, db)
    end
    db:release()
    if checkpoint_err then return { success = false, error = checkpoint_err } end
    local recovery_err = nil
    local blocked = {}
    for _, checkpoint in ipairs(checkpoints) do
        local _, settle_err = process_job.recover(checkpoint)
        if settle_err then
            local component_id = upload_types.component_id_for_owner(checkpoint.actor_id)
            if component_id and type(settle_err) == "userdata" and (settle_err :: error):retryable() == false
                and errors.is(settle_err, errors.NOT_FOUND) then
                blocked[#blocked + 1] = { component_id = component_id, error = settle_err }
            else
                recovery_err = recovery_err or settle_err
            end
        end
    end
    if released then
        if recovery_err then return { success = false, error = recovery_err } end
        return { success = true, deleted = 0, blocked = blocked, cursor = cursor, needs_continue = cursor ~= nil }
    end
    local definition, contract_err = contract.get("kickside.core:threads")
    if contract_err or not definition then
        return { success = false, error = errors.new({ message = "Core threads contract unavailable: "
            .. tostring(contract_err), kind = errors.UNAVAILABLE, retryable = true }) }
    end
    local threads, open_err = (definition :: any):open()
    if open_err or not threads then
        return { success = false, error = errors.new({ message = "Core threads contract open failed: "
            .. tostring(open_err), kind = errors.UNAVAILABLE, retryable = true }) }
    end
    local read_model = read_model_module.new({ core_threads = threads })
    -- Rounding up to a whole second keeps the text comparison in step with the
    -- millisecond deadline of a stored timestamp.
    local cutoff = time.now():add((999 - settings.deleted_read_model_ms) * time.MILLISECOND):utc():format(time.RFC3339)
    local count, prune_err, model_progress = read_model.prune_deleted(cutoff, settings.batch_deleted_read_model)
    if prune_err or count == nil then return { success = false, error = prune_err or missing("prune") } end
    local blob_cutoff = time.now():utc():add(-settings.orphan_blob_ms * time.MILLISECOND):format_rfc3339()
    local blobs, blob_err, blob_progress = artifact_cleanup.prune_orphan_blobs(blob_cutoff, settings.batch_orphan_blob)
    if blob_err or blobs == nil then return { success = false, error = blob_err or missing("blob prune") } end
    local placements, placement_err = processing_hooks.prune(blob_cutoff, settings.batch_orphan_blob)
    if placement_err or placements == nil then return { success = false, error = placement_err or missing("extension prune") } end
    local incomplete_cutoff = time.now():add((999 - settings.incomplete_upload_ms) * time.MILLISECOND):utc():format(time.RFC3339)
    local incomplete, incomplete_err, incomplete_progress =
        read_model.prune_incomplete(incomplete_cutoff, settings.batch_incomplete_upload)
    if incomplete_err or incomplete == nil then return { success = false, error = incomplete_err or missing("incomplete prune") } end
    local relocations, relocation_err, relocation_progress = relocation_cleanup.prune_pending(settings.batch_orphan_blob)
    if relocation_err or relocations == nil then
        return { success = false, error = relocation_err or missing("relocation cleanup") }
    end
    local orphan_grace_seconds = math.max(math.floor(settings.orphan_blob_ms / 1000), MIN_ORPHAN_STORAGE_GRACE_SECONDS)
    local orphan_storage_cutoff_unix = math.floor(time.now():utc():unix()) - orphan_grace_seconds
    local orphan_files, orphan_files_err, orphan_files_progress =
        artifact_cleanup.reconcile_orphan_storage(orphan_storage_cutoff_unix, settings.batch_orphan_blob,
            { cursor = orphan_storage_cursor })
    if orphan_files_err or orphan_files == nil then
        return { success = false, error = orphan_files_err or missing("orphan storage reconcile") }
    end
    orphan_storage_cursor = orphan_files_progress and orphan_files_progress.next_cursor or nil
    if recovery_err then return { success = false, error = recovery_err } end
    local next_at, next_err = read_model.next_deleted_at(cutoff)
    if next_err then return { success = false, error = next_err } end
    local deadline = nil
    if next_at then
        local deleted_at, parse_err = clock.parse(next_at)
        if parse_err then return { success = false, error = parse_err } end
        deadline = math.floor(deleted_at:unix_nano() / 1000000) + settings.deleted_read_model_ms
    end
    local next_incomplete_at, next_inc_err = read_model.next_incomplete_at(incomplete_cutoff)
    if next_inc_err then return { success = false, error = next_inc_err } end
    if next_incomplete_at then
        local created_at, parse_err = clock.parse(next_incomplete_at)
        if parse_err then return { success = false, error = parse_err } end
        local inc_deadline = math.floor(created_at:unix_nano() / 1000000) + settings.incomplete_upload_ms
        deadline = deadline == nil and inc_deadline or math.min(deadline, inc_deadline)
    end
    return { success = true, deleted = (count :: integer) + (incomplete :: integer) + (blobs :: integer) + (orphan_files :: integer),
        blobs_deleted = blobs, placements_deleted = placements, incomplete_deleted = incomplete,
        relocations_flushed = relocations, orphan_files_deleted = orphan_files, blocked = blocked,
        deadline_ms = deadline, cursor = next_cursor, needs_continue = next_cursor ~= nil or model_progress.needs_continue
            or blob_progress.needs_continue or incomplete_progress.needs_continue
            or (relocation_progress and relocation_progress.needs_continue == true)
            or (orphan_files_progress and orphan_files_progress.needs_continue == true) }
end

return M
