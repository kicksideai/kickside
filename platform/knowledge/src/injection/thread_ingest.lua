-- Canonical KB injection thread API.
local base = require("thread_ingest_base")
local reingest = require("thread_ingest_reingest")
local util = require("util")
local status = require("thread_ingest_status")
local uuid = require("uuid")
local json = require("json")
local component = require("component")
local security = require("security")
local contract = require("contract")
local engines = require("engines")
local upload_links = require("upload_link_repo")
local M = {
    EVENT_CONTENT_UPSERTED = base.EVENT_CONTENT_UPSERTED,
    EVENT_CONTENT_DELETED = base.EVENT_CONTENT_DELETED,
    EVENT_DELIVERY_CLAIMED = base.EVENT_DELIVERY_CLAIMED,
    EVENT_GRAPH_CHANGED = base.EVENT_GRAPH_CHANGED,
}
local THREAD_CLASS = base.THREAD_CLASS
local KB_STORE_CONTRACT = base.KB_STORE_CONTRACT
local EXTERNAL_SOURCE = base.EXTERNAL_SOURCE
local UPLOAD_INTENT_SOURCE = base.UPLOAD_INTENT_SOURCE
local GRAPH_EXTERNAL_SOURCE = base.GRAPH_EXTERNAL_SOURCE
local SOURCE_PROJECTION_KIND = base.SOURCE_PROJECTION_KIND
local SOURCE_PROJECTION_KEY = base.SOURCE_PROJECTION_KEY
local SOURCE_CURSOR_KEY = base.SOURCE_CURSOR_KEY
local trim = base.trim
local shallow_copy = base.shallow_copy
local strip_private_upload_locators = base.strip_private_upload_locators
local decode_object = base.decode_object
local execution_scope = base.execution_scope
local current_executor = base.current_executor
local current_component_service = base.current_component_service
local call_threads = base.call_threads
local validate_kb_access = base.validate_kb_access
local current_actor_id = base.current_actor_id
local content_sha = base.content_sha
local source_input = base.source_input
local context_digest = base.context_digest
local natural_external_id_for = base.natural_external_id_for
local external_id_for = base.external_id_for
local external_version_for = base.external_version_for
local trace_for = base.trace_for
local put_str = base.put_str
local origin_type_for = base.origin_type_for
local source_ref_for = base.source_ref_for
local find_primary_thread = status.find_primary_thread
local number_or_nil = status.number_or_nil
local lookup_source_projection = status.lookup_source_projection
local source_projection = status.source_projection
local projection_cursor = status.projection_cursor
local status_result = status.status_result
local load_status = status.load_status
local emit_event = status.emit_event

local UPLOAD_LINK_CONSUMER = "knowledge.content"
-- This is deliberately one fence per Knowledge thread, not one subject per
-- upload. Tombstones advance it; direct sources only check it. That fences an
-- in-flight linked source against its deletion without serializing normal
-- uploads, and lets the engine's digest/treatment proceed independently. Subject
-- rows live with their KB, so this cannot accumulate per-upload state.
local UPLOAD_LINK_SUBJECT = "knowledge.upload-publication"

-- Reserve the Uploads-owned proof before an engine receives an upload source.
-- Automation delivery keeps its sequence-derived head guard. Direct uploads
-- use the bounded publication subject version: unrelated thread events cannot
-- invalidate work, while a concurrent tombstone still makes the source CAS
-- fail. This is intentionally not exposed as a general linking API: all
-- document coordinates come from the producer parameters.
function M.reserve_upload_link(kb_id: string, params: any, upload_id: string, expected_head: integer?): (any?, any?)
    kb_id = trim(kb_id)
    if kb_id == "" then return nil, "kb_id is required" end
    if trim(upload_id) == "" then return nil, "upload_id is required" end
    params = type(params) == "table" and params or {}
    local access_err, kb = validate_kb_access(kb_id, component.ACCESS.WRITE)
    if access_err or not kb then return nil, access_err end
    local owner_id = current_actor_id()
    if not owner_id then return nil, errors.new({kind = errors.PERMISSION_DENIED,
        retryable = false, message = "upload publication requires its original owner"}) end
    local metadata = type(params.metadata) == "table" and params.metadata or {}
    local external_id = external_id_for(params, metadata)
    local external_version = external_version_for(params, metadata, params.content)
    local head = expected_head
    local subject_version = nil
    if head == nil then
        local exec, exec_err = current_executor()
        if exec_err or not exec then return nil, exec_err end
        local thread, thread_err = call_threads(exec, "find", {
            thread_id = kb_id, subject = UPLOAD_LINK_SUBJECT,
        })
        if thread_err then return nil, thread_err end
        subject_version = thread and math.tointeger(thread.subject_version) or nil
    end
    if (head == nil and subject_version == nil) then return nil, errors.new({kind = errors.NOT_FOUND, retryable = false,
        message = "upload publication has no Knowledge thread"}) end
    return upload_links.reserve(upload_id, owner_id, UPLOAD_LINK_CONSUMER, kb_id,
        external_id, external_version, head, subject_version)
