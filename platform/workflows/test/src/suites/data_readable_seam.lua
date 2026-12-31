-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Actor-scoped seam for kickside.workflows.data:readable end-to-end tests.

local contract = require("contract")
local security = require("security")
local json = require("json")
local uuid = require("uuid")
local repo = require("workflow_repo")
local workflow = require("workflow")
local version_publish = require("version_publish")
local version_read = require("version_read")
local store = require("store")
local caller_first = require("caller_first")
local compiler = require("compiler")

type Map = { [string]: any }

local SNAPSHOT_OUTPUT_SCHEMA: Map = {
    type = "object",
    properties = {
        generated_at = { type = "string", format = "date-time" },
        summary = {
            type = "object",
            title = "KPI Summary",
            description = "Top-level quality metrics",
            required = { "total_runs", "pass_rate", "open_failures" },
            properties = {
                total_runs = { type = "integer" },
                pass_rate = { type = "number" },
                open_failures = { type = "integer" },
            },
        },
        by_area = {
            type = "array",
            title = "By Area",
            items = {
                type = "object",
                required = { "area", "passed", "failed", "pass_rate" },
                properties = {
                    area = { type = "string" },
                    passed = { type = "integer" },
                    failed = { type = "integer" },
                    pass_rate = { type = "number" },
                },
            },
        },
        recent_runs = {
            type = "array",
            title = "Recent Runs",
            items = {
                type = "object",
                required = { "id", "area", "status", "duration_ms", "started_at" },
                properties = {
                    id = { type = "string" },
                    area = { type = "string" },
                    status = { type = "string" },
                    duration_ms = { type = "integer" },
                    started_at = { type = "string", format = "date-time" },
                    note = { type = "string" },
                },
            },
        },
    },
}

local function actor_seam(args: Map): Map
    local op = tostring(args.op or "")
    local actor = security.actor()
    local aid = actor and actor:id() or ""

    if op == "discover" then
        local impls, err = contract.find_implementations("kickside.data:readable")
        return { ok = err == nil, impls = impls, err = err and tostring(err) or nil }
    elseif op == "create_and_publish" then
        local created, cerr = repo.create(args.title or "AQA Health Snapshot")
        if cerr or not created then return { ok = false, err = tostring(cerr) } end
        local wid = tostring(created.id)
        local commands: { Map } = {
            { type = "node.add", body = { id = "start", kind = "start", title = "Start", config = { input_schema = { type = "object" } } } },
            { type = "node.add", body = { id = "snap", kind = "block", title = "Snapshot", ref = "app:block.dashboard_snapshot" } },
            { type = "node.add", body = { id = "finish", kind = "finish", title = "Finish", config = { output_schema = args.output_schema or SNAPSHOT_OUTPUT_SCHEMA } } },
            { type = "edge.add", body = { id = "e1", source_id = "start", target_id = "snap" } },
            { type = "edge.add", body = { id = "e2", source_id = "snap", target_id = "finish" } },
        }
        local _, aerr = workflow.apply(wid, commands, aid)
        if aerr then return { ok = false, err = tostring(aerr) } end
        if args.description then
            local _, derr = repo.set_workflow_description(wid, args.description)
            if derr then return { ok = false, err = tostring(derr) } end
        end
        if args.draft_only then
            return { ok = true, id = wid }
        end
        local pub, perr = version_publish.publish(wid, aid)
        if perr or not pub or pub.ok ~= true then
            return { ok = false, err = tostring(perr or (pub and json.encode(pub.errors)) or "publish failed") }
        end
        return { ok = true, id = wid, version = pub.version }
    elseif op == "run_to_completion" then
        local wid = tostring(args.workflow_id)
        local version_num = tonumber(args.version) or 1
        local ver, verr = version_read.get(wid, version_num)
        if verr or not ver then return { ok = false, err = tostring(verr or "version missing") } end
        local run_id = uuid.v4()
        local dataflow_id = uuid.v4()
        local commands, _, remint_err = compiler.remint(ver.compiled_commands, uuid.v4, {}, {
            run_id = run_id, dataflow_id = dataflow_id, version = version_num,
            workflow_stack = { wid }, depth = 0,
        })
        if remint_err or not commands then return { ok = false, err = tostring(remint_err) } end
        local cli, cli_err = caller_first.new()
        if cli_err or not cli then return { ok = false, err = tostring(cli_err) } end
        local _, create_err = cli:create_workflow(commands, {
            dataflow_id = dataflow_id,
            type = "workflow",
            metadata = {
                run_id = run_id,
                origin = "published",
                resume_handler = "kickside.workflows.runs:resume",
                flow_ref = { kind = "flow", id = wid, version = version_num },
            },
        })
        if create_err then return { ok = false, err = tostring(create_err) } end
        local exec_res, exec_err = cli:execute(dataflow_id, {})
        if exec_err or not exec_res or exec_res.success ~= true then
            return { ok = false, err = tostring(exec_err or "execute failed") }
        end
        local db, db_err = store.open_db()
        if db_err or not db then return { ok = false, err = tostring(db_err) } end
        local started = "2026-12-23T11:59:00Z"
        local finished = "2026-12-23T12:00:00Z"
        local _, ins_err = db:execute(
            [[INSERT INTO workflow_runs (run_id, workflow_id, version, dataflow_id, trigger_kind, origin, status, started_at, finished_at, admission_state)
              VALUES ($1, $2, $3, $4, 'manual', 'published', 'completed', $5, $6, 'admitted')]],
            { run_id, wid, version_num, dataflow_id, started, finished }
        )
        db:release()
        if ins_err then return { ok = false, err = tostring(ins_err) } end
        return { ok = true, run_id = run_id, dataflow_id = dataflow_id }
    elseif op == "grant_access" then
        local db, db_err = store.open_db()
        if db_err or not db then return { ok = false, err = tostring(db_err) } end
        local wid = tostring(args.workflow_id)
        local _, gerr = db:execute(
            [[INSERT INTO kickside_component_access (access_id, subject_id, component_id, source_component_id, access_mask, inherited, subject_type, created_at)
              VALUES ($1, $2, $3, $4, $5, 0, 'user', '2026-12-23T12:00:00Z')]],
            { uuid.v4(), tostring(args.subject_id), wid, wid, tonumber(args.mask) or 1 }
        )
        db:release()
        if gerr then return { ok = false, err = tostring(gerr) } end
        return { ok = true }
    elseif op == "call_readable" then
        local def, derr = contract.get("kickside.data:readable")
        if derr or not def then return { ok = false, err = tostring(derr or "contract missing") } end
        local inst, oerr = (def :: any):open("kickside.workflows.data:readable")
        if oerr or not inst then return { ok = false, err = tostring(oerr or "open failed") } end
        local method = tostring(args.method)
        local res, cerr = (inst :: any)[method](inst, args.payload or {})
        if cerr then return { ok = false, err = tostring(cerr) } end
        return { ok = true, result = res }
    end
    return { ok = false, err = "unknown op: " .. op }
end

return { actor_seam = actor_seam }
