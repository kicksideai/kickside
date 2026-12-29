-- One supervised slot reconciles all due runs and pending lifecycle events.
-- Each claim commits before the engine read or thread append it authorizes.
local time = require("time")
local sql = require("sql")
local logger = require("logger")
local uuid = require("uuid")
local json = require("json")
local funcs = require("funcs")
local security = require("security")
local admission = require("admission")
local engine_api = require("engine_api")
local client = require("client")
local runs_read = require("runs_read")
local runs_state = require("runs_state")
local execution_identity = require("execution_identity")
local component = require("component")
local policy = require("policy")
local run_time = require("run_time")

type OrphanCursor = { handler_index: integer, after: string }
type CountCapCursor = { terminal_runs: integer, workflow_id: string }

local function construct(dependencies: any): any
local selected_admission = dependencies.admission or admission
local selected_engine_api = dependencies.engine_api or engine_api
local selected_policy = dependencies.policy or policy
local client_new = dependencies.client_new or client.new
local append_event = dependencies.append_event or runs_state.append_event
local selected_component = dependencies.component or component
local component_exists = dependencies.component_exists or function(id: string): (boolean?, error?)
    return funcs.call("kickside.component.system:exists", id)
end
local selected_identity = dependencies.execution_identity or execution_identity
local read_completion_output = dependencies.read_completion_output or function(dataflow_id: string): (any?, error?)
    return funcs.call("kickside.workflows.runs:maintenance_completion_output", dataflow_id)
end
local M = {}
local log = logger:named("workflows.runs.maintenance")

-- Admission serializes on the gate row before inserting a run. Locking the
-- orphan candidate makes removal serialize with a concurrent reservation.
local function prune_orphan_gates(tx: any, dbtype: string, cap: number): (integer?, error?)
    local lock = dbtype == sql.type.POSTGRES and " FOR UPDATE OF g SKIP LOCKED" or ""
    local rows, query_err = tx:query([[SELECT g.trigger_id FROM workflow_admission_gate g
        WHERE NOT EXISTS (SELECT 1 FROM workflow_runs r
            WHERE r.trigger_id=g.trigger_id AND r.superseded_by IS NULL)
        ORDER BY g.trigger_id LIMIT $1]] .. lock, { cap })
    if query_err then return nil, query_err end
    if type(rows) ~= "table" then
        return nil, errors.new({ message = "workflow admission gate query returned no rows result", kind = errors.INTERNAL })
    end
    local removed_total: integer = 0
    for _, row in ipairs(rows) do
        local deleted, delete_err = tx:execute([[DELETE FROM workflow_admission_gate
            WHERE trigger_id=$1 AND NOT EXISTS
                (SELECT 1 FROM workflow_runs WHERE trigger_id=$1 AND superseded_by IS NULL)]],
            { row.trigger_id })
        if delete_err then return nil, delete_err end
        local affected_number = deleted and tonumber(deleted.rows_affected)
        local affected = affected_number and math.tointeger(affected_number)
        if affected == nil then
            return nil, errors.new({ message = "workflow admission gate delete returned no affected-row result",
                kind = errors.INTERNAL, retryable = true })
        end
        removed_total = removed_total + affected
    end
    return removed_total, nil
end

-- Remove orphan undo history rows whose workflow definition no longer exists.
local function prune_orphan_undo_history(tx: any, dbtype: string, cap: number): (integer?, error?)
    local lock = dbtype == sql.type.POSTGRES and " FOR UPDATE OF h SKIP LOCKED" or ""
    local rows, query_err = tx:query([[SELECT h.workflow_id FROM workflow_undo_history h
        WHERE NOT EXISTS (SELECT 1 FROM workflow_def_state s WHERE s.workflow_id=h.workflow_id)
          AND NOT EXISTS (SELECT 1 FROM workflow_def_events e WHERE e.workflow_id=h.workflow_id)
        ORDER BY h.workflow_id LIMIT $1]] .. lock, { cap })
    if query_err then return nil, query_err end
    if type(rows) ~= "table" then
        return nil, errors.new({ message = "workflow undo history query returned no rows result", kind = errors.INTERNAL })
    end
    local removed_total: integer = 0
    for _, row in ipairs(rows) do
        local deleted, delete_err = tx:execute([[DELETE FROM workflow_undo_history
            WHERE workflow_id=$1
              AND NOT EXISTS (SELECT 1 FROM workflow_def_state s WHERE s.workflow_id=$1)
              AND NOT EXISTS (SELECT 1 FROM workflow_def_events e WHERE e.workflow_id=$1)]],
            { row.workflow_id })
        if delete_err then return nil, delete_err end
        local affected_number = deleted and tonumber(deleted.rows_affected)
        local affected = affected_number and math.tointeger(affected_number)
        if affected == nil then
            return nil, errors.new({ message = "workflow undo history delete returned no affected-row result",
                kind = errors.INTERNAL, retryable = true })
        end
        removed_total = removed_total + affected
    end
    return removed_total, nil