end

function M.request_digest(kb_id: string): (any?, any?)
    local access_err = validate_kb_access(kb_id, component.ACCESS.WRITE)
    if access_err then return nil, access_err end
    local exec, exec_err = current_executor()
    if exec_err or not exec then return nil, exec_err end
    return emit_event(exec, kb_id, {
        type = "kickside.knowledge.events:digest.requested",
        body = { kb_id = kb_id, user_id = current_actor_id(), reason = "config_changed" },
    })
end

-- The claim is keyed only by the delivery key, so it also catches attempts to
-- reuse one key for a different external_id on the same KB. The content event
-- remains keyed by document identity for reconciliation. A claim without a
-- content event is safe to resume with the same immutable payload.
function M.claim_delivery(kb_id: string, delivery_key: string, content: string, sink_write: any,
        resume_effect: boolean?, upload_document: string?): (boolean, any?, any?)
    local access_err = validate_kb_access(kb_id, component.ACCESS.WRITE)
    if access_err then return false, access_err end
    local exec, exec_err = current_executor()
    if exec_err or not exec then return false, exec_err end
    local external_id = base.delivery_version(delivery_key)
    local query = { thread_id = kb_id, event_type = M.EVENT_DELIVERY_CLAIMED,
        external_source = EXTERNAL_SOURCE, external_id = external_id, external_version = "1" }
    local function existing_claim(): (any?, any?)
        local found, err = exec:find_event_by_external(query)
        if err then return nil, err end
        return type(found) == "table" and found.event or nil, nil
    end
    local function matches(event: any): (boolean?, any?)
        local body, decode_err = decode_object(event.body or event.body_json)
        if decode_err then return nil, decode_err end
        return body.content == content and util.same_value(body.sink_write, sink_write)
    end
    local function check_claim(event: any): (boolean, any?, any?)
        local same, match_err = matches(event)
        if match_err then return false, match_err end
        if same then return true, nil, event end
        return false, errors.new({ message = "idempotency key already used for a different write",
            kind = errors.CONFLICT, retryable = false })
    end
    local previous, lookup_err = existing_claim()
    if lookup_err then return false, lookup_err end
    if previous then return check_claim(previous) end
    if resume_effect then
        return false, errors.new({ message = "Upload delivery claim is no longer retained",
            kind = errors.NOT_FOUND, retryable = false })
    end
    local claim_event = {
        type = M.EVENT_DELIVERY_CLAIMED, role = "system",
        body = { kb_id = kb_id, content = content, sink_write = sink_write },
        external = { external_source = EXTERNAL_SOURCE, external_id = external_id, external_version = "1" },
    }
    local append_err
    if upload_document then
        local thread, thread_err = find_primary_thread(exec, kb_id)
        if thread_err then return false, thread_err end
        local head = thread and math.tointeger(thread.event_count) or nil
        if not head then
            return false, errors.new({message = "Upload delivery has no Knowledge thread", kind = errors.NOT_FOUND})
        end
        -- The claim identifies an immutable delivery. The second event gives
        -- the stable document an indexed latest admitted upload. Publish both
        -- atomically so a same-key race cannot create a different intent.
        previous, lookup_err = existing_claim()
        if lookup_err then return false, lookup_err end
        if previous then return check_claim(previous) end
        local published, publish_err = exec:find_event_by_external({
            thread_id = kb_id, event_type = M.EVENT_CONTENT_UPSERTED, external_source = EXTERNAL_SOURCE,
            external_id = upload_document, external_version = base.delivery_version(delivery_key),
        })
        if publish_err then return false, publish_err end
        if published and published.event then
            return false, errors.new({message = "Previously published upload delivery claim is no longer retained",
                kind = errors.NOT_FOUND, retryable = false})
        end
        local intent = {
            type = M.EVENT_DELIVERY_CLAIMED, role = "system", body = claim_event.body,
            external = {external_source = UPLOAD_INTENT_SOURCE, external_id = upload_document, external_version = delivery_key},
        }
        _, append_err = call_threads(exec, "append_events", {
            thread_id = kb_id, events = {claim_event, intent}, expect = {head = head},
        })
    else
        _, append_err = emit_event(exec, kb_id, claim_event)
    end
    if append_err then return false, append_err end
    local claimed, claim_err = existing_claim()
    if claim_err then return false, claim_err end
    if claimed then return check_claim(claimed) end
    return false, errors.new({ message = "idempotency key already used for a different write",
        kind = errors.CONFLICT, retryable = false })
