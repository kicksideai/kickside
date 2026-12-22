-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- What a source's delete does to the document that holds its identity. Every
-- sink that removes documents asks here first.
local base = require("thread_ingest_base")
local status = require("thread_ingest_status")
local component = require("component")
local funcs = require("funcs")
local registry = require("registry")
local writable = require("writable_sink")

local M = {}

M.DECISION = {
    -- The identity holds no document.
    GONE = "gone",
    -- The document is the delivery the receipt names, or a delivery when the
    -- request carries no receipt.
    OWN = "own",
    -- Another delivery holds the identity, as when a file moves to a folder a
    -- second automation reads. The document belongs to that delivery.
    REPLACED = "replaced",
    -- The text was written by a person or an agent after the delivery.
    CHANGED = "changed",
    -- The events are no longer retained and the engine does not name the
    -- version it holds.
    UNKNOWN = "unknown",
}

M.KEPT = "This document was changed after the import, so it was kept. Delete it in the knowledge base if you no longer need it."

-- current(exec, kb, kb_id, external_id) -> { known, exists, version }. The thread
-- answers while it retains the document's events, the engine afterwards.
local function current(exec: any, kb: any, kb_id: string, external_id: string): (any?, any?)
    local deleted, delete_err = base.latest_content_delete(exec, kb_id, external_id)
    if delete_err then return nil, delete_err end
    local found, find_err = exec:find_event_by_external({
        thread_id = kb_id, event_type = base.EVENT_CONTENT_UPSERTED, external_source = base.EXTERNAL_SOURCE,
        external_id = external_id, latest = true,
    })
    if find_err then return nil, find_err end
    local upsert = found and found.event
    if upsert then
        if deleted and tonumber(deleted.seq) > tonumber(upsert.seq) then return {known = true, exists = false}, nil end
        return {known = true, exists = true, version = upsert.external_version}, nil
    end

    local binding, binding_err = registry.get(kb.impl_id)
    if binding_err then return nil, binding_err end
    local reader = base.trim(binding and binding.meta and binding.meta.document_version)
    if reader == "" then return {known = false}, nil end
    local answer, read_err = funcs.call(reader, {kb_id = kb_id, external_id = external_id})
    if read_err then return nil, read_err end
    if type(answer) ~= "table" or type(answer.exists) ~= "boolean" then
        return nil, errors.new({kind = errors.INTERNAL, message = "Knowledge engine did not name the current document version"})
    end
    return {known = true, exists = answer.exists, version = answer.external_version}, nil
end

-- decide(exec, kb_id, external_id, receipt_version) -> the decision and the
-- thread head it holds at. A removal appended at that head cannot take a text
-- that arrives after the decision. WRITE access is enforced unconditionally so
-- read-only callers can neither probe version state nor bypass delete checks.
function M.decide(exec: any, kb_id: string, external_id: string, receipt_version: string): (string?, any?, integer?)
    local access_err, kb = base.validate_kb_access(kb_id, component.ACCESS.WRITE)
    if access_err or not kb then return nil, access_err end
    local thread, thread_err = status.find_primary_thread(exec, kb_id)
    if thread_err then return nil, thread_err end
    local head = thread and math.tointeger(thread.event_count) or nil
    local document, err = current(exec, kb, kb_id, external_id)
    if err or not document then return nil, err end
    if not document.known then return M.DECISION.UNKNOWN, nil, head end
    if not document.exists then return M.DECISION.GONE, nil, head end
    if receipt_version ~= "" and document.version == receipt_version then return M.DECISION.OWN, nil, head end
    if not base.is_delivery_version(document.version) then return M.DECISION.CHANGED, nil, head end
    return receipt_version == "" and M.DECISION.OWN or M.DECISION.REPLACED, nil, head
end

-- kept() -> the refusal of a delete whose document stays: one permanent failure
-- of the item, answered anew when a person retries it.
function M.kept(): any
    return writable.fail(M.KEPT, "conflict", false, "item")
end

return M
