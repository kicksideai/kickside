-- One gate row serializes reservations for an automation. Engine calls happen only
-- after this transaction commits; an unadmitted row still occupies capacity,
-- and a run that waits only for a person occupies none.
local sql = require("sql")
local uuid = require("uuid")
local errors = require("errors")
local json = require("json")
local logger = require("logger")
local store = require("store")
local store_state = require("store_state")
local row_limit = require("row_limit")
local run_insert = require("run_insert")
local policy = require("policy")
local run_time = require("run_time")
local maintenance_wake = require("maintenance_wake")
local wait_answers = require("wait_answers")

local M = {}
local log = logger:named("workflows.runs.admission")
local RUNS = "workflow_runs"
local GATE = "workflow_admission_gate"

M.RETENTION_TIMESTAMP = "COALESCE(finished_at,started_at)"
M.RETENTION_FILTER = [[status IN ('completed','failed','cancelled','terminated')
    AND ((NOT terminal_event_pending AND finished_at IS NOT NULL) OR dataflow_id IS NULL)]]
M._notify_wake = maintenance_wake.notify

local function validate_creation_payload(args: any): (any?, any?)
    local runtime_policy, policy_err = policy.policy()
    if policy_err or not runtime_policy then return nil, policy_err end
    local limit = (runtime_policy :: any).creation_payload_bytes
    if type(args.creation_payload_json) ~= "string" or args.creation_payload_json == "" then
        return nil, errors.new({ kind = errors.INVALID,
            message = "workflow run creation payload is missing" })
    end
    if #args.creation_payload_json > limit then
        return nil, errors.new({ kind = errors.INVALID,
            message = "workflow run creation payload exceeds " .. tostring(limit) .. " bytes" })
    end
    return runtime_policy, nil
end

local now = store_state.now

local function transaction(fn: any): (any?, any?)
    local db, open_err = store.open_db()
    if not db then return nil, open_err end
    local dbtype, type_err = db:type()
    if type_err then db:release(); return nil, type_err end
    local tx, begin_err = db:begin()
    if begin_err then db:release(); return nil, begin_err end
    local result, err = fn(tx, dbtype)
    if err then tx:rollback(); db:release(); return nil, err end
    local committed, commit_err = tx:commit()
    if not committed or commit_err then
        tx:rollback(); db:release()
        return nil, commit_err or "workflow transaction did not commit"
    end
    db:release()
    return result, nil
end

local function lookup(executor: any, workflow_id: string, trigger_id: string, dedup_key: string): (any?, any?)
    local rows, err = executor:query("SELECT * FROM " .. RUNS ..
        " WHERE workflow_id=$1 AND trigger_id=$2 AND dedup_key=$3 AND superseded_by IS NULL LIMIT 1",
        { workflow_id, trigger_id, dedup_key })
    if err then return nil, err end
    return rows and rows[1] or nil, nil
end

local function idempotency_conflict(): error
    return (errors.new({ kind = errors.CONFLICT, retryable = false,
        message = "workflow delivery idempotency key was reused with different input",
        details = { reason = "idempotency_conflict" } }) :: error)
end

local function check_admission_hash(row: any, admission_hash: string): error?
    if tostring(row.admission_hash or "") ~= admission_hash then return idempotency_conflict() end
    return nil
end