end

function M.latest_upload_intent(exec: any, kb_id: string, document: string): (any?, any?)
    local answer, err = exec:find_event_by_external({
        thread_id = kb_id, event_type = M.EVENT_DELIVERY_CLAIMED, external_source = UPLOAD_INTENT_SOURCE,
        external_id = document, latest = true,
    })
    return answer and answer.event, err
end

-- A writable delivery key names one immutable request, independently of the
-- external_id that names the document across legitimate refreshes.
function M.check_delivery(kb_id: string, external_id: string, delivery_key: string, content: string, sink_write: any): (boolean, any?)
    local exec, exec_err = current_executor()
    if exec_err or not exec then return false, exec_err end
    local found, find_err = exec:find_event_by_external({
        thread_id = kb_id, event_type = M.EVENT_CONTENT_UPSERTED,
        external_source = EXTERNAL_SOURCE, external_id = external_id,
        external_version = base.delivery_version(delivery_key),
    })
    if find_err then return false, find_err end
    local event = type(found) == "table" and found.event or nil
    if not event then return false, nil end
    local body, body_err = decode_object(event.body or event.body_json)
    if body_err then return false, body_err end
    local metadata, metadata_err = decode_object(body.metadata == nil and {} or body.metadata)
    if metadata_err then return false, metadata_err end
    local same_content = body.content == content
    if body.content == nil and body.content_omitted == true then
        same_content = body.content_bytes == #content and body.content_sha256 == content_sha(content)
    end
    if not same_content or not util.same_value(metadata.sink_write, sink_write) then
        return false, errors.new({ message = "idempotency key already used for a different write", kind = errors.CONFLICT, retryable = false })
    end
    return true, nil
end

-- ─── public API ──────────────────────────────────────────────────────────

function M.thread_id_for(kb_id)
    kb_id = trim(kb_id)
    if kb_id == "" then return nil, "kb_id is required" end
    -- The KB primary thread is addressed by the component id itself.
    return kb_id, nil
end

function M.status(kb_id, opts)
    kb_id = trim(kb_id)
    if kb_id == "" then return nil, "kb_id is required" end
    local access_err, kb = validate_kb_access(kb_id, component.ACCESS.READ)
    if access_err then return nil, access_err end
    local exec, exec_err = current_executor()
    if exec_err or not exec then return nil, exec_err end
    return load_status(exec, kb_id, kb.impl_id)
end

-- The Core lookup checks the caller's READ access on the KB primary thread.
-- Report the source work count and whether its active cursor hit a retryable
-- failure without disclosing the underlying error to callers rendering progress.
function M.pending_source(kb_id: string, impl_id: string): (any?, any?)
    local exec, exec_err = current_executor()
    if not exec then return nil, exec_err end
    local source, read_err = status.lookup_source_projection(exec, kb_id, impl_id, true)
    local pending = source and source.pending_source
    if type(pending) ~= "table" then return nil, read_err end
    return {
        count = pending.count,
        truncated = pending.truncated,
        status = source.projection.status,
        retrying = source.projection.status == "active" and trim(source.projection.last_error) ~= "",
    }, nil
end

function M.pause(kb_id, opts)
    kb_id = trim(kb_id)
    if kb_id == "" then return nil, "kb_id is required" end
    local access_err, kb = validate_kb_access(kb_id, component.ACCESS.WRITE)
    if access_err then return nil, access_err end

    local exec, exec_err = current_executor()
    if exec_err or not exec then return nil, exec_err end
    local injection_status, status_err = load_status(exec, kb_id, kb.impl_id)
    if status_err then return nil, status_err end
    if not injection_status or not injection_status.cursor_id then
        return nil, "knowledge injection cursor is not configured"
    end

    local _, pause_err = call_threads(exec, "pause_projection", {
        thread_id = kb_id,
        cursor_id = injection_status.cursor_id,
    })
    if pause_err then return nil, pause_err end
    return load_status(exec, kb_id, kb.impl_id)
