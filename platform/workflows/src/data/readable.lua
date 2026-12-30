-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- kickside.data:readable implementation over latest completed outputs of
-- published KickSide Workflows. Every method enforces caller READ access via
-- the component ACL before reading any version, run, or output payload.

local json = require("json")
local security = require("security")
local time = require("time")
local types = require("types")
local store = require("store")
local workflow_repo = require("workflow_repo")
local version_read = require("version_read")
local component = require("component")
local data_reader = require("data_reader")
local dataflow_consts = require("dataflow_consts")
local schema_extract = require("schema_extract")
local query_engine = require("query_engine")

type Map = { [string]: any }

local function data_error(code: string, message: any, retriable: boolean, scope: string, details: Map?): Map
    local err_obj: Map = {
        code = code,
        message = tostring(message or code),
        retriable = retriable,
        scope = scope,
    }
    if type(details) == "table" then err_obj.details = details end
    return { success = false, error = err_obj }
end

local function not_found_error(target: any): Map
    return data_error("not_found", "workflow target not found: " .. tostring(target or ""), false, "item")
end

local function infra_error(message: any): Map
    return data_error("provider_unavailable", message, true, "provider", { reason = "infrastructure" })
end

local function construct(dependencies: any?): Map
    local deps: Map = type(dependencies) == "table" and (dependencies :: Map) or {}
    local selected_repo = deps.workflow_repo or workflow_repo
    local selected_version_read = deps.version_read or version_read
    local selected_store = deps.store or store
    local selected_component_query = deps.component_query or component.query
    local selected_data_reader = deps.data_reader or data_reader
    local selected_actor = deps.security_actor or security.actor
    local selected_now = deps.now or function(): any return time.now() end

    local M: Map = {}

    local function has_actor(): boolean
        local actor = selected_actor()
        if not actor then return false end
        local id = actor:id()
        return type(id) == "string" and id ~= ""
    end

    local function latest_completed_run(workflow_id: string): (Map?, any?)
        local db, db_err = selected_store.open_db()
        if db_err or not db then return nil, db_err or "workflows database unavailable" end
        local rows, qerr = db:query(
            "SELECT run_id, workflow_id, version, dataflow_id, status, started_at, finished_at FROM "
            .. types.TABLES.RUNS
            .. " WHERE workflow_id = $1 AND version > 0 AND status = $2 "
            .. "ORDER BY COALESCE(finished_at, started_at) DESC, started_at DESC, run_id DESC LIMIT 1",
            { workflow_id, types.RUN_STATUS.COMPLETED }
        )
        db:release()
        if qerr then return nil, qerr end
        if type(rows) ~= "table" or not rows[1] then return nil, nil end
        return rows[1] :: Map, nil
    end

    local function latest_completed_runs_batch(workflow_ids: { string }): ({ [string]: Map }?, any?)
        local out: { [string]: Map } = {}
        if #workflow_ids == 0 then return out, nil end
        local db, db_err = selected_store.open_db()
        if db_err or not db then return nil, db_err or "workflows database unavailable" end
        local CHUNK = 250
        for start = 1, #workflow_ids, CHUNK do
            local params: { any } = {}
            local placeholders: { string } = {}
            for i = start, math.min(#workflow_ids, start + CHUNK - 1) do
                params[#params + 1] = workflow_ids[i]
                placeholders[#placeholders + 1] = "$" .. tostring(#params)
            end
            params[#params + 1] = types.RUN_STATUS.COMPLETED
            local status_param = "$" .. tostring(#params)
            local rows, qerr = db:query(
                "SELECT run_id, workflow_id, version, dataflow_id, status, started_at, finished_at FROM ("
                .. "SELECT run_id, workflow_id, version, dataflow_id, status, started_at, finished_at, "
                .. "ROW_NUMBER() OVER (PARTITION BY workflow_id ORDER BY COALESCE(finished_at, started_at) DESC, started_at DESC, run_id DESC) AS rn "
                .. "FROM " .. types.TABLES.RUNS
                .. " WHERE workflow_id IN (" .. table.concat(placeholders, ",") .. ") AND version > 0 AND status = " .. status_param
                .. ") ranked WHERE rn = 1",
                params
            )
            if qerr then db:release(); return nil, qerr end
            for _, row in ipairs(type(rows) == "table" and (rows :: { any }) or {}) do
                if type(row) == "table" then
                    local r = row :: Map
                    local wid = tostring(r.workflow_id or "")
                    if wid ~= "" then out[wid] = r end
                end
            end
        end
        db:release()
        return out, nil
    end

    local function needs_runtime_sub_targets(output_schema: any): boolean
        if type(output_schema) ~= "table" then return true end
        local s = output_schema :: Map
        if type(s.properties) == "table" and next(s.properties :: Map) ~= nil then
            return false
        end
        if s.additionalProperties == false then
            return false
        end
        local raw_type = s.type
        if type(raw_type) == "string" then
            return raw_type == "object"
        elseif type(raw_type) == "table" then
            local has_object = false
            local has_other = false
            for _, entry in ipairs(raw_type :: { any }) do
                if entry == "object" then
                    has_object = true
                elseif entry ~= "null" and type(entry) == "string" then
                    has_other = true
                end
            end
            return has_object or not has_other
        end
        return s.items == nil
    end

    local function workflow_description(workflow_id: string): (string, any?)
        local db, db_err = selected_store.open_db()
        if db_err or not db then return "", db_err or "workflows database unavailable" end
        local rows, qerr = db:query(
            "SELECT description FROM " .. types.TABLES.STATE .. " WHERE workflow_id = $1 LIMIT 1",
            { workflow_id }
        )
        db:release()
        if qerr then return "", qerr end
        if type(rows) == "table" and rows[1] and type((rows[1] :: Map).description) == "string" then
            return (rows[1] :: Map).description :: string, nil
        end
        return "", nil
    end

    local function workflow_title(workflow_id: string): (string, any?)
        local rows, err = selected_component_query({
            component_ids = { workflow_id },
            impl_ids = { types.WORKFLOW_IMPL },
            include = { meta = true },
            limit = 1,
        })
        if err then return "", err end
        local row = type(rows) == "table" and rows[1] or nil
        if type(row) ~= "table" then return "Untitled workflow", nil end
        local meta = type((row :: Map).meta) == "table" and ((row :: Map).meta :: Map) or {}
        if type(meta.title) == "string" and meta.title ~= "" then
            return meta.title :: string, nil
        end
        return "Untitled workflow", nil
    end

    local function read_run_output(run: Map?): (any?, any?)
        if not run then return nil, nil end
        local df_id = run.dataflow_id
        if type(df_id) ~= "string" or df_id == "" then return nil, nil end
        local query_builder, qerr = selected_data_reader.with_dataflow(df_id)
        if qerr then return nil, qerr end
        if not query_builder then return nil, nil end
        local rows, err = query_builder
            :with_data_types(dataflow_consts.DATA_TYPE.WORKFLOW_OUTPUT)
            :fetch_options({ content = true, metadata = true, resolve_references = true })
            :order_by("created_at", "ASC")
            :all()
        if err then return nil, err end
        if type(rows) ~= "table" or #(rows :: { any }) == 0 then return nil, nil end

        local chosen: Map? = nil
        local fallback: Map? = nil
        for _, raw in ipairs(rows :: { any }) do
            if type(raw) == "table" then
                local row = raw :: Map
                if tostring(row.discriminator or "") ~= "error" then
                    local md = type(row.metadata) == "table" and (row.metadata :: Map) or {}
                    local key = tostring(row.key or md.key or "")
                    if key == "result" then
                        chosen = row
                    else
                        fallback = row
                    end
                end
            end
        end
        local selected = chosen or fallback
        if not selected then return nil, nil end
        local raw_content = selected.content
        if type(raw_content) == "string" then
            local decoded, decode_err = json.decode(raw_content)
            if not decode_err then raw_content = decoded end
        end
        return schema_extract.unwrap_output(raw_content), nil
    end

    local function check_read_and_published(workflow_id: string): (Map?, boolean, any?)
        local access_err = selected_repo.require_access(workflow_id, selected_repo.ACCESS.READ)
        if access_err then
            return nil, false, nil
        end
        local source, src_err = selected_version_read.get_source(workflow_id)
        if src_err then
            return nil, false, src_err
        end
        if type(source) ~= "table" then
            return nil, false, nil
        end
        return source :: Map, true, nil
    end

    -- Resolve target id (`workflow:<id>` or `workflow:<id>.<field>`) after checking READ ACL.
    local function resolve_target(target_id: any): (Map?, Map?)
        if not has_actor() then
            return nil, not_found_error(target_id)
        end
        local rest, split_wid, split_field = schema_extract.parse_target(target_id)
        if not rest then
            return nil, not_found_error(target_id)
        end

        local workflow_id: string? = nil
        local field_name: string? = nil
        local source: Map? = nil

        local root_src, root_ok, root_err = check_read_and_published(rest)
        if root_err then return nil, infra_error(root_err) end
        if root_ok and root_src then
            workflow_id = rest
            field_name = nil
            source = root_src
        elseif split_wid and split_field then
            local sub_src, sub_ok, sub_err = check_read_and_published(split_wid)
            if sub_err then return nil, infra_error(sub_err) end
            if sub_ok and sub_src then
                workflow_id = split_wid
                field_name = split_field
                source = sub_src
            end
        end

        if not workflow_id or not source then
            return nil, not_found_error(target_id)
        end

        local iface = type(source.interface) == "table" and (source.interface :: Map) or {}
        local output_schema = iface.output_schema
        local run, run_err = latest_completed_run(workflow_id)
        if run_err then return nil, infra_error(run_err) end

        local payload, out_err = read_run_output(run)
        if out_err then return nil, infra_error(out_err) end

        local sub_meta: Map? = nil
        if field_name then
            local subs = schema_extract.sub_targets(output_schema, payload)
            for _, sub in ipairs(subs) do
                if sub.field == field_name then
                    sub_meta = sub
                    break
                end
            end
            if not sub_meta then
                return nil, not_found_error(target_id)
            end
        end

        local wf_title, title_err = workflow_title(workflow_id)
        if title_err then return nil, infra_error(title_err) end
        local wf_desc, desc_err = workflow_description(workflow_id)
        if desc_err then return nil, infra_error(desc_err) end

        local target_schema = schema_extract.target_schema(output_schema, field_name)
        local raw_rows = schema_extract.raw_rows(payload, field_name, target_schema)
        local columns = schema_extract.extract_columns(target_schema, raw_rows)
        local run_id = run and type(run.run_id) == "string" and run.run_id ~= "" and (run.run_id :: string) or nil
        local normalized_rows = schema_extract.normalize_rows(raw_rows, columns, run_id)
        local key, unique = schema_extract.detect_key(columns, target_schema, normalized_rows)
        local columns_version = schema_extract.columns_version(columns, key)
        local data_version = run_id or "none"

        local title = wf_title
        local description = wf_desc
        if field_name and sub_meta then
            local suffix = type(sub_meta.title_label) == "string" and sub_meta.title_label ~= ""
                and (sub_meta.title_label :: string) or field_name
            title = wf_title .. " — " .. suffix
            if type(sub_meta.description) == "string" and sub_meta.description ~= "" then
                description = sub_meta.description :: string
            end
        end

        return {
            target = schema_extract.target_id(workflow_id, field_name),
            workflow_id = workflow_id,
            field_name = field_name,
            title = title,
            description = description ~= "" and description or nil,
            columns = columns,
            rows = normalized_rows,
            key = key,
            unique = unique,
            columns_version = columns_version,
            data_version = data_version,
        }, nil
    end

    local function matches_query(id: string, title: string, query_str: string?): boolean
        if not query_str or query_str == "" then return true end
        local needle = query_str:lower()
        return id:lower():find(needle, 1, true) ~= nil or title:lower():find(needle, 1, true) ~= nil
    end

    -- ── kickside.data:readable methods ───────────────────────────────────────

    function M.list(request: any): Map
        if request ~= nil and type(request) ~= "table" then
            return data_error("invalid_request", "list request must be an object", false, "item")
        end
        local req: Map = type(request) == "table" and (request :: Map) or {}
        for k, _ in pairs(req) do
            if k ~= "query" then
                return data_error("invalid_request", "unknown list field: " .. tostring(k), false, "item")
            end
        end
        local q: string? = nil
        if req.query ~= nil then
            if type(req.query) ~= "string" then
                return data_error("invalid_request", "query must be a string", false, "item")
            end
            q = req.query :: string
        end

        if not has_actor() then
            return { success = true, targets = {} }
        end

        local targets: { Map } = {}
        local offset = 0
        while true do
            local rows, err, next_offset = selected_repo.list({
                published_only = true,
                limit = 100,
                offset = offset,
                include_interface = false,
                include_published_interface = true,
                include_preview = false,
                include_runs = false,
            })
            if err then
                return infra_error(err)
            end
            local page_wfs: { Map } = {}
            local untyped_ids: { string } = {}
            local untyped_seen: { [string]: boolean } = {}
            for _, raw_wf in ipairs(type(rows) == "table" and (rows :: { any }) or {}) do
                if type(raw_wf) == "table" then
                    local wf = raw_wf :: Map
                    local wid = tostring(wf.id or "")
                    if wid ~= "" and wf.deleting_at == nil then
                        page_wfs[#page_wfs + 1] = wf
                        local pub_iface = type(wf.published_interface) == "table" and (wf.published_interface :: Map) or {}
                        if needs_runtime_sub_targets(pub_iface.output_schema) and not untyped_seen[wid] then
                            untyped_seen[wid] = true
                            untyped_ids[#untyped_ids + 1] = wid
                        end
                    end
                end
            end

            local latest_runs: { [string]: Map } = {}
            if #untyped_ids > 0 then
                local batched_runs, runs_err = latest_completed_runs_batch(untyped_ids)
                if runs_err then
                    return infra_error(runs_err)
                end
                latest_runs = batched_runs or {}
            end

            for _, wf in ipairs(page_wfs) do
                local wid = tostring(wf.id or "")
                local wf_title = type(wf.title) == "string" and wf.title ~= "" and (wf.title :: string) or "Untitled workflow"
                local wf_desc = type(wf.description) == "string" and wf.description ~= "" and (wf.description :: string) or nil
                local root_id = schema_extract.target_id(wid, nil)
                if matches_query(root_id, wf_title, q) then
                    local entry: Map = {
                        id = root_id,
                        title = wf_title,
                        loadable = false,
                    }
                    if wf_desc then entry.description = wf_desc end
                    targets[#targets + 1] = entry
                end

                local pub_iface = type(wf.published_interface) == "table" and (wf.published_interface :: Map) or {}
                local output_schema = pub_iface.output_schema
                local payload: any = nil
                -- The latest completed run supplies the fields a Finish output schema leaves open.
                local latest_run = latest_runs[wid]
                if latest_run then
                    local out_payload, out_err = read_run_output(latest_run)
                    if out_err then
                        return infra_error(out_err)
                    end
                    payload = out_payload
                end
                for _, sub in ipairs(schema_extract.sub_targets(output_schema, payload)) do
                    local sub_id = schema_extract.target_id(wid, sub.field :: string)
                    local suffix = type(sub.title_label) == "string" and sub.title_label ~= ""
                        and (sub.title_label :: string) or (sub.field :: string)
                    local sub_title = wf_title .. " — " .. suffix
                    local sub_desc = (type(sub.description) == "string" and sub.description ~= "")
                        and (sub.description :: string) or wf_desc
                    if matches_query(sub_id, sub_title, q) then
                        local entry: Map = {
                            id = sub_id,
                            title = sub_title,
                            loadable = false,
                        }
                        if sub_desc then entry.description = sub_desc end
                        targets[#targets + 1] = entry
                    end
                end
            end
            if type(next_offset) ~= "number" or next_offset <= offset then break end
            offset = next_offset
        end

        table.sort(targets, function(a: Map, b: Map): boolean
            return tostring(a.id) < tostring(b.id)
        end)

        return {
            success = true,
            targets = targets,
        }
    end

    function M.describe(request: any): Map
        if type(request) ~= "table" or type((request :: Map).target) ~= "string" then
            return data_error("invalid_request", "describe requires target", false, "item")
        end
        local req = request :: Map
        for k, _ in pairs(req) do
            if k ~= "target" then
                return data_error("invalid_request", "unknown describe field: " .. tostring(k), false, "item")
            end
        end

        local target, err_env = resolve_target(req.target)
        if err_env or not target then
            return err_env or not_found_error(req.target)
        end
        local t = target :: Map
        local out: Map = {
            success = true,
            target = t.target,
            title = t.title,
            loadable = false,
            columns = t.columns,
            key = t.key,
            unique = t.unique,
            columns_version = t.columns_version,
            relations = {},
            pseudo_columns = query_engine.PSEUDO_COLUMNS,
            capabilities = query_engine.CAPABILITIES,
            limits = query_engine.LIMITS,
            data_version = t.data_version,
        }
        if type(t.description) == "string" and t.description ~= "" then
            out.description = t.description
        end
        return out
    end

    function M.plan(request: any): Map
        if type(request) ~= "table" or type((request :: Map).from) ~= "table"
            or type(((request :: Map).from :: Map).target) ~= "string" then
            return data_error("invalid_request", "plan requires from.target", false, "item", {
                reason = "invalid_query",
                problems = { { code = "malformed", path = "/from/target", message = "from.target is required" } },
            })
        end
        local req = request :: Map
        local target_id = (req.from :: Map).target
        local target, err_env = resolve_target(target_id)
        if err_env or not target then
            return err_env or not_found_error(target_id)
        end

        local planned, problems = query_engine.plan(req, target :: Map)
        if problems or not planned then
            local p_list = problems or {}
            local first_msg = #p_list > 0 and p_list[1].message or "invalid query"
            return data_error("invalid_request", first_msg, false, "item", {
                reason = "invalid_query",
                problems = p_list,
            })
        end

        local t = target :: Map
        local p = planned :: Map
        return {
            success = true,
            columns = p.columns,
            targets = {
                {
                    target = t.target,
                    columns_version = t.columns_version,
                    data_version = t.data_version,
                    loadable = false,
                },
            },
            canonical = p.canonical,
            uses = p.uses,
            warnings = p.warnings,
        }
    end

    function M.query(request: any): Map
        local started = selected_now()
        if type(request) ~= "table" or type((request :: Map).from) ~= "table"
            or type(((request :: Map).from :: Map).target) ~= "string" then
            return data_error("invalid_request", "query requires from.target", false, "item", {
                reason = "invalid_query",
                problems = { { code = "malformed", path = "/from/target", message = "from.target is required" } },
            })
        end
        local req = request :: Map
        local target_id = (req.from :: Map).target
        local target, err_env = resolve_target(target_id)
        if err_env or not target then
            return err_env or not_found_error(target_id)
        end

        local planned, problems = query_engine.plan(req, target :: Map)
        if problems or not planned then
            local p_list = problems or {}
            local first_msg = #p_list > 0 and p_list[1].message or "invalid query"
            return data_error("invalid_request", first_msg, false, "item", {
                reason = "invalid_query",
                problems = p_list,
            })
        end

        local exec_res, exec_err = query_engine.execute(planned :: Map, target :: Map)
        if exec_err or not exec_res then
            return data_error("provider_error", exec_err or "query execution failed", false, "item", {
                reason = "query_failed",
            })
        end

        local finished = selected_now()
        local duration_ms = 0
        if started and finished then
            local delta = (finished :: any):sub(started)
            duration_ms = math.max(0, math.floor(((delta :: any):milliseconds() or 0)))
        end

        local t = target :: Map
        local res = exec_res :: Map
        local tid = tostring(t.target)
        return {
            success = true,
            columns = res.columns,
            rows = res.rows,
            page = res.page,
            data_versions = { [tid] = t.data_version },
            columns_versions = { [tid] = t.columns_version },
            stats = { duration_ms = duration_ms },
        }
    end

    function M.lookup(request: any): Map
        if type(request) ~= "table" or type((request :: Map).target) ~= "string" then
            return data_error("invalid_request", "lookup requires target", false, "item", {
                reason = "keys_invalid",
            })
        end
        local req = request :: Map
        for k, _ in pairs(req) do
            if k ~= "target" and k ~= "keys" and k ~= "scope" and k ~= "columns" then
                return data_error("invalid_request", "unknown lookup field: " .. tostring(k), false, "item", {
                    reason = "keys_invalid",
                })
            end
        end

        local target, err_env = resolve_target(req.target)
        if err_env or not target then
            return err_env or not_found_error(req.target)
        end

        local res, lerr = query_engine.execute_lookup(req, target :: Map)
        if lerr or not res then
            return { success = false, error = lerr or {
                code = "invalid_request",
                message = "lookup failed",
                retriable = false,
                scope = "item",
                details = { reason = "keys_invalid" },
            } }
        end
        return res :: Map
    end

    M.new = construct
    return M
end

return construct({})