end

local COUNT_CAP_WORKFLOW_BATCH = 64
local COUNT_CAP_MAX_SCAN_PER_TICK = 512

local function reclaim_sqlite_best_effort(): ()
    if type(selected_admission.reclaim_sqlite_pages) ~= "function" then return end
    local _, vac_err = selected_admission.reclaim_sqlite_pages()
    if vac_err then
        log:warn("workflow SQLite incremental vacuum skipped", { error = tostring(vac_err) })
    end
end

local function normalize_count_cap_cursor(raw: any): CountCapCursor?
    if type(raw) ~= "table" then return nil end
    local runs = tonumber((raw :: any).terminal_runs)
    local wf = (raw :: any).workflow_id
    if not runs or type(wf) ~= "string" or wf == "" then return nil end
    local runs_int = math.tointeger(math.floor(runs))
    if runs_int == nil then return nil end
    return { terminal_runs = runs_int, workflow_id = wf }
end

-- Retain unpublished engine references so owner cleanup can resolve them.
-- Lane A expires settled runs past retention.runs (age cap).
-- Lane B enforces retention.max_runs_per_workflow on over-cap workflows once
-- runs age past retention.count_cap_min_age, keeping in-flight dedup/UI polls safe.
local function prune_terminal_batch(cap: integer, runtime_policy: any, incoming_cursor: CountCapCursor?): (any?, any?)
    local runs_ms = (runtime_policy :: any).retention_runs_ms
        or (((runtime_policy :: any).retention_runs_days :: integer) * 24 * 60 * 60 * 1000)
    local max_runs = tonumber((runtime_policy :: any).retention_max_runs_per_workflow) or 0
    local grace_ms = tonumber((runtime_policy :: any).retention_count_cap_min_age_ms) or (15 * 60 * 1000)
    local now = time.now():utc()
    local age_cutoff = now:add(-runs_ms * time.MILLISECOND):format(time.RFC3339)
    local grace_cutoff = now:add(-grace_ms * time.MILLISECOND):format(time.RFC3339)
    local age = admission.RETENTION_TIMESTAMP
    local eligible = admission.RETENTION_FILTER
    local next_cursor: CountCapCursor? = incoming_cursor
    local rows, query_err = selected_admission.transaction(function(tx: any): (any?, any?)
        local selected: { any } = {}
        local seen: { [string]: boolean } = {}
        local lane_a_by_owner: { [string]: integer } = {}
        local age_rows, age_err = tx:query("SELECT run_id,workflow_id,dataflow_id FROM workflow_runs WHERE " .. eligible
            .. " AND " .. age .. " <= $1 ORDER BY " .. age .. ",run_id LIMIT $2", { age_cutoff, cap })
        if age_err then return nil, age_err end
        if type(age_rows) ~= "table" then
            return nil, errors.new({ message = "workflow retention query returned no rows result", kind = errors.INTERNAL })
        end
        for _, row in ipairs(age_rows) do
            row._cutoff = age_cutoff
            selected[#selected + 1] = row
            seen[tostring(row.run_id)] = true
            local owner = tostring(row.workflow_id)
            lane_a_by_owner[owner] = (lane_a_by_owner[owner] or 0) + 1
        end

        local remaining = cap - #selected
        if max_runs > 0 and remaining > 0 then
            -- Paginate through over-cap workflows by (terminal_runs DESC, workflow_id ASC)
            -- so workflows beyond the first 64 are never starved when higher-count
            -- workflows have only grace-protected or pending-publication runs.
            -- The cursor advances past ineligible high-count workflows and drains
            -- the highest-count eligible workflow down to its grace floor / next peer;
            -- maintenance_loop persists it in-memory across worker dispatches alongside
            -- dataflow_after.
            local cursor: CountCapCursor? = incoming_cursor
            local started_with_cursor = cursor ~= nil
            local wrapped = false
            local hit_end = false
            local scanned = 0
            local visited_owners: { [string]: boolean } = {}
            while remaining > 0 and scanned < COUNT_CAP_MAX_SCAN_PER_TICK do
                local page_limit = math.min(COUNT_CAP_WORKFLOW_BATCH, COUNT_CAP_MAX_SCAN_PER_TICK - scanned)
                local over_cap, cap_err
                if cursor == nil then
                    over_cap, cap_err = tx:query([[SELECT workflow_id,terminal_runs FROM workflow_def_state
                        WHERE terminal_runs > $1 ORDER BY terminal_runs DESC,workflow_id ASC LIMIT $2]],
                        { max_runs, page_limit })
                else
                    over_cap, cap_err = tx:query([[SELECT workflow_id,terminal_runs FROM workflow_def_state
                        WHERE terminal_runs > $1
                          AND (terminal_runs < $2 OR (terminal_runs = $2 AND workflow_id > $3))
                        ORDER BY terminal_runs DESC,workflow_id ASC LIMIT $4]],
                        { max_runs, cursor.terminal_runs, cursor.workflow_id, page_limit })
                end
                if cap_err then return nil, cap_err end
                if type(over_cap) ~= "table" then
                    return nil, errors.new({ message = "workflow count-cap query returned no rows result", kind = errors.INTERNAL })
                end
                local stopped_mid_page = false
                for idx, wf in ipairs(over_cap) do
                    if remaining <= 0 then
                        stopped_mid_page = true
                        break
                    end
                    scanned = scanned + 1
                    local owner = tostring(wf.workflow_id)
                    local total = math.floor(tonumber(wf.terminal_runs) or 0)
                    cursor = { terminal_runs = total, workflow_id = owner }
                    if not visited_owners[owner] then
                        visited_owners[owner] = true
                        local already = lane_a_by_owner[owner] or 0
                        local excess = math.floor(total - max_runs - already)
                        if excess > 0 then
                            local take = math.min(remaining, excess)
                            local fetch_limit = take + already
                            local candidates, cand_err = tx:query(
                                "SELECT run_id,workflow_id,dataflow_id FROM workflow_runs WHERE workflow_id=$1 AND "
                                .. eligible .. " AND " .. age .. " <= $2 ORDER BY " .. age .. ",run_id LIMIT $3",
                                { owner, grace_cutoff, fetch_limit })
                            if cand_err then return nil, cand_err end
                            if type(candidates) ~= "table" then
                                return nil, errors.new({ message = "workflow count-cap candidate query returned no rows result", kind = errors.INTERNAL })
                            end
                            local picked = 0
                            for _, row in ipairs(candidates) do
                                local rid = tostring(row.run_id)
                                if not seen[rid] then
                                    seen[rid] = true
                                    row._cutoff = grace_cutoff
                                    selected[#selected + 1] = row
                                    picked = picked + 1
                                    remaining = remaining - 1
                                    if picked >= take or remaining <= 0 then break end
                                end
                            end
                        end
                    end
                    if remaining <= 0 and idx < #over_cap then
                        stopped_mid_page = true
                        break
                    end
                end
                if not stopped_mid_page and #over_cap < page_limit then
                    if started_with_cursor and not wrapped and remaining > 0 and scanned < COUNT_CAP_MAX_SCAN_PER_TICK then
                        cursor = nil
                        wrapped = true
                    else
                        cursor = nil
                        hit_end = true
                        break
                    end
                end
            end
            next_cursor = hit_end and nil or cursor
        elseif max_runs <= 0 then
            next_cursor = nil
        end
        -- When max_runs > 0 and Lane A filled cap (remaining == 0), preserve incoming_cursor
        -- so Lane B resumes where it left off on the next tick instead of restarting at the top.
        return selected, nil
    end)
    if query_err then return nil, query_err end
    if type(rows) ~= "table" then
        return nil, errors.new({ message = "workflow retention query returned no rows result", kind = errors.INTERNAL })
    end
    -- Delete the terminal engine before its owning row. A failed run-row
    -- commit can retry the same idempotent engine deletion.
    local engine_err = selected_engine_api.delete_finished(rows)
    if engine_err then return nil, engine_err end
    local counts, delete_err = selected_admission.transaction(function(tx: any, dbtype: string): (any?, any?)
        -- Gate cleanup runs before run locks to preserve the admission lock order.
        local gates_pruned, gate_err = prune_orphan_gates(tx, dbtype, cap)
        if gate_err then return nil, gate_err end
        local undo_pruned, history_err = prune_orphan_undo_history(tx, dbtype, cap)
        if history_err then return nil, history_err end
        local removed_by_owner: { [string]: integer } = {}
        local owners: { string } = {}
        for _, row in ipairs(rows) do
            local owner = row.workflow_id
            if removed_by_owner[owner] == nil then
                removed_by_owner[owner] = 0
                owners[#owners + 1] = owner
            end
        end
        table.sort(owners)
        -- Owner teardown locks definition state before deleting runs.
        if dbtype == sql.type.POSTGRES then
            for _, owner in ipairs(owners) do
                local _, lock_err = tx:query("SELECT workflow_id FROM workflow_def_state WHERE workflow_id=$1 FOR UPDATE",
                    { owner })
                if lock_err then return nil, lock_err end
            end
        end
        table.sort(rows, function(a: any, b: any): boolean return tostring(a.run_id) < tostring(b.run_id) end)
        local count = 0
        for _, row in ipairs(rows) do
            local row_cutoff = row._cutoff or age_cutoff
            local removed, remove_err = tx:query("DELETE FROM workflow_runs WHERE run_id=$1 AND " .. eligible
                .. " AND " .. age .. " <= $2 RETURNING workflow_id", { row.run_id, row_cutoff })
            if remove_err then return nil, errors.wrap(remove_err, "delete terminal Workflow run") end
            if type(removed) ~= "table" or #removed > 1 then
                return nil, errors.new({ message = "workflow terminal delete returned no physical proof",
                    kind = errors.INTERNAL, retryable = true, details = { run_id = row.run_id } })
            end
            if removed[1] then
                count = count + 1
                local owner = removed[1].workflow_id
                removed_by_owner[owner] = (removed_by_owner[owner] or 0) + 1
            end
        end
        for _, owner in ipairs(owners) do
            local removed = removed_by_owner[owner]
            if removed > 0 then
                local _, count_err = tx:execute([[UPDATE workflow_def_state
                    SET terminal_runs=CASE WHEN terminal_runs >= $1 THEN terminal_runs-$1 ELSE 0 END
                    WHERE workflow_id=$2]], { removed, owner })
                if count_err then return nil, count_err end
            end
        end
        return {
            pruned = count,
            gates_pruned = gates_pruned :: integer,
            undo_pruned = undo_pruned :: integer,
            count_cap_cursor = next_cursor,
        }, nil
    end)
    if delete_err then return nil, delete_err end
    return counts, nil
end

local function delete_orphan_page(page: { any }, handler: string): (integer, error?)
    if #page == 0 then return 0, nil end
    local ids, bindings = {}, {}
    for i, row in ipairs(page) do
        ids[i] = row.dataflow_id
        bindings[i] = "$" .. tostring(i)
    end
    local retained, read_err = selected_admission.transaction(function(tx: any): (any?, any?)
        return tx:query("SELECT DISTINCT dataflow_id FROM workflow_runs WHERE dataflow_id IN ("
            .. table.concat(bindings, ",") .. ")", ids)
    end)
    if read_err then return 0, read_err end
    local linked = {}
    for _, row in ipairs(retained) do linked[row.dataflow_id] = true end
    local orphaned = {}
    for _, row in ipairs(page) do
        if not linked[row.dataflow_id] then orphaned[#orphaned + 1] = row end
    end
    if #orphaned == 0 then return 0, nil end
    local del_err = selected_engine_api.delete_finished(orphaned, handler)
    if del_err then return 0, del_err end
    return #orphaned, nil
end

local function sweep_orphans(cursor: OrphanCursor?, cap: integer): (OrphanCursor?, integer, error?)
    local first = cursor and cursor.handler_index or 1
    local after = cursor and cursor.after or nil
    local handlers = selected_engine_api.RUN_HANDLERS
    local removed_total = 0
    for index = first, #handlers do
        local handler = handlers[index] :: string
        local page, page_err = selected_engine_api.list_finished(handler, after, cap)
        if page_err or not page then return nil, removed_total, page_err end
        local removed, delete_err = delete_orphan_page(page, handler)
        if delete_err then return nil, removed_total, delete_err end
        removed_total = removed_total + removed
        if #page == cap then
            return { handler_index = index, after = page[#page].dataflow_id }, removed_total, nil
        end
        cap = cap - #page
        after = nil
    end
    return nil, removed_total, nil
end

function M.prune_terminal(limit: number?, incoming_cursor: CountCapCursor?): (integer?, error?, integer?, integer?, CountCapCursor?)
    local runtime_policy, policy_err = selected_policy.policy()
    if policy_err or not runtime_policy then return nil, policy_err end
    local batch = (runtime_policy :: any).completion_batch :: integer
    local cap_number = math.floor(math.max(1, math.min(batch, tonumber(limit) or batch)))
    local cap = math.tointeger(cap_number)
    if cap == nil then
        return nil, errors.new({ message = "workflow retention batch limit is invalid", kind = errors.INVALID }), nil, nil, nil
    end
    local counts, prune_err = prune_terminal_batch(cap, runtime_policy, normalize_count_cap_cursor(incoming_cursor))
    if prune_err or not counts then return nil, prune_err end
    local pruned = (counts :: any).pruned :: integer
    local gates_pruned = (counts :: any).gates_pruned :: integer
    local undo_pruned = (counts :: any).undo_pruned :: integer
    local next_cursor = (counts :: any).count_cap_cursor :: CountCapCursor?
    if pruned > 0 or gates_pruned > 0 or undo_pruned > 0 then
        reclaim_sqlite_best_effort()
    end
    return pruned, nil, gates_pruned, undo_pruned, next_cursor
end

-- claim_due claims due completion checks of runs holding an execution
-- identity (a run without one stays fail-closed) or due terminal publications.
local function claim_due(publication: boolean, limit: number, run_id: string?, runtime_policy: any): (any?, any?)
    local due_column = publication and "terminal_event_check_at" or "completion_check_at"
    local token_column = publication and "terminal_event_token" or "completion_check_token"
    local predicate = publication and "terminal_event_pending"
        or "status IN ('pending','running') AND execution_identity_json IS NOT NULL AND execution_identity_json <> ''"
    return selected_admission.transaction(function(tx: any, dbtype: string): (any?, any?)
        local claim_at = selected_admission.now()
        local lock = dbtype == sql.type.POSTGRES and " FOR UPDATE SKIP LOCKED" or ""
        local filter = run_id and " AND run_id=$2" or ""
        local params = run_id and { claim_at, run_id, limit } or { claim_at, limit }
        local rows, query_err = tx:query("SELECT * FROM workflow_runs WHERE " .. predicate .. " AND "
            .. due_column .. " IS NOT NULL AND " .. due_column .. " <= $1" .. filter
            .. " ORDER BY " .. due_column .. ",run_id LIMIT " .. (run_id and "$3" or "$2") .. lock, params)
        if query_err then return nil, query_err end
        if type(rows) ~= "table" then
            return nil, errors.new({ message = "workflow due-run query returned no rows result",
                kind = errors.INTERNAL, retryable = true })
        end
        local out: { any } = {}
        for _, row in ipairs(rows) do
            local token = uuid.v4()
            local timestamp = publication and row.finished_at or row.started_at
            local elapsed_ms = run_time.delta_ms(timestamp, claim_at) or 0
            local delay_ms = policy.next_completion_delay(runtime_policy, elapsed_ms)
            local next_check_at = selected_admission.now(delay_ms / 1000)
            local _, update_err = tx:execute("UPDATE workflow_runs SET " .. token_column .. "=$1,"
                .. due_column .. "=$2 WHERE run_id=$3", { token, next_check_at, row.run_id })
            if update_err then return nil, update_err end
            row[token_column] = token
            out[#out + 1] = row
        end
        return out, nil
    end)
end
M._claim_due = claim_due

local function acknowledge_event(row: any): (any?, any?)
    return selected_admission.transaction(function(tx: any): (any?, any?)
        local result, err = tx:execute("UPDATE workflow_runs SET terminal_event_pending=FALSE,"
            .. "terminal_event_check_at=NULL,creation_payload_json=NULL WHERE run_id=$1 AND terminal_event_token=$2"
            .. " AND terminal_event_pending", { row.run_id, row.terminal_event_token })
        if err then return nil, err end
        return { acknowledged = (tonumber(result and result.rows_affected) or 0) > 0 }, nil
    end)
end

local function emit_terminal_event(row: any): (any?, any?)
    local run = runs_read.row_to_run(row)
    local event_type = runs_read.terminal_event_type(row.status)
    if not event_type then return nil, "terminal row has no event type" end
    local ref = run.flow_ref or run.draft_ref or {}
    local body: any = {
        run_id = tostring(row.run_id), status = row.status, dataflow_id = row.dataflow_id,
        started_at = row.started_at, ended_at = row.finished_at,
        origin = { type = row.origin or "published", id = tostring(ref.id or "") },
        trace_context = { run_id = tostring(row.run_id), trace_id = "workflow:" .. tostring(row.run_id),
            correlation_key = row.dedup_key or row.trigger_id or row.run_id },
        trigger_id = row.trigger_id,
    }
    if type(row.creation_payload_json) == "string" and row.creation_payload_json ~= "" then
        local payload, payload_err = json.decode(row.creation_payload_json)
        if payload_err or type(payload) ~= "table" then
            return nil, payload_err or "workflow run creation payload is invalid"
        end
        body.correlation = payload.correlation
    end
    if run.flow_ref then body.flow_ref = run.flow_ref else body.draft_ref = run.draft_ref end
    if run.automation_ref then body.automation_ref = run.automation_ref end
    if row.status ~= "completed" then
        local message = type(row.error) == "string" and row.error ~= "" and row.error or row.status
        body.error = { code = row.status, message = message }
    end
    local duration = run_time.duration_ms(row.started_at, row.finished_at)
    if duration ~= nil then body.duration_ms = duration end
    local event = { type = event_type, role = "system", body = body,
        content = { content_type = "application/json", content_mode = "inline" },
        trace_context = body.trace_context,
        external = { external_source = "kickside.workflow_run", external_id = tostring(row.run_id),
            external_version = "1" }, }
    local _, append_err = append_event(tostring(row.workflow_id), event)
    if append_err then return nil, append_err end
    return true, nil
end

local function completion_of(row: any): (any?, any?)
    if type(row.creation_payload_json) ~= "string" or row.creation_payload_json == "" then return nil, nil end
    local payload, err = json.decode(row.creation_payload_json)
    if err or type(payload) ~= "table" then return nil, err or "invalid run creation payload" end
    return payload.completion, nil
end

-- Preserve complete UTF-8 code points; only a byte cut can leave an
-- incomplete final sequence. JSON escaping can require a second byte cut.
local function byte_prefix(message: string, limit: integer): string
    if #message <= limit then return message end
    local cut = message:sub(1, limit)
    local start = #cut
    while start > 0 and cut:byte(start) >= 128 and cut:byte(start) < 192 do start = start - 1 end
    local lead = cut:byte(start)
    local width = lead and (lead >= 240 and 4 or lead >= 224 and 3 or lead >= 192 and 2 or 1) or 1
    if #cut - start + 1 < width then return cut:sub(1, start - 1) end
    return cut
end

-- Called through a policy-free function boundary under the live run scope.
-- Claiming, audit publication and acknowledgement stay in the publisher frame.
function M.complete(row: any): (any?, any?)
    local completion, payload_err = completion_of(row)
    if payload_err then return nil, payload_err end
    if completion then
        local target, target_err = selected_component.open(completion.component_id,
            selected_component.ACCESS.WRITE, "kickside.workflows:run_completion")
        if target_err or not target then return nil, target_err or "completion target unavailable" end
        local envelope: any = { token = completion.token, run_id = row.run_id, dataflow_id = row.dataflow_id,
            flow_ref = { kind = "flow", id = row.workflow_id, version = tonumber(row.version) },
            status = row.status, started_at = row.started_at, ended_at = row.finished_at }
        if row.status == "completed" then
            local outputs, output_err = read_completion_output(row.dataflow_id)
            if output_err then return nil, output_err end
            if outputs and next(outputs) then envelope.outputs = outputs end
        else
            local message = byte_prefix(tostring(row.error or row.status), 4096)
            envelope.error = { code = row.status, message = message }
            local encoded, encode_err = json.encode(envelope.error)
            if encode_err or not encoded then return nil, encode_err or "completion error encoding failed" end
            while #encoded > 4096 do
                message = byte_prefix(message, math.max(0, #message - (#encoded - 4096)))
                envelope.error.message = message
                encoded, encode_err = json.encode(envelope.error)
                if encode_err or not encoded then return nil, encode_err or "completion error encoding failed" end
            end
        end
        local ack, callback_err = target:complete(envelope)
        if callback_err then return nil, callback_err end
        if type(ack) ~= "table" or ack.acknowledged ~= true then return nil, "completion was not acknowledged" end
    end
    return true, nil
end

-- Only maintenance_publish calls this after validating the claimed publication
-- token. The completion callback never receives the Component runtime capability.
local function refresh_public_meta(row: any): (boolean?, error?)
    if row.public_meta_refreshed_at ~= nil then return true, nil end
    local total, count_err = selected_admission.transaction(function(tx: any): (any?, any?)
        local rows, err = tx:query("SELECT terminal_runs FROM workflow_def_state WHERE workflow_id=$1",
            { row.workflow_id })
        if err then return nil, err end
        if type(rows) ~= "table" then
            return nil, errors.new({ kind = errors.INTERNAL, message = "workflow terminal total query returned no result",
                retryable = true })
        end
        return rows[1] and tonumber(rows[1].terminal_runs) or 0, nil
    end)
    if count_err then return nil, count_err end
    local updated, update_err = component.set_meta(tostring(row.workflow_id), {
        runs_total = total, last_run_at = selected_admission.now(),
        last_error = type(row.error) == "string" and row.error or "",
    }, { trusted_runtime = true })
    if update_err or not updated then return nil, update_err or errors.new({
        kind = errors.INTERNAL, message = "workflow public metadata write returned no result" }) end
    local receipt, receipt_err = selected_admission.transaction(function(tx: any): (any?, any?)
        return tx:execute([[UPDATE workflow_runs SET public_meta_refreshed_at=$1
            WHERE run_id=$2 AND terminal_event_token=$3]],
            { selected_admission.now(), row.run_id, row.terminal_event_token })
    end)
    if receipt_err then return nil, receipt_err end
    if not receipt or tonumber(receipt.rows_affected) ~= 1 then
        return nil, errors.new({ kind = errors.CONFLICT, message = "workflow metadata claim changed",
            retryable = true })
    end
    return true, nil
end

local function observe(client_instance: any, row: any): (any?, any?)
    local payload, payload_err = selected_admission.creation_payload(row)
    if payload_err or not payload then return nil, payload_err end
    return engine_api.run(client_instance, row, payload, function(current: any): (any?, any?)
        return selected_admission.merge(row, current, tostring(row.completion_check_token))
    end)
end

-- The claimed token fences each row action across the publisher and run frames.
function M.row_action(args: any): (any?, any?)
    if type(args) ~= "table" or (args.phase ~= "observe" and args.phase ~= "publish_event")
        or type(args.run_id) ~= "string" or type(args.token) ~= "string" then
        return nil, errors.new({ kind = errors.INVALID, message = "invalid maintenance row action" })
    end
    local column = args.phase == "observe" and "completion_check_token" or "terminal_event_token"
    local row, read_err = selected_admission.transaction(function(tx: any): (any?, any?)
        local rows, err = tx:query("SELECT * FROM workflow_runs WHERE run_id=$1 AND " .. column .. "=$2",
            { args.run_id, args.token })
        if err then return nil, err end
        if type(rows) ~= "table" then
            return nil, errors.new({ message = "workflow maintenance row query returned no rows result",
                kind = errors.INTERNAL, retryable = true })
        end
        return rows[1] or { stale = true }, nil
    end)
    if read_err or not row then return nil, read_err end
    if row.stale then return row, nil end
    if args.phase ~= "observe" and not (row.terminal_event_pending == true or row.terminal_event_pending == 1) then
        return { stale = true }, nil
    end
    if args.phase == "publish_event" then
        local emitted, emit_err = emit_terminal_event(row)
        if emit_err or not emitted then return nil, emit_err end
        return refresh_public_meta(row)
    end
    local cli, client_err = client_new()
    if client_err or not cli then return nil, client_err or "dataflow client unavailable" end
    local supported, support_err = engine_api.require_methods(cli)
    if support_err or not supported then return nil, support_err end
    return observe(cli, row)
end

local function run_identity(row: any): (any?, any?)
    local encoded, decode_err = json.decode(tostring(row.execution_identity_json or ""))
    if decode_err or type(encoded) ~= "table" or type(encoded.principal) ~= "table" then
        return nil, errors.new({ kind = errors.INVALID, message = "workflow run execution identity is invalid" })
    end
    return selected_identity.from_row(selected_identity.actor_key(encoded.principal), row.execution_identity_json)
end

local CLOSE_REASON: { [string]: string } = { cancelled = "cancelled", failed = "failed", terminated = "terminated" }

-- close_waits closes what the ended run left open for a person, under the run
-- identity. A run without a principal that can act reaches none of it.
local function close_waits(row: any): any?
    if type(row.dataflow_id) ~= "string" or row.dataflow_id == "" then return nil end
    local waits, read_err = selected_admission.transaction(function(tx: any): (any?, any?)
        return tx:query("SELECT node_id FROM dataflow_nodes WHERE dataflow_id=$1 AND type='kickside.blocks:await'"
            .. " AND status NOT IN ('template','pending','completed','skipped') LIMIT 1", { row.dataflow_id })
    end)
    if read_err then return read_err end
    if #(waits :: { any }) == 0 then return nil end
    local identity, identity_err = run_identity(row)
    if identity_err or not identity then
        log:warn("waits of an ended run stay open", { run_id = row.run_id, error = tostring(identity_err) })
        return nil
    end
    local _, close_err = selected_identity.run_as(identity, "kickside.workflows.runs:maintenance_close_waits",
        { dataflow_id = row.dataflow_id, reason = CLOSE_REASON[tostring(row.status)] or "ended" }, {
            deferred_owner = "kickside.workflows.runs:maintenance_tick_worker",
            execution_root = identity.component_id,
        })
    if close_err and errors.is(close_err, errors.PERMISSION_DENIED) then
        log:warn("waits of an ended run stay open", { run_id = row.run_id, error = tostring(close_err) })
        return nil
    end
    return close_err
end

local function finish_publication(row: any): (any?, any?)
    local close_err = close_waits(row)
    if close_err then return nil, close_err end
    return acknowledge_event(row)
end

local function run_row_action(row: any, phase: string, local_client: any?): (any?, any?)
    if local_client and phase == "observe" then return observe(local_client, row) end
    local args = { phase = phase, run_id = tostring(row.run_id),
        token = tostring(phase == "observe" and row.completion_check_token or row.terminal_event_token) }
    -- The framework service publishes an already-authorized terminal audit
    -- event. The run identity alone executes user behavior and engine reads.
    if phase == "publish" then
        local published, append_err
        if local_client then published, append_err = emit_terminal_event(row)
        else published, append_err = funcs.call("kickside.workflows.runs:maintenance_publish", {
            phase = "publish_event", run_id = args.run_id, token = args.token,
        }) end
        if append_err then return nil, append_err end
        if published ~= true then
            return nil, errors.new({ kind = errors.INTERNAL,
                message = "workflow terminal publisher returned no success result", retryable = true })
        end
        local completion, payload_err = completion_of(row)
        if payload_err then return nil, payload_err end
        if not completion then return finish_publication(row) end
        -- Component's boolean point read proves deletion without exposing data;
        -- an ACL-filtered miss cannot distinguish deletion from revoked access.
        local target_exists, target_err = component_exists(completion.component_id)
        if target_err then return nil, target_err end
        if target_exists == false then return finish_publication(row) end
    end
    local identity, identity_err = run_identity(row)
    if identity_err or not identity then return nil, identity_err end
    local actor = security.actor()
    if phase == "observe" and actor and actor:id() == selected_identity.actor_key(identity.principal) then
        return M.row_action(args)
    end
    local result, run_err = selected_identity.run_as(identity,
        phase == "publish" and "kickside.workflows.runs:maintenance_complete" or "kickside.workflows.runs:maintenance_row",
        phase == "publish" and row or args, {
        deferred_owner = "kickside.workflows.runs:maintenance_tick_worker",
        execution_root = identity.component_id,
    })
    if run_err then return nil, run_err end
    if phase == "publish" then
        if result ~= true then return nil, "completion returned no success result" end
        return finish_publication(row)
    end
    return result, nil
end

function M.tick(limit: number?, run_id: string?, recover: boolean?, dataflow_after: OrphanCursor?, count_cap_cursor: CountCapCursor?): (any?, any?)
    local runtime_policy, policy_err = selected_policy.policy()
    if policy_err or not runtime_policy then return nil, policy_err end
    local batch = (runtime_policy :: any).completion_batch :: integer
    local cap_number = math.floor(math.max(1, math.min(batch, tonumber(limit) or batch)))
    local cap = math.tointeger(cap_number)
    if cap == nil then return nil, "workflow maintenance batch limit is invalid" end
    local stats = { checked = 0, published = 0, failures = 0, pruned = 0 }
    local local_client: any = nil
    if dependencies.client_new then
        local cli, client_err = client_new()
        if client_err or not cli then return nil, client_err or "dataflow client unavailable" end
        local supported, support_err = selected_engine_api.require_methods(cli)
        if support_err or not supported then return nil, support_err end
        local_client = cli
    end
    local due, due_err = claim_due(false, cap, run_id, runtime_policy)
    if due_err then return nil, due_err end
    for _, row in ipairs(due or {}) do
        local _, observe_err = run_row_action(row, "observe", local_client)
        stats.checked = stats.checked + 1
        if observe_err then
            stats.failures = stats.failures + 1
            stats.last_error = observe_err
            log:warn("workflow status check failed", { run_id = row.run_id, error = tostring(observe_err) })
        end
    end
    local events, event_err = claim_due(true, cap, run_id, runtime_policy)
    if event_err then return nil, event_err end
    for _, row in ipairs(events or {}) do
        local _, publish_err = run_row_action(row, "publish", local_client)
        if publish_err then
            stats.failures = stats.failures + 1
            stats.last_error = publish_err
            log:warn("workflow terminal publication failed", { run_id = row.run_id, error = tostring(publish_err) })
        else stats.published = stats.published + 1 end
    end
    local pruned, prune_err, gates_pruned, undo_pruned, next_count_cap_cursor = M.prune_terminal(cap, count_cap_cursor)
    if prune_err then return nil, prune_err end
    stats.pruned = pruned :: integer
    stats.count_cap_cursor = next_count_cap_cursor
    if recover or dataflow_after then
        local after, orphans_removed, orphan_err = sweep_orphans(dataflow_after, cap)
        if orphan_err then return nil, orphan_err end
        stats.dataflow_after = after
        if orphans_removed > 0 then
            reclaim_sqlite_best_effort()
        end
    end
    -- Do not set continue_immediately solely because count_cap_cursor is non-nil:
    -- if >512 over-cap workflows are all grace-protected, maintenance_schedule
    -- returns the global earliest grace deadline (>0ms) so the loop sleeps instead
    -- of busy-spinning, whereas if any later workflow (#513+) is already eligible,
    -- maintenance_schedule returns <=0ms and the loop resumes from count_cap_cursor
    -- after a bounded 1ms yield.
    stats.continue_immediately = stats.dataflow_after ~= nil or (stats.pruned > 0)
        or (gates_pruned or 0) >= cap or (undo_pruned or 0) >= cap
    return stats, nil
end

function M.worker(args: any): (any?, any?)
    return M.tick(type(args) == "table" and args.limit or nil,
        type(args) == "table" and args.run_id or nil,
        not (type(args) == "table" and args.recover == false),
        type(args) == "table" and args.dataflow_after or nil,
        type(args) == "table" and args.count_cap_cursor or nil)
end

M.new = construct
return M
end

return construct({})