end

function M.resume(kb_id, opts)
    kb_id = trim(kb_id)
    if kb_id == "" then return nil, "kb_id is required" end
    local access_err, kb = validate_kb_access(kb_id, component.ACCESS.WRITE)
    if access_err then return nil, access_err end

    local exec, exec_err = current_executor()
    if exec_err or not exec then return nil, exec_err end
    local injection_status, status_err = load_status(exec, kb_id, kb.impl_id)
    if status_err then return nil, status_err end
    if not injection_status or not injection_status.cursor_id then
        return nil, "knowledge injection cursor is not configured"
    end

    local _, resume_err = call_threads(exec, "resume_projection", {
        thread_id = kb_id,
        cursor_id = injection_status.cursor_id,
    })
    if resume_err then return nil, resume_err end
    return load_status(exec, kb_id, kb.impl_id)
end

-- configure updates the KB's per-KB materialization config, which lives on the KB
-- STORE row and is read by the source worker at runtime (materialization_options).
-- Projection cursors are declared, not tuned here.
function M.configure(kb_id, opts)
    kb_id = trim(kb_id)
    if kb_id == "" then return nil, "kb_id is required" end
    opts = type(opts) == "table" and opts or {}
    local access_err, kb = validate_kb_access(kb_id, component.ACCESS.WRITE)
    if access_err then return nil, access_err end

    local config = type(opts.config) == "table" and opts.config or nil
    if config then
        local actor = security.actor()
        local scope = security.scope()
        if not actor or not scope then return nil, "security actor and scope are required" end
        local svc, get_err = contract.get(KB_STORE_CONTRACT)
        if get_err or not svc then return nil, "kb_store unavailable: " .. tostring(get_err) end
        local store, open_err = (svc :: any):with_actor(actor):with_scope(scope):open()
        if open_err or not store then return nil, "kb_store open failed: " .. tostring(open_err) end
        local _, update_err = store:update_config({ component_id = kb_id, config = config })
        if update_err then return nil, "update_config: " .. tostring(update_err) end
    end

    local exec, exec_err = current_executor()
    if exec_err or not exec then return nil, exec_err end
    return load_status(exec, kb_id, kb.impl_id)
end

-- Component lifecycle cleanup is already authorized by its owner. It uses the
-- trusted Core purge contract, including when the component is fenced.
function M.purge_thread(kb_id)
    kb_id = trim(kb_id)
    if kb_id == "" then return nil, "kb_id is required" end
    local exec, exec_err = current_executor()
    if exec_err or not exec then return nil, exec_err end
    return call_threads(exec, "purge", { component_id = kb_id })
end

-- delete_thread purges the KB primary thread + its projection cascade. Idempotent;
-- a KB whose thread was never materialized is a no-op.
function M.delete_thread(kb_id)
    kb_id = trim(kb_id)
    if kb_id == "" then return nil, "kb_id is required" end
    local access_err = validate_kb_access(kb_id, component.ACCESS.DELETE)
    if access_err then return nil, access_err end

    local exec, exec_err = current_executor()
    if exec_err or not exec then return nil, exec_err end
    local thread, find_err = find_primary_thread(exec, kb_id)
    if find_err then return nil, find_err end
    if not thread then
        return { success = true, kb_id = kb_id, thread_id = kb_id, exists = false, deleted = false }, nil
    end

    local _, purge_err = M.purge_thread(kb_id)
    if purge_err then return nil, purge_err end
    return { success = true, kb_id = kb_id, thread_id = kb_id, exists = true, deleted = true }, nil
end

function M.control(args)
    args = type(args) == "table" and args or {}
    local action = trim(args.action)
    if action == "" then action = "status" end

    local result, err
    if action == "status" then
        result, err = M.status(args.kb_id or args.id, args)
    elseif action == "pause" then
        result, err = M.pause(args.kb_id or args.id, args)
    elseif action == "resume" then
        result, err = M.resume(args.kb_id or args.id, args)
    elseif action == "configure" then
        result, err = M.configure(args.kb_id or args.id, args)
    elseif action == "delete" or action == "delete_thread" or action == "cleanup" then
        result, err = M.delete_thread(args.kb_id or args.id, args)
    else
        err = "unsupported ingest control action: " .. action
    end

    if err then
        return {
            success = false,
            action = action,
            kb_id = args.kb_id or args.id,
            error = tostring(err),
            kind = type(err) == "userdata" and err:kind() or nil,
            retryable = type(err) == "userdata" and err:retryable() or nil,
            details = type(err) == "userdata" and err:details() or nil,
        }, nil
    end
    if type(result) == "table" then
        result.action = action
    end
    return result, nil
