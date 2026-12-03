local trim = require("text_trim").trim
local component = require("component")
local artifact_parts_repo = require("artifact_parts_repo")
local contract = require("contract")
local security = require("security")
local errors = require("errors")
local upload_query_repo = require("upload_query_repo")
local engines = require("engines")
local thread_ingest = require("thread_ingest")
local thread_ingest_base = require("thread_ingest_base")
local kb_access = require("kb_access")
local upload_links = require("upload_link_repo")

-- Shared "ingest an upload into a KB" core. One path turns a processed upload
-- (its primary artifact + original-file provenance) into a KB content event,
-- reused by the upload pipeline callback (on_upload_complete, a fresh upload),
-- the ingest-upload endpoint (re-ingesting an existing upload the user picked),
-- and the agent EmbedToKB tool (ingesting a file the user dropped into chat).
-- Callers authorize WRITE access and resolve the upload's file facts; this only
-- reads the already-processed content and queues it.
local M = {}

local function typed(kind: any, message: string): any
    return errors.new({ message = message, kind = kind })
end

local function first_value(...): any
    for i = 1, select("#", ...) do
        local value = select(i, ...)
        if value ~= nil and not (type(value) == "string" and value == "") then return value end
    end
    return nil
end

local function url_external_id(source_url: any): string?
    if source_url == nil or source_url == "" then return nil end
    return "url:" .. tostring(source_url)
end

local function put_if_present(target: { [string]: any }, key: string, value: any): ()
    if value == nil then return end
    if type(value) == "string" and value == "" then return end
    target[key] = value
end

local TEXT_CONTENT_TYPES: { [string]: boolean } = {
    ["application/json"] = true, ["application/xml"] = true,
    ["application/javascript"] = true, ["application/sql"] = true,
}

local function is_text_content(content_type: string): boolean
    local base = trim(content_type:lower():match("^[^;]+"))
    if base:sub(1, 5) == "text/" then return true end
    if base:sub(1, 12) == "application/" and (base:match(".+%+json$") or base:match(".+%+xml$")) then return true end
    return TEXT_CONTENT_TYPES[base] == true
end

local function put_default(target: { [string]: any }, key: string, value: any): ()
    if target[key] == nil or (type(target[key]) == "string" and target[key] == "") then target[key] = value end
end

local function shallow_copy(input: any): { [string]: any }
    local out: { [string]: any } = {}
    if type(input) == "table" then
        for key, value in pairs(input) do out[key] = value end
    end
    return out
end

local function actor_id(): string?
    local actor = security.actor()
    if not actor then return nil end
    local id = actor:id()
    return type(id) == "string" and id ~= "" and id or nil
end

-- A pending relation means no durable publication exists yet, so it can be
-- released on an ordinary engine refusal or an explicit no-publication result.
-- A published relation is never released: it is the deletion proof.
local function release_pending_link(link: any, upload_id: string, owner_id: string?): any?
    if type(link) ~= "table" or type(link.link_id) ~= "string" or not owner_id then return nil end
    local _, release_err = upload_links.release(link.link_id, upload_id, owner_id)
    return release_err
end

local PRIVATE_UPLOAD_LOCATOR_KEYS = {
    storage_id = true,
    storage_path = true,
    original_storage_id = true,
    original_storage_path = true,
}

local function strip_upload_locators(target: any): ()
    if type(target) ~= "table" then return end
    for key in pairs(PRIVATE_UPLOAD_LOCATOR_KEYS) do
        target[key] = nil
    end
end