-- active_count counts the trigger's going runs up to limit. A run whose flow is
-- passivated and whose every waiting step is ended by a person does no work.
local function active_count(tx: any, dbtype: string, trigger_id: string, limit: number): (number?, any?)
    local postgres = dbtype == sql.type.POSTGRES
    local flow_id = postgres and "CAST(r.dataflow_id AS UUID)" or "r.dataflow_id"
    local arm_id = "COALESCE(" .. (postgres and "n.config->>'arm_id'" or "json_extract(n.config,'$.arm_id')") .. ",'')"
    local active = "r.trigger_id=$1 AND r.superseded_by IS NULL AND r.status IN ('pending','running')"
    local arms, arms_err = tx:query("SELECT DISTINCT " .. arm_id .. " AS arm_id FROM " .. RUNS .. " r"
        .. " JOIN dataflows d ON d.dataflow_id=" .. flow_id .. " AND d.status='waiting'"
        .. " JOIN dataflow_nodes n ON n.dataflow_id=d.dataflow_id AND n.status='waiting'"
        .. " WHERE " .. active, { trigger_id })
    if arms_err then return nil, arms_err end
    local params: { any } = { trigger_id }
    local marks: { string } = {}
    for _, row in ipairs(arms or {}) do
        local id = tostring(row.arm_id)
        local by_person, arm_err: any = false, nil
        if id ~= "" then by_person, arm_err = wait_answers.ended_by_person(id) end
        if arm_err then return nil, arm_err end
        if by_person then
            params[#params + 1] = id
            marks[#marks + 1] = "$" .. tostring(#params)
        end
    end
    local going = ""
    if #marks > 0 then
        local step = "SELECT 1 FROM dataflow_nodes n WHERE n.dataflow_id=d.dataflow_id AND n.status='waiting' AND "
            .. arm_id
        local persons = " IN (" .. table.concat(marks, ",") .. ")"
        going = " AND NOT EXISTS (SELECT 1 FROM dataflows d WHERE d.dataflow_id=" .. flow_id
            .. " AND d.status='waiting' AND EXISTS (" .. step .. persons .. ")"
            .. " AND NOT EXISTS (" .. step .. " NOT" .. persons .. "))"
    end
    params[#params + 1] = limit
    local rows, err = tx:query("SELECT r.run_id FROM " .. RUNS .. " r WHERE " .. active .. going
        .. " ORDER BY r.run_id LIMIT $" .. tostring(#params), params)
    if err then return nil, err end
    if type(rows) ~= "table" then return nil, "workflow active admission query returned no result" end
    return #rows, nil
end

local function make_run(args: any, id: string, dataflow_id: string, check_at: string): (any?, any?)
    if type(args.execution_identity_json) ~= "string" or args.execution_identity_json == "" then
        return nil, errors.new({ kind = errors.INVALID,
            message = "workflow run execution identity is required" })
    end
    local payload, payload_err = M.creation_payload({ run_id = id, dataflow_id = dataflow_id,
        version = args.version, creation_payload_json = args.creation_payload_json })
    if payload_err or not payload then return nil, payload_err end
    local timestamp = now()
    return { run_id = id, workflow_id = args.workflow_id, version = args.version,
        draft_def_seq = args.draft_def_seq, dataflow_id = dataflow_id,
        trigger_kind = args.trigger_kind or "binding", trigger_id = args.trigger_id,
        dedup_key = args.dedup_key, origin = args.origin or "automation", status = "pending",
        admission_hash = args.admission_hash,
        started_at = timestamp, invocation_id = args.invocation_id,
        binding_id = args.automation_revision and (args.binding_id or args.trigger_id) or nil,
        binding_revision = args.automation_revision, admission_state = "unadmitted",
        completion_check_at = check_at, execution_identity_json = args.execution_identity_json,
        creation_payload_json = args.creation_payload_json }, nil
end

function M.creation_payload(row: any): (any?, any?)
    if type(row.creation_payload_json) ~= "string" or row.creation_payload_json == "" then
        return nil, errors.new({ kind = errors.INVALID,
            message = "workflow run creation payload is missing" })
    end
    local payload, decode_err = json.decode(row.creation_payload_json)
    if decode_err or type(payload) ~= "table" then
        return nil, errors.new({ kind = errors.INVALID,
            message = "workflow run creation payload is invalid" })
    end
    local p = payload :: any
    if type(p.commands) ~= "table" or type(p.options) ~= "table"
        or type(p.input) ~= "table" or type(p.start_options) ~= "table"
        or tonumber(p.version) ~= tonumber(row.version)
        or p.options.dataflow_id ~= row.dataflow_id
        or type(p.options.metadata) ~= "table"
        or p.options.metadata.run_id ~= row.run_id then
        return nil, errors.new({ kind = errors.INVALID,
            message = "workflow run creation payload does not match its reservation" })
    end
    return p, nil
end

local function insert_record(tx: any, record: any): (any?, any?)
    local insert_err = run_insert.insert_tx(tx, record)
    if insert_err then return nil, insert_err end
    return { row = record, existing = false }, nil
end

local function insert_run(tx: any, args: any, id: string, dataflow_id: string, operation: string, check_at: string): (any?, any?)
    local record, record_err = make_run(args, id, dataflow_id, check_at)
    if record_err or not record then return nil, record_err end
    local encoded, encode_err = json.encode(record)
    if encode_err or type(encoded) ~= "string" then
        return nil, errors.new({ kind = errors.INTERNAL, retryable = true,
            message = "workflow run encoding failed: " .. tostring(encode_err) })
    end
    local size_err = row_limit.check(tostring(args.workflow_id), encoded, operation)
    if size_err then return nil, size_err end
    return insert_record(tx, record)
end

local function lock_gate(tx: any, dbtype: string, trigger_id: string): any?
    local _, gate_err = tx:execute("INSERT INTO " .. GATE ..
        " (trigger_id) VALUES ($1) ON CONFLICT(trigger_id) DO NOTHING", { trigger_id })
    if gate_err then return gate_err end
    local suffix = dbtype == sql.type.POSTGRES and " FOR UPDATE" or ""
    local _, lock_err = tx:query("SELECT trigger_id FROM " .. GATE .. " WHERE trigger_id=$1" .. suffix,
        { trigger_id })
    return lock_err
end

local function notify_maintenance(operation: string, row: any): (boolean?, error?)
    local woken, wake_err = M._notify_wake()
    if not wake_err then return woken, nil end
    -- The write is already durably committed. When the singleton maintenance
    -- owner is temporarily unreachable (e.g. during owner failover), recovery
    -- scans committed rows on boot. Still propagate non-UNAVAILABLE errors so
    -- authorization or wiring defects fail loudly.
    if errors.is(wake_err, errors.UNAVAILABLE) then
        log:warn("workflow maintenance wake deferred after commit", {
            operation = operation,
            run_id = type(row) == "table" and row.run_id or nil,
            error = tostring(wake_err),
        })
        return false, nil
    end
    return nil, wake_err
end

local function wake_if_pending(row: any, operation: string): (boolean?, error?)
    if type(row) ~= "table" then return true, nil end
    if row.status == "pending" or row.status == "running" or row.terminal_event_pending == true then
        return notify_maintenance(operation, row)
    end
    return true, nil
end

function M.find(workflow_id: string, trigger_id: string, dedup_key: string,
    admission_hash: string?): (any?, any?)
    local db, err = store.open_db()
    if not db then return nil, err end
    local row, read_err = lookup(db, workflow_id, trigger_id, dedup_key)
    db:release()
    if read_err then return nil, read_err end
    if not row then return nil, nil end
    if admission_hash ~= nil and (type(admission_hash) ~= "string" or admission_hash == "") then
        return nil, errors.new({ kind = errors.INVALID, message = "canonical admission hash is required" })
    end
    local mismatch = admission_hash and check_admission_hash(row, admission_hash) or nil
    if mismatch then return nil, mismatch end
    local _, wake_err = wake_if_pending(row, "find")
    if wake_err then return nil, wake_err end
    return { row = row, existing = true }, nil
end

function M.reserve(args: any): (any?, any?)
    local runtime_policy, payload_err = validate_creation_payload(args)
    if payload_err then return nil, payload_err end
    if type(args.workflow_id) ~= "string" or args.workflow_id == "" then
        return nil, errors.new({ kind = errors.INVALID, message = "workflow owner is required" })
    end
    local trigger_id = args.trigger_id
    local dedup_key = args.dedup_key
    local admission_hash = args.admission_hash
    if dedup_key ~= nil and trigger_id == nil then
        return nil, errors.new({ kind = errors.INVALID, message = "dedup_key requires trigger_id" })
    end
    if admission_hash ~= nil and (type(dedup_key) ~= "string" or dedup_key == ""
        or type(admission_hash) ~= "string" or admission_hash == "") then
        return nil, errors.new({ kind = errors.INVALID,
            message = "dedup_key and canonical admission hash are required" })
    end
    if trigger_id and dedup_key then
        local fast, fast_err = M.find(tostring(args.workflow_id), tostring(trigger_id), tostring(dedup_key), admission_hash)
        if fast_err then return nil, fast_err end
        if fast then return fast, nil end
    end
    local result, transaction_err = transaction(function(tx: any, dbtype: string): (any?, any?)
        local gate_id = type(trigger_id) == "string" and trigger_id ~= ""
            and trigger_id or "workflow:" .. tostring(args.workflow_id)
        local gate_err = lock_gate(tx, dbtype, gate_id)
        if gate_err then return nil, gate_err end
        if trigger_id and dedup_key then
            local existing, dedup_err = lookup(tx, args.workflow_id, trigger_id, dedup_key)
            if dedup_err then return nil, dedup_err end
            if existing then
                if admission_hash ~= nil then
                    local mismatch = check_admission_hash(existing, admission_hash)
                    if mismatch then return nil, mismatch end
                end
                return { row = existing, existing = true }, nil
            end
        end
        if trigger_id and (args.trigger_kind or "binding") == "binding" then
            local max_inflight = (runtime_policy :: any).max_inflight_runs :: number
            if args.max_active_runs ~= nil then max_inflight = math.min(max_inflight, args.max_active_runs) end
            local count, count_err = active_count(tx, dbtype, trigger_id, max_inflight)
            if count_err then return nil, count_err end
            if count >= max_inflight then return { capacity = true }, nil end
        end
        local id, dataflow_id = args.run_id or uuid.v4(), args.dataflow_id or uuid.v4()
        local check_at = now(((runtime_policy :: any).admission_timeout_ms :: integer) / 1000)
        return insert_run(tx, args, id, dataflow_id, "run_admission", check_at)
    end)
    if transaction_err or not result then return nil, transaction_err end
    local _, wake_err = wake_if_pending((result :: any).row, "reserve")
    if wake_err then return nil, wake_err end
    return result, nil
end

local TERMINAL = { completed = "completed", failed = "failed", cancelled = "cancelled", terminated = "terminated" }

function M.terminal_status(status: any): string?
    return type(status) == "string" and TERMINAL[status] or nil
end

function M.merge(row: any, observation: any, token: string?): (any?, any?)
    local status = type(observation) == "table" and observation.status or nil
    local terminal = M.terminal_status(status)
    if status ~= "running" and status ~= "waiting" and not terminal then return { admitted = false, pending = true }, nil end
    local next_check_at: string? = nil
    if not terminal and not token then
        local policy_err: any
        local runtime_policy: any
        runtime_policy, policy_err = policy.policy()
        if policy_err or not runtime_policy then return nil, policy_err end
        local elapsed_ms = run_time.delta_ms(row.started_at, now()) or 0
        local delay_ms = policy.next_completion_delay(runtime_policy, elapsed_ms)
        next_check_at = now(delay_ms / 1000)
    end
    local merged, merge_err = transaction(function(tx: any): (any?, any?)
        if terminal then
            local message = observation.error
            if message == nil or message == "" then
                local engines, engine_err = tx:query("SELECT metadata FROM dataflows WHERE dataflow_id=$1", { row.dataflow_id })
                if engine_err then return nil, engine_err end
                local metadata = engines and engines[1] and engines[1].metadata or nil
                if type(metadata) == "string" then
                    local decoded, decode_err = json.decode(metadata)
                    if decode_err then return nil, decode_err end
                    metadata = decoded
                end
                if type(metadata) == "table" then
                    message = metadata.error
                end
            end
            local outer_id, inner_at, inner_id = tostring(message or ""):match("^Node %[([^%]]+)%] failed:%s*()Node %[([^%]]+)%] failed")
            if outer_id and inner_id == outer_id and inner_at then message = tostring(message):sub(inner_at) end
            local params: { any } = { terminal, now(), tostring(message or ""), row.run_id }
            local terminal_suffix = token and " AND completion_check_token=$5" or ""
            if token then params[5] = token end
            local changed, err = tx:query("UPDATE " .. RUNS ..
                " SET admission_state='admitted',status=$1,finished_at=$2,"
                .. "error=$3,terminal_event_pending=TRUE,terminal_event_check_at=$2,completion_check_at=NULL"
                .. " WHERE run_id=$4 AND status IN ('pending','running')" .. terminal_suffix
                .. " RETURNING workflow_id", params)
            if err then return nil, err end
            if type(changed) ~= "table" then
                return nil, errors.new({ kind = errors.INTERNAL, message = "workflow terminal update returned no rows",
                    retryable = true })
            end
            if changed[1] then
                local _, count_err = tx:execute([[UPDATE workflow_def_state
                    SET terminal_runs=terminal_runs+1 WHERE workflow_id=$1]], { changed[1].workflow_id })
                if count_err then return nil, count_err end
            else
                -- A concurrent callback can commit first. Record admission while preserving terminal status.
                local mark_suffix = token and " AND completion_check_token=$2" or ""
                local _, mark_err = tx:execute("UPDATE " .. RUNS ..
                    " SET admission_state='admitted' WHERE run_id=$1 AND admission_state='unadmitted'" .. mark_suffix,
                    token and { row.run_id, token } or { row.run_id })
                if mark_err then return nil, mark_err end
            end
            local rows, read_err = tx:query("SELECT status,admission_state FROM " .. RUNS .. " WHERE run_id=$1", { row.run_id })
            if read_err then return nil, read_err end
            local current = rows and rows[1] or nil
            return { admitted = current and current.admission_state == "admitted" or false,
                terminal = current and TERMINAL[tostring(current.status)] ~= nil or false, changed = changed[1] ~= nil }, nil
        end
        -- changed marks the one observation that admits the run.
        local open_run = "(status='pending' OR (admission_state='unadmitted' AND status='running'))"
        local query = "UPDATE " .. RUNS .. " SET admission_state='admitted',status='running'"
        local params: { any }
        if token then
            params = { row.run_id, token }
            query = query .. " WHERE run_id=$1 AND " .. open_run .. " AND completion_check_token=$2"
        else
            params = { next_check_at, row.run_id }
            query = query .. ",completion_check_at=$1 WHERE run_id=$2 AND " .. open_run
        end
        local result, err = tx:execute(query, params)
        if err then return nil, err end
        local rows, read_err = tx:query("SELECT status,admission_state FROM " .. RUNS .. " WHERE run_id=$1", { row.run_id })
        if read_err then return nil, read_err end
        local current = rows and rows[1] or nil
        return { admitted = current and current.admission_state == "admitted" or false,
            changed = (tonumber(result and result.rows_affected) or 0) > 0 }, nil
    end)
    if merge_err or not merged then return nil, merge_err end
    local _, wake_err = notify_maintenance("merge", row)
    if wake_err then return nil, wake_err end
    return merged, nil
end

local SQLITE_VACUUM_PAGES = 2048

-- Reclaim a bounded slice of SQLite freelist pages and checkpoint the WAL
-- outside any transaction. Safe no-op on PostgreSQL.
function M.reclaim_sqlite_pages(max_pages: integer?): (boolean, error?)
    local db, open_err = store.open_db()
    if not db then return false, open_err end
    local dbtype, type_err = db:type()
    if type_err then
        db:release()
        return false, errors.wrap(type_err, "workflow SQLite vacuum dialect lookup failed")
    end
    if dbtype ~= sql.type.SQLITE then
        db:release()
        return false, nil
    end
    local pages = SQLITE_VACUUM_PAGES
    if max_pages ~= nil then
        if type(max_pages) ~= "number" or max_pages < 1 or max_pages ~= math.floor(max_pages) or max_pages > 4096 then
            db:release()
            return false, (errors.new({ kind = errors.INVALID, retryable = false,
                message = "max_pages must be an integer in [1,4096]" }) :: error)
        end
        pages = math.floor(max_pages) :: integer
    end
    local _, vac_err = db:execute("PRAGMA incremental_vacuum(" .. tostring(pages) .. ")")
    if vac_err then
        db:release()
        return false, errors.wrap(vac_err, "workflow SQLite incremental_vacuum failed")
    end
    local _, ckpt_err = db:query("PRAGMA wal_checkpoint(PASSIVE)")
    db:release()
    if ckpt_err then
        return false, errors.wrap(ckpt_err, "workflow SQLite wal_checkpoint failed")
    end
    return true, nil
end

M.now = now
M.transaction = transaction
return M