end

-- On failure, the optional third result is `not_published`, `committed`, or
-- `unknown`; embeddable adapters must preserve it for Uploads-linked sources.
function M.append_content(kb_id, params, reingest_key, expect_head)
    kb_id = trim(kb_id)
    if kb_id == "" then return nil, "kb_id is required" end
    params = type(params) == "table" and params or {}

    local content = params.content
    if content ~= nil and type(content) ~= "string" then
        return nil, "content is required"
    end
    local has_text = type(content) == "string" and content ~= ""
    if not has_text and trim(source_input(params, params.metadata).upload_id) == "" then
        return nil, "content is required"
    end

    local metadata = shallow_copy(params.metadata)
    strip_private_upload_locators(metadata)
    metadata.kb_id = kb_id
    metadata.source = trim(metadata.source) ~= "" and metadata.source or "manual"

    local access_err, kb = validate_kb_access(kb_id, component.ACCESS.WRITE)
    if access_err then return nil, access_err end

    if not has_text then
        local engine, engine_err = engines.by_impl(kb.impl_id)
        if engine_err then return nil, engine_err end
        if not engine or not engine.accepts_files then return nil, "content is required" end
        content = nil
    end

    local external_id = external_id_for(params, metadata)
    local external_version = external_version_for(params, metadata, content)
    local upload_link = nil
    local expect_subject = nil
    local supplied_link_id = trim(metadata.upload_link_id)
    if supplied_link_id ~= "" then
        local source = source_input(params, metadata)
        local upload_id = trim(source.upload_id)
        local owner_id = current_actor_id()
        if upload_id == "" or not owner_id or not uuid.validate(supplied_link_id) then
            return nil, errors.new({kind = errors.PERMISSION_DENIED, retryable = false,
                message = "upload link publication proof is invalid"})
        end
        local link_err
        upload_link, link_err = upload_links.get_for_publish(supplied_link_id, upload_id, owner_id,
            UPLOAD_LINK_CONSUMER, kb_id, external_id, external_version)
        if link_err or type(upload_link) ~= "table" then return nil, link_err or "upload link publication proof is invalid" end
        local link_head = math.tointeger(upload_link.expected_head)
        local link_subject_version = math.tointeger(upload_link.expected_subject_version)
        if link_head ~= nil then
            -- The sink rechecks the retained claim, intent and tombstones at
            -- each attempt's head. Use that head for Core's CAS and keep the
            -- reservation's ID as the deletion proof across attempts.
            expect_head = expect_head or link_head
        elseif link_subject_version ~= nil then
            if expect_head ~= nil then
                return nil, errors.new({kind = errors.CONFLICT, retryable = false,
                    message = "upload link publication fence does not match delivery guard"})
            end
            expect_subject = {subject = UPLOAD_LINK_SUBJECT, version = link_subject_version}
        else
            return nil, errors.new({kind = errors.INTERNAL, retryable = false,
                message = "upload link has no publication fence"})
        end
    end
    -- An Uploads-owned relation assigns the durable publication ID. Ordinary
    -- appends retain their existing random ID only when a caller supplied a CAS.
    local publication_id = upload_link and upload_link.link_id or (expect_head ~= nil and uuid.v7() or nil)
    metadata.upload_publication_id = publication_id
    metadata.external_source = EXTERNAL_SOURCE
    metadata.external_id = external_id
    metadata.external_version = external_version
    if has_text then
        metadata.content_hash = trim(metadata.content_hash) ~= "" and metadata.content_hash or external_version
    end
    local event_trace, trace_err = trace_for("kb.ingest", kb_id, external_id, params.trace_context)
    if trace_err then return nil, trace_err, "not_published" end

    local actor_id = current_actor_id()
    if actor_id then
        metadata.actor_id = metadata.actor_id or actor_id
    end

    local exec, exec_err = current_executor()
    if exec_err or not exec then return nil, exec_err, "not_published" end
    local projection, projection_err = source_projection(exec, kb_id, kb.impl_id)
    if projection_err then return nil, projection_err, "not_published" end

    local title = trim(params.title)
    if title == "" then title = trim(metadata.title or metadata.filename or metadata.source_url) end
    local content_type = trim(params.content_type)
    if content_type == "" then content_type = "text/plain" end
    local source_ref, source_ref_err = source_ref_for(params, metadata, content_type, title, external_id, external_version)
    if source_ref_err or not source_ref then return nil, source_ref_err, "not_published" end
    metadata.source_ref = source_ref

    local body = {
        kb_id = kb_id,
        content = content,
        content_type = content_type,
        title = title ~= "" and title or nil,
        metadata = metadata,
        source_ref = source_ref,
        actor_id = actor_id,
    }
    if not has_text then
        body.content = nil
        body.has_text = false
    end
    local event = {
        id = publication_id,
        type = M.EVENT_CONTENT_UPSERTED,
        role = "system",
        body = body,
        external = {
            external_source = EXTERNAL_SOURCE,
            external_id = external_id,
            external_version = external_version,
        },
        trace_context = event_trace,
    }
    local function append(): (any?, any?)
        if expect_subject then
            return call_threads(exec, "append_event", {thread_id = kb_id, event = event, expect = expect_subject})
        elseif expect_head ~= nil then
            return call_threads(exec, "append_event", {thread_id = kb_id, event = event, expect = {head = expect_head}})
        end
        return emit_event(exec, kb_id, event)
    end
    local appended, append_err
    if reingest_key then
        appended, append_err = reingest.append(exec, kb_id, event, reingest_key)
    else
        appended, append_err = append()
    end
    -- Preserve every previously accepted inline event. Core owns the row limit:
    -- only its typed, rolled-back size refusal permits an artifact-only retry.
    -- Infrastructure/access errors must never change the stored representation.
    if not reingest_key and has_text and append_err and errors.is(append_err, errors.INVALID)
        and trim(source_ref.upload_id) ~= "" and trim(source_ref.artifact_id) ~= "" then
        local details = (append_err :: error):details()
        if type(details) == "table" and details.reason == "row_too_large"
            and details.operation == "append_events" and details.scope == kb_id then
            body.content = nil
            body.content_omitted = true
            body.content_bytes = #content
            body.content_sha256 = content_sha(content)
            if not body.content_sha256 then return nil, "failed to hash omitted artifact content", "not_published" end
            appended, append_err = append()
        end
    end
    if append_err then
        -- An engine adapter must distinguish a refusal that Core proves was
        -- rolled back from an unavailable append whose commit is unknowable.
        -- The latter keeps the Uploads relation as the deletion proof.
        local outcome = (errors.is(append_err, errors.CONFLICT) or errors.is(append_err, errors.INVALID))
            and "not_published" or "unknown"
        return nil, append_err, outcome
    end

    if upload_link then
        local receipt = appended and appended.events and appended.events[1]
        if not receipt or receipt.event_id ~= upload_link.link_id then
            return nil, errors.new({kind = errors.CONFLICT, retryable = false,
                message = "append did not confirm the reserved upload publication"}), "unknown"
        end
        local acknowledged, acknowledge_err = upload_links.mark_published(upload_link.link_id,
            upload_link.upload_id, current_actor_id())
        if acknowledge_err or not acknowledged then
            -- The source event is already durable. The pending relation must
            -- survive this acknowledgement failure so deletion can tombstone
            -- the exact publication.
            return nil, acknowledge_err or errors.new({kind = errors.UNAVAILABLE, retryable = true,
                message = "upload publication committed but its delete proof was not acknowledged"}), "committed"
        end
    end

    local cursor = projection_cursor(projection)
    return {
        success = true,
        status = "queued",
        kb_id = kb_id,
        thread_id = kb_id,
        projection_id = projection and projection.projection_id,
        cursor_id = cursor and cursor.cursor_id,
        external_source = EXTERNAL_SOURCE,
        external_id = external_id,
        external_version = external_version,
        source_ref = source_ref,
        trace_context = event_trace,
        append = appended,
    }, nil