local function archive_child_ids(upload_id: string, file: any): { string }?
    local meta = type(file) == "table" and type(file.metadata) == "table" and file.metadata or {}
    local raw = type(meta) == "table" and meta.child_upload_ids or nil

    if type(raw) ~= "table" then
        local rec, rec_err = upload_query_repo.get(upload_id)
        if rec_err or not rec then return nil end
        meta = type(rec.metadata) == "table" and rec.metadata or {}
        raw = meta.child_upload_ids
    end

    if type(raw) ~= "table" then return nil end

    local ids: { string } = {}
    local seen: { [string]: boolean } = {}
    for _, value in ipairs(raw :: { any }) do
        if type(value) == "string" and value ~= "" and not seen[value] then
            seen[value] = true
            ids[#ids + 1] = value
        end
    end
    if #ids == 0 then return nil end
    return ids
end

local function upload_file_record(upload_id: string): (any, string?)
    local rec, err = upload_query_repo.get(upload_id)
    if err or not rec then return nil, tostring(err or "upload not found") end
    return {
        mime_type = rec.mime_type,
        size = rec.size,
        metadata = rec.metadata,
    }, nil
end

local function read_upload_content(upload_id: string): (any?, any)
    local actor = security.actor()
    local scope = security.scope()
    if not actor or not scope then return nil, typed(errors.UNAUTHENTICATED, "authentication required") end

    local content_contract, contract_err = contract.get("kickside.contract:content_provider")
    if contract_err or not content_contract then
        return nil, typed(errors.UNAVAILABLE, "content provider unavailable: " .. tostring(contract_err or "not found"))
    end

    local provider, open_err = (content_contract :: any)
        :with_actor(actor)
        :with_scope(scope)
        :with_context({ upload_id = upload_id })
        :open("kickside.uploads:content_provider")
    if open_err or not provider then
        return nil, typed(errors.UNAVAILABLE, "upload content unavailable: " .. tostring(open_err or "not found"))
    end

    local content, content_err = provider:get_content({})
    if content_err then return nil, content_err end
    if not content then
        return nil, typed(errors.INVALID, "failed to get primary upload artifact")
    end
    if content.success == false then
        return nil, content.error or typed(errors.INVALID, "failed to get primary upload artifact")
    end
    return content, nil
end

local ingest_impl

local function ensure_kb_exists(kb_id: string): (any, any?)
    local missing = errors.new({ kind = errors.NOT_FOUND, message = "knowledge base not found", retryable = false,
        details = { code = "knowledge_base_not_found" } })
    local comp, comp_err = kb_access.get(kb_id, component.ACCESS.READ, missing)
    if comp_err then return comp_err end
    if not comp.impl_id then return missing end
    return nil, comp
end

local function ingest_archive_children(kb_id: string, upload_id: string, file: any, seen: { [string]: boolean }, reingest_key: string?): (any, any)
    local child_ids = archive_child_ids(upload_id, file)
    if not child_ids then return nil, nil end

    local results: { any } = {}
    local queued = 0
    local first_err: string? = nil
    for _, child_id in ipairs(child_ids) do
        local child_file, rec_err = upload_file_record(child_id)
        if rec_err or not child_file then
            first_err = first_err or rec_err or "upload not found"
            results[#results + 1] = { upload_id = child_id, success = false, error = rec_err or "upload not found" }
        else
            local result, ingest_err = ingest_impl(kb_id, child_id, child_file, seen, reingest_key)
            if ingest_err or not result then
                first_err = first_err or tostring(ingest_err)
                results[#results + 1] = { upload_id = child_id, success = false, error = tostring(ingest_err) }
            else
                queued = queued + 1
                results[#results + 1] = {
                    upload_id = child_id,
                    success = true,
                    external_id = result.external_id,
                    thread_id = result.thread_id,
                    projection_id = result.projection_id,
                    run_id = result.run_id,
                }
            end
        end
    end

    if queued == 0 then
        local err = "archive has no processed members to ingest"
        if first_err and first_err ~= "" then err = err .. ": " .. tostring(first_err) end
        return nil, err
    end

    return {
        success = true,
        archive = true,
        upload_id = upload_id,
        queued = queued,
        total = #child_ids,
        results = results,
        external_id = "upload:" .. upload_id,
    }, nil
end

-- doc2md extracts source images into image artifacts (kind=image,
-- role=extracted-image) parented to the upload. Carry a reference to each on the
-- content event so the materializer can fetch the bytes from the upload artifact
-- store and embed them as image nodes. The materializer's embed_images gate
-- decides whether these references are materialized; off by default they are
-- ignored (only artifacts are stored).
local function image_artifact_refs(upload_id: string): {any}?
    local artifacts, list_err = artifact_parts_repo.list_artifacts(upload_id)
    if list_err or type(artifacts) ~= "table" then return nil end
    local refs: { { [string]: any } } = {}
    for _, artifact in ipairs(artifacts) do
        local kind = type(artifact.kind) == "string" and artifact.kind or ""
        local role = type(artifact.role) == "string" and artifact.role or ""
        local mime = type(artifact.mime_type) == "string" and artifact.mime_type or ""
        local is_image = kind == "image" or role == "extracted-image" or mime:sub(1, 6) == "image/"
        if is_image and type(artifact.artifact_id) == "string" and artifact.artifact_id ~= "" then
            local meta = type(artifact.metadata) == "table" and artifact.metadata or {}
            refs[#refs + 1] = {
                artifact_id = artifact.artifact_id,
                upload_id = upload_id,
                -- Content/blob hash: the upload store refcounts blobs by hash, so
                -- the same bytes (a repeated diagram/logo) share one checksum. The
                -- materializer dedups image nodes on it.
                checksum = type(artifact.checksum) == "string" and artifact.checksum or nil,
                content_type = mime ~= "" and mime or (type(meta.mime_type) == "string" and meta.mime_type or nil),
                name = type(meta.name) == "string" and meta.name or artifact.label,
                -- role distinguishes a rendered page (rasterized from an empty
                -- document) from a doc2md extracted image; the materializer embeds
                -- rendered pages even when embed_images is off, since they carry the
                -- document's only content.
                role = role ~= "" and role or nil,
                source_artifact_id = meta.source_artifact_id,
                markdown_artifact_id = meta.markdown_artifact_id,
                ordinal = artifact.ordinal,
            }
        end
    end
    if #refs == 0 then return nil end
    return refs :: {any}
end

-- ingest(kb_id, upload_id, file) -> (result, err).
-- file (optional) carries caller-side file facts: { mime_type, size, metadata,
-- trace_context }. Upload storage locators never cross into KB events.
function ingest_impl(kb_id: any, upload_id: any, file: any, seen: { [string]: boolean }, reingest_key: string?,
        upload_delivery: any?): (any, any)
    if type(kb_id) ~= "string" or kb_id == "" then return nil, "kb_id is required" end
    if type(upload_id) ~= "string" or upload_id == "" then return nil, "upload_id is required" end
    file = type(file) == "table" and file or {}
    if seen[upload_id] then return nil, "archive recursion cycle at upload " .. upload_id end
    seen[upload_id] = true

    local kb_err, comp = ensure_kb_exists(kb_id)
    if kb_err then return nil, kb_err end

    local primary, content_err = read_upload_content(upload_id)
    if content_err or not primary then
        if upload_delivery or (type(content_err) == "userdata" and content_err:retryable() == true) then
            return nil, content_err or typed(errors.INVALID, "upload has no primary artifact")
        end
        local archive_result, archive_err = ingest_archive_children(kb_id, upload_id, file, seen, reingest_key)
        if archive_result or archive_err then return archive_result, archive_err end

        return nil, content_err or typed(errors.INVALID, "failed to get upload content")
    end

    local content = primary.content or ""
    local artifact = primary.artifact or { artifact_id = primary.artifact_id, checksum = primary.checksum }
    local description = primary.content_description
    local content_type = description and description.mime_type or primary.content_type or primary.mime_type or "text/plain"
    local text_available = description and description.text_available
    -- The published content provider contract also permits MIME-only responses.
    if text_available == nil then text_available = is_text_content(content_type) end
    if content == "" or not text_available then
        local engine, engine_err = engines.by_impl(comp.impl_id)
        if engine_err then return nil, engine_err end
        if not engine or not engine.accepts_files then
            if content == "" then
                return nil, typed(errors.INVALID, "primary upload artifact is empty")
            end
            return nil, typed(errors.INVALID,
                "cannot ingest " .. tostring(content_type) .. " as document content: no text was extracted from this upload")
        end
        content = nil
    end
    local metadata = shallow_copy(primary.metadata)
    strip_upload_locators(metadata)
    -- This internal field is installed only after Uploads has accepted the
    -- source relation. Never forward a caller- or artifact-supplied proof.
    metadata.upload_link_id = nil
    metadata.upload_id = upload_id
    metadata.artifact_id = artifact.artifact_id
    put_default(metadata, "source", "upload")

    local image_refs = image_artifact_refs(upload_id)
    if image_refs then metadata.image_artifacts = image_refs end

    local upload_meta = type(file.metadata) == "table" and file.metadata or {}
    local filename = first_value(metadata.filename, upload_meta.filename)
    local original_filename = first_value(metadata.original_filename, upload_meta.filename, filename)

    put_if_present(metadata, "filename", filename)
    put_if_present(metadata, "source_url", first_value(metadata.source_url, upload_meta.source_url))
    put_if_present(metadata, "source_mime", first_value(metadata.source_mime, content_type))
    put_if_present(metadata, "original_mime_type", first_value(metadata.original_mime_type, file.mime_type))
    put_if_present(metadata, "original_filename", original_filename)
    put_if_present(metadata, "original_upload_id", first_value(metadata.original_upload_id, upload_id))
    put_if_present(metadata, "original_size", first_value(metadata.original_size, file.size))
    put_if_present(metadata, "relative_path", first_value(metadata.relative_path, upload_meta.relative_path))

    local source_ref = shallow_copy(metadata.source_ref)
    strip_upload_locators(source_ref)
    put_default(source_ref, "kind", "upload")
    put_default(source_ref, "origin", "api.ingest_upload")
    source_ref.upload_id = upload_id
    source_ref.artifact_id = artifact.artifact_id
    put_default(source_ref, "filename", metadata.filename)
    put_default(source_ref, "original_filename", metadata.original_filename)
    put_default(source_ref, "source_url", metadata.source_url)
    put_default(source_ref, "content_type", content_type)

    local external_id = upload_delivery and upload_delivery.external_id or first_value(
        metadata.external_id,
        source_ref.external_id,
        url_external_id(metadata.source_url),
        "upload:" .. upload_id
    )
    local external_version = upload_delivery and upload_delivery.external_version
        or first_value(metadata.external_version, source_ref.external_version)
    if upload_delivery then put_if_present(metadata, "source_version", upload_delivery.source_version) end
    if content == nil then put_default(metadata, "content_hash", artifact.checksum) end
    metadata.external_id = external_id
    source_ref.external_id = external_id
    put_if_present(metadata, "external_version", external_version)
    put_if_present(source_ref, "external_version", external_version)

    local params = {
        content = content,
        content_type = content_type,
        metadata = metadata,
        title = metadata.filename,
        external_id = external_id,
        external_version = external_version,
        source_ref = source_ref,
        trace_context = file.trace_context,
    }
    -- Match the canonical producer's implicit version before reserving. The
    -- engine receives the opaque relation in metadata and append_content
    -- revalidates every coordinate before it uses the stored CAS head.
    external_version = thread_ingest_base.external_version_for(params, metadata, content)
    params.external_version = external_version
    metadata.external_version = external_version
    source_ref.external_version = external_version
    local upload_link = nil
    local upload_owner_id = actor_id()
    if not reingest_key then
        local expected_head = upload_delivery and upload_delivery.expected_head or nil
        local link_err
        upload_link, link_err = thread_ingest.reserve_upload_link(kb_id, params, upload_id, expected_head)
        if link_err or not upload_link then return nil, link_err or typed(errors.UNAVAILABLE, "failed to reserve upload publication") end
        metadata.upload_link_id = upload_link.link_id
    end
    if upload_delivery then
        local queued, append_err, publication = thread_ingest.append_content(kb_id, params, nil, upload_delivery.expected_head)
        -- Only the canonical producer's explicit rollback outcome can release
        -- this reservation. Transport/commit errors and post-commit
        -- acknowledgement failures retain the relation as deletion proof.
        if append_err and publication == "not_published" then
            local release_err = release_pending_link(upload_link, upload_id, upload_owner_id)
            if release_err then return nil, release_err end
        end
        return queued, append_err
    end
    if reingest_key then
        local queued, err = thread_ingest.append_content(kb_id, params, reingest_key)
        if err or not queued then return nil, err end
        local append = queued.append
        local event = append and append.events and append.events[1]
        if not event or not event.event_id then
            return nil, typed(errors.INTERNAL, "Re-ingest returned no durable event receipt")
        end
        queued.success = true
        queued.event_id = event.event_id
        queued.duplicate = append.duplicates == 1
        return queued, nil
    end

    local engine, open_err = component.open(kb_id, component.ACCESS.WRITE, "kickside.contract:embeddable")
    if open_err then
        local release_err = release_pending_link(upload_link, upload_id, upload_owner_id)
        return nil, release_err or open_err
    end
    if not engine then
        local release_err = release_pending_link(upload_link, upload_id, upload_owner_id)
        return nil, release_err or errors.new({ message = "knowledge base has no embeddable engine binding", kind = errors.INTERNAL })
    end
    local result, ingest_err = engine:embed_content(params)
    if ingest_err or not result or result.success ~= true then
        ingest_err = ingest_err or (result and result.error)
        -- Only an explicit producer rollback outcome is safe to release. A
        -- raw contract error, an unmarked negative result, or a canonical
        -- committed/unknown outcome may follow a durable source append.
        local publication = type(result) == "table" and result.publication or nil
        local known_not_published = publication == "not_published"
        if known_not_published then
            local release_err = release_pending_link(upload_link, upload_id, upload_owner_id)
            if release_err then return nil, release_err end
        end
        return nil, "failed to queue upload artifact: " .. tostring(ingest_err)
    end

    -- An engine either appends through thread_ingest (which marks this proof
    -- published) or explicitly declares that it accepted work without creating
    -- a Knowledge publication. Silent success would otherwise leak a pending
    -- relation and make future upload deletion ambiguous.
    if upload_link then
        local observed, observed_err = upload_links.get_for_publish(upload_link.link_id, upload_id, upload_owner_id,
            "knowledge.content", kb_id, external_id, external_version)
        if observed_err or not observed then return nil, observed_err or typed(errors.CONFLICT, "upload publication was fenced") end
        if observed.state == "published" then
            -- Canonical append_content acknowledged the exact relation.
        elseif result.publication == "not_published" then
            local release_err = release_pending_link(upload_link, upload_id, upload_owner_id)
            if release_err then return nil, release_err end
            result.publication = nil
        else
            local release_err = release_pending_link(upload_link, upload_id, upload_owner_id)
            if release_err then return nil, release_err end
            return nil, typed(errors.INVALID,
                "embeddable engine accepted an upload without publishing or declaring publication=not_published")
        end
    end

    return result, nil
end

function M.ingest(kb_id: any, upload_id: any, file: any, reingest_key: string?): (any, any)
    return ingest_impl(kb_id, upload_id, file, {}, reingest_key)
end

function M.ingest_delivery(kb_id: string, upload: any, delivery: any): (any?, any?)
    return ingest_impl(kb_id, upload.uuid, upload, {}, nil, delivery)
end

return M
