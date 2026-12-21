-- The round's preparation/write library (design v5 §3.2, §4.6; CONTRACTS §11,
-- A25). A kind's round consumer calls it for each item it writes; the round
-- itself owns the ledger, the cursor and the fenced commit, which records the
-- receipts delivered items carry and deletes their prepared output.
--
--   keys(drive, item, map_slot?)      -- identity_key names the destination record
--                                        across deliveries; idempotency_key names
--                                        one delivery and moves with the drive's
--                                        delivery_revision
--   describe_sink(port_id)            -- the sink binding and its declared delivery
--                                        and input_shape; a sink missing either
--                                        is refused
--   receipts(owner, port, item_keys)  -- the destinations previous deliveries of a
--                                        page's items recorded, one per slot, for
--                                        in-place updates and deletes, in one read
--   prepare(spec, compute)    -- replay-unsafe output persisted under the
--                                        round's fence before the write and reused
--                                        by every retry under the same key and hash
--   write(sink, request, d, item)     -- the classified outcome: delivered with the
--                                        receipts of every destination slot it
--                                        wrote (a delete's slot as removed),
--                                        waiting on capacity or a durable effect, uncertain for an
--                                        ambiguous at-most-once send, failed
--
-- Every function answers (value, err); prepare's conflict is the writable
-- idempotency_conflict DataError. No transaction spans a provider call.

local funcs = require("funcs")
local json = require("json")
local canonical_json = require("canonical_json")
local sql = require("sql")
local registry = require("registry")
local automation_db = require("automation_db")
local with_db, in_tx = automation_db.with_db, automation_db.in_tx
local drive = require("drive")
local failure_classification = require("failure_classification")
local capacity = require("connection_capacity").new()
local automations_lib = require("automations_lib")
local ledger = require("round_ledger")
local history = require("round_history")
local commit = require("round_commit")
local jobs = require("jobs")
local prepared_output = require("round_prepared")
local provenance = require("round_provenance")
local runtime_policy = require("runtime_policy")

local identity = require("delivery_identity")

local M = {}

type Map = { [string]: any }

M.DELIVERY = { EXACTLY_ONCE = "exactly_once", AT_LEAST_ONCE = "at_least_once", AT_MOST_ONCE = "at_most_once" }
M.INPUT_SHAPE = { RECORD = "record", CONTENT = "content" }

function M.destination_slots(): (integer?, error?)
    local policy, err = runtime_policy.policy()
    if err or not policy then return nil, err end
    return policy.destination_slots_per_item, nil
end

local DELIVERIES: { [string]: boolean } = { exactly_once = true, at_least_once = true, at_most_once = true }
local SHAPES: { [string]: boolean } = { record = true, content = true }

local function invalid(message: string): error
    return (errors.new({ message = message, kind = errors.INVALID, retryable = false, details = { error_kind = "declaration" } }) :: error)
end

local function internal(message: string, err: any): error
    return (errors.new({ message = message .. ": " .. tostring(err), kind = errors.INTERNAL, retryable = true }) :: error)
end

-- keys(drive, item, map_slot?) -> { identity_key, idempotency_key }.
function M.keys(d: Map, item: Map, map_slot: string?): Map
    return identity.keys(d, item, map_slot)
end

-- describe_sink(port_id) -> { port, binding, delivery, input_shape,
-- destination_slots }. destination_slots is the policy's per-item slot bound,
-- resolved here once for every write a round makes through this sink.
function M.describe_sink(port_id: string): (Map?, error?)
    local port, port_err = automations_lib.resolve_sink(port_id)
    if port_err then return nil, port_err end
    if not port then return nil, invalid("sink " .. tostring(port_id) .. " is missing") end
    local binding = tostring((port :: Map).binding or "")
    local entry, entry_err = registry.get(binding)
    if entry_err then return nil, internal("sink binding registry unavailable", entry_err) end
    local meta = type(entry) == "table" and type((entry :: Map).meta) == "table" and (entry :: Map).meta or {}
    if not DELIVERIES[tostring(meta.delivery)] then
        return nil, invalid("sink binding " .. binding .. " declares no delivery (exactly_once, at_least_once or at_most_once)")
    end
    if not SHAPES[tostring(meta.input_shape)] then
        return nil, invalid("sink binding " .. binding .. " declares no input_shape (record or content)")
    end
    local slots, slots_err = M.destination_slots()
    if slots_err or not slots then return nil, slots_err end
    return { port = port_id, binding = binding, delivery = meta.delivery, input_shape = meta.input_shape,
        resumes_effect = meta.resumes_effect == true,
        destination_slots = slots }, nil
end

-- The most keys one receipt statement names.
local RECEIPT_CHUNK = 200

-- receipts(owner_id, source_port, item_keys) -> { [item_key] = [{ map_slot,
-- identity_key, dest_ref, dest_version, stored }] } the receipts previous
-- deliveries recorded for a page's items, each item's slots in order, read in one
-- statement per RECEIPT_CHUNK keys. An item without receipts is absent.
function M.receipts(owner_id: string, source_port: string, item_keys: { string }): ({ [string]: { Map } }?, error?)
    local out: { [string]: { Map } } = {}
    for first = 1, #item_keys, RECEIPT_CHUNK do
        local params: { any } = { owner_id, source_port }
        local marks: { string } = {}
        for index = first, math.min(#item_keys, first + RECEIPT_CHUNK - 1) do
            params[#params + 1] = item_keys[index]
            marks[#marks + 1] = "$" .. tostring(#params)
        end
        local rows, err = with_db(function(db: any): (any?, any)
            return db:query("SELECT item_key, map_slot, identity_key, dest_ref_json, dest_version, delivery_key, declaration_hash, pass_id FROM kickside_automation_receipt"
                .. " WHERE owner_id = $1 AND source_port = $2 AND item_key IN (" .. table.concat(marks, ", ") .. ")"
                .. " ORDER BY item_key, map_slot", params)
        end)
        if err then return nil, internal("failed to read receipts", err) end
        for _, row in ipairs(rows :: { Map }) do
            local dest_ref: any = nil
            if row.dest_ref_json ~= nil then
                local decoded, decode_err = json.decode(tostring(row.dest_ref_json))
                if decode_err then return nil, internal("receipt " .. tostring(row.item_key) .. " holds a destination that is not JSON", decode_err) end
                dest_ref = decoded
            end
            local key = tostring(row.item_key)
            local slots = out[key] or {}
            slots[#slots + 1] = { map_slot = tostring(row.map_slot or ""), identity_key = row.identity_key,
                dest_ref = dest_ref, dest_version = row.dest_version, delivery_key = row.delivery_key,
                declaration_hash = row.declaration_hash, pass_id = row.pass_id, stored = true }
            out[key] = slots
        end
    end
    return out, nil
end

-- hold_fence_tx(tx, d) -> the locked drive while the round that handed the
-- consumer its drive block d = { automation_id, drive_key, fence } still
-- holds it; a moved fence (a control, another attempt) is a retriable
-- CONFLICT, so no pre-effect persistence and no effect follow it.
local function hold_fence_tx(tx: any, d: any): (Map?, error?)
    if type(d) ~= "table" or type((d :: Map).fence) ~= "table" then
        return nil, invalid("a round-owned write names its round's drive and fence")
    end
    local held, err = commit.fence_tx(tx, tostring(d.automation_id), tostring(d.drive_key), (d :: Map).fence :: Map)
    if err then return nil, err end
    if not held then
        return nil, (errors.new({ message = "drive " .. tostring(d.automation_id) .. "/" .. tostring(d.drive_key)
            .. " moved past this round's fence", kind = errors.CONFLICT, retryable = true }) :: error)
    end
    return held, nil
end

-- check_fence(d) reads whether the round that handed the consumer its drive
-- block still holds its fence, immediately before a provider call: the drive
-- fence (commit.holds) and the live lease of the job the round runs under. A
-- moved or expired fence is the same retriable CONFLICT hold_fence_tx answers.
function M.check_fence(d: any): error?
    if type(d) ~= "table" or type((d :: Map).fence) ~= "table" or type(((d :: Map).fence :: Map).job) ~= "table" then
        return invalid("a round-owned write names its round's drive, fence and job lease")
    end
    local fence = (d :: Map).fence :: Map
    local function moved(what: string): error
        return (errors.new({ message = "drive " .. tostring(d.automation_id) .. "/" .. tostring(d.drive_key)
            .. " " .. what, kind = errors.CONFLICT, retryable = true }) :: error)
    end
    local current, read_err = with_db(function(db: any): (any?, any)
        return drive.get_fence(db, tostring(d.automation_id), tostring(d.drive_key))
    end)
    if read_err then return read_err end
    if not commit.holds(current :: Map?, fence) then return moved("moved past this round's fence") end
    local leased, lease_err = jobs.lease_valid(tostring((fence.job :: Map).id), {
        token = (fence.job :: Map).lease_token,
        execution_seq = (fence.job :: Map).execution_seq,
    })
    if lease_err then return lease_err end
    if not leased then return moved("lost the job lease this round runs under") end
    return nil
end

-- Read one page of prepared rows with bounded bind lists, each with whether
-- it was prepared under the declaration the round's drive applies. A caller
-- can distinguish a missing row from a stored JSON null through the row map.
local function prepared_rows(d: Map, keys: { string }): (Map?, error?)
    return with_db(function(db: any): (any?, any)
        local found: Map = {}
        for first = 1, #keys, 100 do
            local params: { any } = { tostring(d.automation_id), tostring(d.drive_key) }
            local marks: { string } = {}
            for index = first, math.min(#keys, first + 99) do
                params[#params + 1] = keys[index]
                marks[#marks + 1] = "$" .. tostring(#params)
            end
            local rows, err = db:query("SELECT p.idempotency_key,p.payload_hash,p.prepared_json,p.declaration_hash,"
                .. "d.applied_hash FROM kickside_automation_prepared p JOIN kickside_automation_drive d"
                .. " ON d.automation_id=p.automation_id"
                .. " WHERE p.automation_id=$1 AND d.drive_key=$2 AND p.idempotency_key IN (" .. table.concat(marks, ",") .. ")", params)
            if err then return nil, internal("failed to read prepared page", err) end
            for _, row in ipairs(rows :: { Map }) do
                row.current_declaration = row.declaration_hash ~= nil and row.declaration_hash == row.applied_hash
                found[tostring(row.idempotency_key)] = row
            end
        end
        return found, nil
    end)
end

-- prepare(spec, compute) runs compute under the round's live fence. A
-- replay-unsafe spec (prepared = true) persists its output under the delivery
-- key before the write and every retry under that key and hash reuses it;
-- another payload under that key is an idempotency conflict.
--
-- A replay gives its delivery a new key and keeps the output prepared under
-- the key it was admitted under while that output still holds: its payload
-- hash is the replay's, or it was prepared under the declaration the drive
-- applies, where another payload is the conflict. Output prepared under a
-- superseded or unrecorded declaration is stale for the replay only when the
-- ledger proves no attempt of the item reached its sink (round_ledger.unsent):
-- the replay then prepares its payload again and replaces the admitted key's
-- row, which every later replay of the item reads. Without that proof the
-- original output may have been sent, and another payload is the conflict.
function M.prepare(spec: Map, compute: () -> (any?, any)): (any?, any)
    if type(spec) ~= "table" or type(spec.drive) ~= "table" or type(compute) ~= "function" then
        return nil, invalid("preparation requires a spec with its round drive and a compute function")
    end
    if type(spec.key) ~= "string" or spec.key == "" then
        return nil, invalid("preparation requires its delivery key")
    end
    local d = spec.drive :: Map
    local fence_err = M.check_fence(d)
    if fence_err then return nil, fence_err end
    if spec.prepared ~= true then return compute() end
    local evidence, evidence_err = provenance.load_evidence(d, spec.key)
    if evidence_err or not evidence then return nil, evidence_err end
    local original_key = tostring(evidence.prepared_key or spec.key)
    local stored, stored_err = prepared_rows(d, { original_key, tostring(spec.key) })
    if stored_err or not stored then return nil, stored_err end
    local prior = (stored :: Map)[tostring(spec.key)]
    local target = tostring(spec.key)
    if not prior then
        local admitted = (stored :: Map)[original_key]
        if admitted and (admitted.payload_hash == spec.hash or admitted.current_declaration) then prior = admitted end
        if admitted and not prior then
            local unsent, unsent_err = with_db(function(db: any): (any?, any)
                return ledger.unsent(db, d, tostring(spec.key))
            end)
            if unsent_err then return nil, unsent_err end
            if unsent then target = original_key else prior = admitted end
        end
    end
    if prior then
        if prior.payload_hash ~= spec.hash then return nil, prepared_output.conflict(tostring(spec.key)) end
        local value, decode_err = json.decode(tostring(prior.prepared_json))
        if decode_err then return nil, internal("stored prepared output is not JSON", decode_err) end
        return value, nil
    end
    local replayed,replay_err=with_db(function(db: any): (any?,any) return ledger.replayed(db,d,tostring(spec.key)) end)
    if replay_err then return nil,replay_err end
    if replayed then
        local unsent,unsent_err=with_db(function(db: any): (any?,any) return ledger.unsent(db,d,tostring(spec.key)) end)
        if unsent_err then return nil,unsent_err end
        if not unsent then return nil,prepared_output.conflict(tostring(spec.key)) end
    end
    local value, compute_err = compute()
    if compute_err ~= nil then return nil, compute_err end
    local encoded, encode_err = json.encode(value)
    if encode_err or type(encoded) ~= "string" then
        return nil, invalid("prepared output must be JSON serializable")
    end
    local results, materialize_err = prepared_output.materialize_many(d,
        { { key = target, delivery = tostring(spec.key), hash = tostring(spec.hash), encoded = encoded } })
    if materialize_err or not results then return nil, materialize_err end
    local answer = (results :: Map)[target]
    return answer.value, answer.error
end

-- reserve_uncertain persists the uncertain ledger row of an at-most-once item
-- before its request (design v5 §4.6) and counts it on the drive in the same
-- transaction under the round's fence (§14 round order: drive, then ledger),
-- so a crash after the send leaves the item visible and counted, and a
-- fenced round sends nothing. The round's commit resolves it.
local function reserve_uncertain(d: Map, item: Map, request: Map, admission_key: string): (Map?, error?)
    local owner = tostring(d.automation_id)
    local payload_hash, hash_err = canonical_json.hash({ config = request.config or {}, input = request.input,
        dest_ref = request.dest_ref, dest_version = request.dest_version })
    if hash_err then return nil, hash_err end
    return in_tx(function(tx: any): (any?, any)
        local held, fence_err = hold_fence_tx(tx, d)
        if fence_err or not held then return nil, fence_err end
        local evidence=type(held.admission) == "table" and held.admission[admission_key] or nil
        local evidence_json,evidence_err=json.encode(evidence)
        if evidence_err then return nil,internal("pre-send admission encoding fails",evidence_err) end
        if evidence == nil then return nil,internal("pre-send admission is missing",admission_key) end
        identity.bind(d, item)
        local decision, delta, record_err = ledger.reserve_uncertain_tx(tx, owner, tostring(d.ledger_port), item,
            { key = request.idempotency_key, op = request.sink_op, hash = payload_hash }, drive.utc_now(),evidence_json)
        if record_err then return nil, record_err end
        if decision.send then
            local history_err = history.reserve_tx(tx, { automation_id = owner, drive_key = d.drive_key,
                round_token = (d.fence :: Map).round_token, source_port = tostring(d.ledger_port), now = drive.utc_now() },
                item, evidence_json)
            if history_err then return nil, history_err end
            local _, count_err = drive.update_cas_tx(tx, owner, tostring(d.drive_key), {},
                { unresolved_count = math.max(0, ((held :: Map).unresolved_count :: integer) + (delta :: integer)),
                  uncertain_count = ((held :: Map).uncertain_count :: integer) + 1 })
            if count_err then return nil, count_err end
        end
        return decision, nil
    end)
end

-- slot_receipts(request, result) -> the receipts of the destination slots a
-- delivered write answered: a delete removes its slot; a dest_refs map names
-- each slot it wrote, which for a write to a known slot is that slot alone; a
-- single dest_ref names the request's slot; an answer without a reference
-- records nothing.
local function slot_receipts(request: Map, r: Map, max_slots: integer, conditional_remove: boolean): ({ Map }?, string?)
    local slot = type(request.map_slot) == "string" and request.map_slot or ""
    local function receipt(map_slot: string, dest_ref: any, dest_version: any): Map
        return { map_slot = map_slot, identity_key = request.identity_key, idempotency_key = request.idempotency_key,
            dest_ref = dest_ref, dest_version = dest_version }
    end
    if request.sink_op == "delete" then
        local removed = receipt(slot, nil, nil)
        removed.removed = true
        if conditional_remove then removed.expected_dest_version = request.dest_version end
        return { removed }, nil
    end
    if type(r.dest_refs) == "table" then
        local slots: { string } = {}
        for k in pairs(r.dest_refs :: Map) do slots[#slots + 1] = tostring(k) end
        table.sort(slots)
        if #slots > max_slots then return nil, "the sink exceeded the declared destination-slot bound" end
        if slot ~= "" and (#slots ~= 1 or slots[1] ~= slot) then
            return nil, "the sink answered destination slots " .. table.concat(slots, ",") .. " for a write to slot " .. slot
        end
        local out: { Map } = {}
        for _, k in ipairs(slots) do
            local row = (r.dest_refs :: Map)[k]
            if type(row) ~= "table" or type((row :: Map).dest_ref) ~= "table" then
                return nil, "dest_refs[" .. k .. "] carries no dest_ref object"
            end
            out[#out + 1] = receipt(k, (row :: Map).dest_ref, (row :: Map).dest_version)
        end
        return out, nil
    end
    if r.dest_ref ~= nil then return { receipt(slot, r.dest_ref, r.dest_version) }, nil end
    return {}, nil
end

-- write(sink, request, d, item) -> { state, receipts?, retry_after_ms?,
-- error? }. request = { config, sink_op, input, identity_key, idempotency_key,
-- map_slot?, dest_ref?, dest_version? }. d is the round's drive block
-- { automation_id, automation_revision, drive_key, source_port, ledger_port,
-- fence } and item the delivered item: an at-most-once sink reserves its
-- ledger row as uncertain under the round's fence before sending. Every write
-- names the invoking automation (automation_ref) and its writing origin, the
-- automation id a sink keys its receipts by, apart from the sink input.
function M.write(sink: Map, request: Map, d: Map, item: Map): Map
    if type(request.sink_op) ~= "string" or request.sink_op == "" then
        return { state = "failed", error = failure_classification.classify({ kind = errors.INVALID, retriable = false,
            message = "a write names its sink operation" }) }
    end
    local policy_slots = sink.destination_slots
    if type(policy_slots) ~= "number" or policy_slots ~= math.floor(policy_slots) or policy_slots < 1 then
        return { state = "failed", error = failure_classification.classify(invalid(
            "a write requires the sink described with its policy destination-slot bound")) }
    end
    local max_slots = request.max_destination_slots or policy_slots
    if type(max_slots) ~= "number" or max_slots ~= math.floor(max_slots) or max_slots < 1
        or max_slots > policy_slots then
        return { state = "failed", error = failure_classification.classify(invalid(
            "a write requires a finite destination-slot bound within policy")) }
    end
    -- Every provider write is preceded by the round's fence check (§4.2),
    -- immediately before the send: an at-most-once write after its uncertain
    -- reservation (itself taken under the fence). A moved or expired fence
    -- sends nothing.
    local connection_id = type(request.config) == "table" and request.config.connection_id or nil
    if type(connection_id) == "string" and connection_id ~= "" then
        local _, capacity_err = capacity.check(connection_id)
        if capacity_err then
            local failure = failure_classification.classify(capacity_err)
            return {state = failure_classification.capacity_floor(failure) ~= nil and "waiting" or "failed",
                error = failure, retry_after_ms = failure.retry_after_ms}
        end
    end
    if sink.delivery == M.DELIVERY.AT_MOST_ONCE then
        local decision, reserve_err = reserve_uncertain(d, item, request, item.delivery_key or request.idempotency_key)
        if reserve_err then return { state = "failed", error = failure_classification.classify(reserve_err) } end
        if not decision.send then return { state = decision.state, receipts = {} } end
    end
    local body: Map = {
        config = canonical_json.object(request.config or {}), sink_op = request.sink_op,
        input = type(request.input) == "table" and canonical_json.object(request.input) or request.input,
        identity_key = request.identity_key, idempotency_key = request.idempotency_key,
        dest_ref = request.dest_ref, dest_version = request.dest_version,
        origin = tostring(d.automation_id),
        automation_ref = { kind = "automation", id = tostring(d.automation_id),
            revision = math.floor(tonumber(d.automation_revision) or 1) },
    }
    if type(request.map_slot) == "string" and request.map_slot ~= "" then body.map_slot = request.map_slot end
    local can_resume = sink.resumes_effect and sink.delivery == M.DELIVERY.EXACTLY_ONCE
        and sink.input_shape == M.INPUT_SHAPE.RECORD and (body.map_slot == nil or body.map_slot == "default")
    if can_resume and body.sink_op == "upsert" then
        -- A default receipt can appear or disappear while processing. Keep
        -- the same delivery key regardless of how the caller names the slot.
        body.idempotency_key = M.keys(d, item).idempotency_key
    end
    if can_resume then body.resume_effect = item.pending_effect == true end
    local fence_err = M.check_fence(d)
    if fence_err then return { state = "failed", error = failure_classification.classify(fence_err) } end
    local packet,send_err=funcs.call("kickside.automation:round_sink_effect",{
        drive=d,binding=sink.binding,config=type(request.config) == "table" and request.config or {},body=body})
    if send_err or not packet then
        local failure = failure_classification.classify(send_err)
        -- The call may fail after the destination received the request, so an
        -- at-most-once reservation stays uncertain instead of becoming a retry.
        if sink.delivery == M.DELIVERY.AT_MOST_ONCE then return { state = "uncertain", error = failure } end
        return { state = "failed", error = failure }
    end
    local result,message,envelope=packet.result,packet.message,packet.envelope
    if result ~= nil then
        local receipts, violation = slot_receipts(body, result :: Map, math.floor(max_slots), can_resume == true)
        if violation then
            -- The provider already answered success. Preserve uncertainty so a
            -- receipt shape or slot-bound violation cannot advance the cursor.
            return { state = "uncertain", error = errors.new({ kind = errors.CONFLICT,
                retryable = false, message = "sink " .. tostring(sink.port) .. ": " .. violation,
                details = { reason = "destination_receipt_uncertain", scope = tostring(d.automation_id) } }) }
        end
        return { state = "delivered", receipts = receipts }
    end
    local e: Map = type(envelope) == "table" and (envelope :: Map) or {}
    local classified = failure_classification.classify(next(e) ~= nil and e or message)
    if can_resume and e.code == failure_classification.EFFECT_PENDING and e.scope == "item" and e.retriable == true then
        classified.sink_effect = true
        return { state = "waiting", retry_after_ms = classified.retry_after_ms, error = classified }
    end
    if classified.kind == errors.RATE_LIMITED and classified.scope == "capacity" then
        return { state = "waiting", retry_after_ms = classified.retry_after_ms, error = classified }
    end
    if classified.retriable ~= false and sink.delivery == M.DELIVERY.AT_MOST_ONCE then
        return { state = "uncertain", error = classified }
    end
    return { state = "failed", error = classified }
end

return M