end

function M.delete_content(kb_id, params, expect_head: integer?, expected_publication_id: string?)
    kb_id = trim(kb_id)
    if kb_id == "" then return nil, "kb_id is required" end
    params = type(params) == "table" and params or {}

    local metadata = shallow_copy(params.metadata)
    strip_private_upload_locators(metadata)
    metadata.kb_id = kb_id
    metadata.source = trim(metadata.source) ~= "" and metadata.source or "manual"

    local access_err, kb = validate_kb_access(kb_id, component.ACCESS.WRITE)
    if access_err then return nil, access_err end

    local node_id = metadata.node_id
    if node_id ~= nil and (type(node_id) ~= "string" or not uuid.validate(node_id)) then
        return nil, "invalid selected document node ID"
    end
    local external_id = natural_external_id_for(params, metadata) or node_id
    if not external_id or external_id == "" then
        return nil, "external_id, upload_id, source_url, or reference source_ref is required for delete"
    end
    metadata.external_source = EXTERNAL_SOURCE
    metadata.external_id = external_id
    local event_trace, trace_err = trace_for("kb.delete", kb_id, external_id, params.trace_context)
    if trace_err then return nil, trace_err end
    local actor_id = current_actor_id()
    if actor_id then
        metadata.actor_id = metadata.actor_id or actor_id
    end
    local source = source_input(params, metadata)
    local external_version = trim(params.external_version)
    if external_version == "" then external_version = trim(metadata.external_version) end
    if external_version == "" then external_version = trim(source.external_version) end
    if node_id or external_version == "" then external_version = "delete:" .. uuid.v7() end
    if node_id then metadata.external_version = external_version end
    local source_ref, source_ref_err = source_ref_for(params, metadata, nil, nil, external_id, external_version)
    if source_ref_err or not source_ref then return nil, source_ref_err end
    metadata.source_ref = source_ref

    local exec, exec_err = current_executor()
    if exec_err or not exec then return nil, exec_err end
    local projection, projection_err = source_projection(exec, kb_id, kb.impl_id)
    if projection_err then return nil, projection_err end
    if node_id and projection.target_kb_ids then
        local has_targets, includes_self = false, false
        for _, id in ipairs(projection.target_kb_ids) do
            local target = trim(tostring(id))
            has_targets = has_targets or target ~= ""
            includes_self = includes_self or target == kb_id
        end
        if has_targets and not includes_self then return nil, "source projection excludes the selected knowledge base" end
    end

    local event = {
        type = M.EVENT_CONTENT_DELETED,
        role = "system",
        body = {
            kb_id = kb_id,
            metadata = metadata,
            source_ref = source_ref,
            actor_id = actor_id,
            expected_publication_id = expected_publication_id,
        },
        external = {
            external_source = expected_publication_id and base.UPLOAD_DELETE_SOURCE or EXTERNAL_SOURCE,
            external_id = external_id,
            external_version = external_version,
        },
        trace_context = event_trace,
    }
    local appended, append_err
    if expect_head ~= nil then
        appended, append_err = call_threads(exec, "append_event", {
            thread_id = kb_id, event = event, expect = {head = expect_head},
        })
    else
        appended, append_err = emit_event(exec, kb_id, event)
    end
    if append_err then return nil, append_err end

    local cursor = projection_cursor(projection)
    return {
        success = true,
        status = "queued",
        kb_id = kb_id,
        thread_id = kb_id,
        projection_id = projection and projection.projection_id,
        cursor_id = cursor and cursor.cursor_id,
        external_source = EXTERNAL_SOURCE,
        external_id = external_id,
        external_version = external_version,
        source_ref = source_ref,
        trace_context = event_trace,
        append = appended,
    }, nil
end

-- Maintenance-only exact upload cleanup. The caller supplies an opaque
-- Uploads link ID; immutable target coordinates are reloaded from the fenced
-- relation so a caller cannot forge a Knowledge deletion target.
function M.delete_fenced_upload_link(link_id: string): (any?, any?)
    local link, link_err = upload_links.get_fenced(link_id, UPLOAD_LINK_CONSUMER)
    if link_err then return nil, link_err end
    if type(link) ~= "table" then
        return nil, errors.new({kind = errors.NOT_FOUND, retryable = false,
            message = "fenced upload link not found"})
    end
    if link.consumer ~= UPLOAD_LINK_CONSUMER then
        return nil, errors.new({kind = errors.PERMISSION_DENIED, retryable = false,
            message = "upload link consumer is not eligible for Knowledge cleanup"})
    end
    local kb_id, external_id, external_version = trim(link.target_id), trim(link.external_id), trim(link.external_version)
    if kb_id == "" or external_id == "" or external_version == "" or not uuid.validate(link.link_id) then
        return nil, errors.new({kind = errors.INVALID, retryable = false,
            message = "fenced upload link is incomplete"})
    end
    local exec, exec_err = current_executor()
    if exec_err or not exec then return nil, exec_err end
    local delete_version = "upload-link:" .. link.link_id
    local source_ref = {kind = "upload", upload_id = link.upload_id, external_source = EXTERNAL_SOURCE,
        external_id = external_id, external_version = external_version}
    local event_body = {kb_id = kb_id, metadata = {kb_id = kb_id, source = "upload.delete",
        upload_id = link.upload_id, upload_link_id = link.link_id, external_source = EXTERNAL_SOURCE,
        external_id = external_id, external_version = delete_version}, source_ref = source_ref,
        actor_id = current_actor_id(), expected_publication_id = link.link_id}
    local args = {thread_id = kb_id, event = {
        type = M.EVENT_CONTENT_DELETED, role = "system",
        -- Direct sources and their tombstones share this bounded lane. The
        -- tombstone intentionally has no version expectation: it either wins
        -- first (making the source stale) or follows the already-published
        -- source. Delivery sources retain their separate head guard.
        subject = math.tointeger(link.expected_subject_version) and UPLOAD_LINK_SUBJECT or nil,
        body = event_body,
        external = {external_source = base.UPLOAD_DELETE_SOURCE, external_id = external_id,
            external_version = delete_version},
    }}
    -- A fenced relation is the sole authority needed here: the link id was the
    -- immutable source publication id, and the external tuple was fixed while
    -- holding the Upload row lock.  Do not read the user-owned KB just to
    -- rediscover that proof.  Besides being cheaper, this remains valid after
    -- the uploader's KB access has been revoked.  The tombstone's external key
    -- makes retries idempotent; expected_publication_id is the downstream CAS
    -- fence, so a replacement is never removed. Do not reuse the pending
    -- source head here: an unrelated append could advance it after fencing and
    -- otherwise strand deletion forever. Core serializes this append against
    -- the source CAS: the tombstone either wins first or follows that source.
    local appended, append_err = call_threads(exec, "append_event", args)
    if append_err then
        -- A missing or fenced deleting thread has no live publication to retain;
        -- teardown removes every row on the thread.
        local details = type(append_err) == "userdata" and (append_err :: error):details() or nil
        local deleting = errors.is(append_err, errors.CONFLICT)
            and type(details) == "table" and details.reason == "thread_deleting"
        if errors.is(append_err, errors.NOT_FOUND) or deleting then
            return {success = true, status = "target_gone"}, nil
        end
        return nil, append_err
    end
    return {success = true, status = "deleted", append = appended}, nil
end

function M.append_graph_change(kb_id, params)
    kb_id = trim(kb_id)
    if kb_id == "" then return nil, "kb_id is required" end
    params = type(params) == "table" and params or {}

    local access_err, kb = validate_kb_access(kb_id, component.ACCESS.WRITE)
    if access_err then return nil, access_err end

    local exec, exec_err = current_executor()
    if exec_err or not exec then return nil, exec_err end
    local _, projection_err = source_projection(exec, kb_id, kb.impl_id)
    if projection_err then return nil, projection_err end

    local actor_id = current_actor_id()
    local reason = trim(params.reason)
    if reason == "" then reason = "graph.changed" end
    local event_id = trim(params.external_id)
    if event_id == "" then event_id = reason .. ":" .. uuid.v7() end
    local event_trace, trace_err = trace_for("kb.graph", kb_id, event_id, params.trace_context)
    if trace_err then return nil, trace_err end

    local body = shallow_copy(params)
    body.kb_id = kb_id
    body.reason = reason
    if actor_id then body.actor_id = actor_id end
    body.trace_context = nil
    body.external_id = nil

    local appended, append_err = emit_event(exec, kb_id, {
        type = M.EVENT_GRAPH_CHANGED,
        role = "system",
        body = body,
        external = {
            external_source = GRAPH_EXTERNAL_SOURCE,
            external_id = event_id,
            external_version = "1",
        },
        trace_context = event_trace,
    })
    if append_err then return nil, append_err end

    return {
        success = true,
        kb_id = kb_id,
        thread_id = kb_id,
        trace_context = event_trace,
        append = appended,
    }, nil
end

return M
