-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Schema extraction, target addressing, and row normalization for exposing
-- published workflow Finish outputs through kickside.data:readable.

local json = require("json")
local canonical_json = require("canonical_json")

type Map = { [string]: any }
type Column = {
    name: string,
    type: string,
    nullable: boolean,
    label: string?,
    description: string?,
}

local M = {}

local TARGET_PREFIX = "workflow:"
local MAX_SAFE_INTEGER = 9007199254740991
local TARGET_PATTERN = "^[^%s:]+:[^%s:]+$"
local FIELD_NAME_PATTERN = "^[%a_][%w_]*$"
local DATE_PATTERN = "^%d%d%d%d%-%d%d%-%d%d$"
local DATETIME_PATTERN = "^%d%d%d%d%-%d%d%-%d%d[T ]%d%d:%d%d:%d%d"

local function is_finite_number(v: any): boolean
    return type(v) == "number" and v == v and v ~= math.huge and v ~= -math.huge
end

local function is_safe_integer(v: any): boolean
    return is_finite_number(v) and v % 1 == 0 and math.abs(v :: number) <= MAX_SAFE_INTEGER
end

local function is_dense_array(tbl: any): boolean
    if type(tbl) ~= "table" then return false end
    local count = 0
    local max_idx = 0
    for k, _ in pairs(tbl :: Map) do
        if type(k) ~= "number" or k < 1 or k % 1 ~= 0 then
            return false
        end
        count = count + 1
        if k > max_idx then max_idx = k end
    end
    return count > 0 and count == max_idx
end

local function is_empty_table(tbl: any): boolean
    return type(tbl) == "table" and next(tbl :: Map) == nil
end

-- parse_target(target) -> (rest?, split_workflow_id?, split_field?)
-- Returns nil when the target string is not a valid workflow:* target.
function M.parse_target(target: any): (string?, string?, string?)
    if type(target) ~= "string" then return nil, nil, nil end
    local s = target :: string
    if #s == 0 or #s > 512 or not s:match(TARGET_PATTERN) then return nil, nil, nil end
    if s:sub(1, #TARGET_PREFIX) ~= TARGET_PREFIX then return nil, nil, nil end
    local rest = s:sub(#TARGET_PREFIX + 1)
    if rest == "" then return nil, nil, nil end
    local wid, field = rest:match("^(.+)%.([%a_][%w_]*)$")
    return rest, wid, field
end

function M.target_id(workflow_id: string, field_name: string?): string
    if type(field_name) == "string" and field_name ~= "" then
        return TARGET_PREFIX .. workflow_id .. "." .. field_name
    end
    return TARGET_PREFIX .. workflow_id
end

function M.is_valid_field_name(name: any): boolean
    return type(name) == "string" and (name :: string):match(FIELD_NAME_PATTERN) ~= nil
end

-- Unwrap Dataflow's `{ result = <finish_payload> }` output map when present.
function M.unwrap_output(raw_output: any): any
    if type(raw_output) ~= "table" then return raw_output end
    local t = raw_output :: Map
    if t.result ~= nil then
        local only_result = true
        for k, _ in pairs(t) do
            if k ~= "result" then
                only_result = false
                break
            end
        end
        if only_result then return t.result end
    end
    return raw_output
end

local function normalize_schema_types(raw_type: any): ({ string }, boolean)
    local types_list: { string } = {}
    local nullable = false
    if type(raw_type) == "string" then
        if raw_type == "null" then
            nullable = true
        else
            types_list[1] = raw_type
        end
    elseif type(raw_type) == "table" then
        for _, entry in ipairs(raw_type :: { any }) do
            if entry == "null" then
                nullable = true
            elseif type(entry) == "string" then
                types_list[#types_list + 1] = entry
            end
        end
    end
    return types_list, nullable
end

local function primary_schema_type(schema: any): (string?, boolean)
    if type(schema) ~= "table" then return nil, true end
    local s = schema :: Map
    local types_list, nullable = normalize_schema_types(s.type)
    if #types_list == 0 then
        if type(s.properties) == "table" then return "object", nullable end
        if type(s.items) == "table" then return "array", nullable end
        return nil, true
    end
    return types_list[1], nullable
end

local function json_schema_to_column_type(prop_schema: any): (string, boolean)
    if type(prop_schema) ~= "table" then return "string", true end
    local s = prop_schema :: Map
    local primary, type_nullable = primary_schema_type(s)
    local fmt = type(s.format) == "string" and (s.format :: string) or ""
    if primary == "integer" then return "integer", type_nullable end
    if primary == "number" then return "number", type_nullable end
    if primary == "boolean" then return "boolean", type_nullable end
    if primary == "string" then
        if fmt == "date" then return "date", type_nullable end
        if fmt == "date-time" then return "datetime", type_nullable end
        return "string", type_nullable
    end
    -- Objects, arrays, or untyped fields serialize as JSON strings so every cell
    -- stays within the readable Scalar enum (string|number|boolean|null).
    return "string", true
end

local function infer_scalar_type(value: any): string?
    if value == nil then return nil end
    local tv = type(value)
    if tv == "boolean" then return "boolean" end
    if tv == "number" then
        if not is_finite_number(value) then return nil end
        if is_safe_integer(value) then return "integer" end
        return "number"
    end
    if tv == "string" then
        local sv = value :: string
        if sv:match(DATE_PATTERN) then return "date" end
        if sv:match(DATETIME_PATTERN) then return "datetime" end
        return "string"
    end
    return "string"
end

local function widen_types(current: string?, incoming: string?): string?
    if current == nil then return incoming end
    if incoming == nil then return current end
    if current == incoming then return current end
    if (current == "integer" and incoming == "number") or (current == "number" and incoming == "integer") then
        return "number"
    end
    if (current == "date" and incoming == "datetime") or (current == "datetime" and incoming == "date") then
        return "datetime"
    end
    return "string"
end

-- Discover named sub-targets (`workflow:<id>.<field>`) for a published workflow's
-- Finish output schema and/or latest completed payload.
function M.sub_targets(output_schema: any, payload: any): { Map }
    local by_name: { [string]: Map } = {}
    local names: { string } = {}
    local function add(name: string, schema: any?)
        if not M.is_valid_field_name(name) or by_name[name] then return end
        local desc: string? = nil
        local title_label: string? = nil
        if type(schema) == "table" then
            local s = schema :: Map
            if type(s.description) == "string" and s.description ~= "" then desc = s.description end
            if type(s.title) == "string" and s.title ~= "" then title_label = s.title end
        end
        by_name[name] = {
            field = name,
            schema = schema,
            title_label = title_label,
            description = desc,
        }
        names[#names + 1] = name
    end

    if type(output_schema) == "table" and type((output_schema :: Map).properties) == "table" then
        local props = (output_schema :: Map).properties :: Map
        for k, prop in pairs(props) do
            if type(k) == "string" and type(prop) == "table" then
                local pt = select(1, primary_schema_type(prop))
                if pt == "array" or pt == "object" then
                    add(k, prop)
                end
            end
        end
    end

    if type(payload) == "table" and not is_dense_array(payload) then
        for k, v in pairs(payload :: Map) do
            if type(k) == "string" and type(v) == "table" then
                add(k, nil)
            end
        end
    end

    table.sort(names)
    local out: { Map } = {}
    for _, name in ipairs(names) do
        out[#out + 1] = by_name[name]
    end
    return out
end

-- Extract the sub-schema for a target (root or named field).
function M.target_schema(output_schema: any, field_name: string?): any?
    if type(output_schema) ~= "table" then return nil end
    if type(field_name) ~= "string" or field_name == "" then return output_schema end
    local props = (output_schema :: Map).properties
    if type(props) ~= "table" then return nil end
    return (props :: Map)[field_name]
end

local function row_schema_from_target(target_schema: any): any?
    if type(target_schema) ~= "table" then return nil end
    local pt = select(1, primary_schema_type(target_schema))
    if pt == "array" then
        local items = (target_schema :: Map).items
        return type(items) == "table" and items or nil
    end
    return target_schema
end

-- Extract raw un-normalized row tables from a Finish payload for a target.
function M.raw_rows(payload: any, field_name: string?, target_schema: any?): { Map }
    if payload == nil then return {} end
    local target_val: any = payload
    if type(field_name) == "string" and field_name ~= "" then
        if type(payload) ~= "table" then return {} end
        target_val = (payload :: Map)[field_name]
        if target_val == nil then return {} end
    end

    local schema_pt = select(1, primary_schema_type(target_schema))
    if type(target_val) == "table" then
        if is_dense_array(target_val) or (is_empty_table(target_val) and schema_pt == "array") then
            local rows: { Map } = {}
            for _, item in ipairs(target_val :: { any }) do
                if type(item) == "table" and not is_dense_array(item) then
                    rows[#rows + 1] = item :: Map
                elseif item ~= nil then
                    rows[#rows + 1] = { value = item }
                end
            end
            return rows
        end
        if is_empty_table(target_val) then
            local row_schema = row_schema_from_target(target_schema)
            if type(row_schema) == "table" and type((row_schema :: Map).properties) == "table"
                and next((row_schema :: Map).properties :: Map) ~= nil then
                return { {} }
            end
            return {}
        end
        return { target_val :: Map }
    end

    return { { value = target_val } }
end

local function is_valid_column_name(name: any): boolean
    return type(name) == "string" and name ~= "" and (name :: string):sub(1, 1) ~= "@"
end

-- Derive deterministic readable columns from schema + runtime rows.
-- Always returns at least 1 column (required by kickside.data:readable describe).
function M.extract_columns(target_schema: any?, raw_rows: { Map }): { Column }
    local row_schema = row_schema_from_target(target_schema)
    local by_name: { [string]: Column } = {}
    local order: { string } = {}

    local required_set: { [string]: boolean } = {}
    if type(row_schema) == "table" and type((row_schema :: Map).required) == "table" then
        for _, req_field in ipairs((row_schema :: Map).required :: { any }) do
            if type(req_field) == "string" then required_set[req_field] = true end
        end
    end

    local declared_props = type(row_schema) == "table" and type((row_schema :: Map).properties) == "table"
        and ((row_schema :: Map).properties :: Map) or nil

    if declared_props then
        local keys: { string } = {}
        for k, _ in pairs(declared_props) do
            if is_valid_column_name(k) then keys[#keys + 1] = k end
        end
        table.sort(keys)
        for _, k in ipairs(keys) do
            local prop = declared_props[k]
            local col_type, type_nullable = json_schema_to_column_type(prop)
            local nullable = type_nullable or not required_set[k]
            local col: Column = {
                name = k,
                type = col_type,
                nullable = nullable,
            }
            if type(prop) == "table" then
                local p = prop :: Map
                if type(p.title) == "string" and p.title ~= "" then col.label = p.title end
                if type(p.description) == "string" and p.description ~= "" then col.description = p.description end
            end
            by_name[k] = col
            order[#order + 1] = k
        end
    end

    local allow_extra = type(row_schema) ~= "table" or (row_schema :: Map).additionalProperties ~= false
    if allow_extra and #raw_rows > 0 then
        local inferred_types: { [string]: string? } = {}
        local inferred_nulls: { [string]: boolean } = {}
        local extra_keys_seen: { [string]: boolean } = {}
        local extra_keys: { string } = {}

        for _, row in ipairs(raw_rows) do
            for k, v in pairs(row) do
                if is_valid_column_name(k) and not by_name[k] then
                    if not extra_keys_seen[k] then
                        extra_keys_seen[k] = true
                        extra_keys[#extra_keys + 1] = k
                    end
                    local vt = infer_scalar_type(v)
                    inferred_types[k] = widen_types(inferred_types[k], vt)
                end
            end
        end

        for _, k in ipairs(extra_keys) do
            for _, row in ipairs(raw_rows) do
                if row[k] == nil then
                    inferred_nulls[k] = true
                    break
                end
            end
        end

        table.sort(extra_keys)
        for _, k in ipairs(extra_keys) do
            local col: Column = {
                name = k,
                type = inferred_types[k] or "string",
                nullable = true,
            }
            if inferred_nulls[k] == nil and #raw_rows > 0 then
                -- Keep inferred columns nullable=true so future runs with sparse fields stay valid.
                col.nullable = true
            end
            by_name[k] = col
            order[#order + 1] = k
        end
    end

    if #order == 0 then
        return {
            { name = "value", type = "string", nullable = true },
        }
    end

    local columns: { Column } = {}
    for _, name in ipairs(order) do
        columns[#columns + 1] = by_name[name]
    end
    return columns
end

local function normalize_cell(value: any, col_type: string): any
    if value == nil then return nil end
    if col_type == "integer" then
        if is_safe_integer(value) then return math.floor(value :: number) end
        if type(value) == "string" then
            local n = tonumber(value)
            if is_safe_integer(n) then return math.floor(n :: number) end
        end
        return nil
    elseif col_type == "number" then
        if is_finite_number(value) then return value end
        if type(value) == "string" then
            local n = tonumber(value)
            if is_finite_number(n) then return n end
        end
        return nil
    elseif col_type == "boolean" then
        if type(value) == "boolean" then return value end
        return nil
    elseif col_type == "date" or col_type == "datetime" or col_type == "string" then
        if type(value) == "string" then return value end
        if type(value) == "boolean" then return value and "true" or "false" end
        if is_finite_number(value) then return tostring(value) end
        if type(value) == "table" then
            local encoded, err = json.encode(value)
            if not err and type(encoded) == "string" then return encoded end
        end
        return tostring(value)
    end
    return tostring(value)
end

-- Normalize raw rows to match the declared columns and attach @id / @run_id pseudo-columns.
function M.normalize_rows(raw_rows: { Map }, columns: { Column }, run_id: string?): { Map }
    local out: { Map } = {}
    for idx, raw in ipairs(raw_rows) do
        local row: Map = {
            ["@id"] = idx,
        }
        if type(run_id) == "string" and run_id ~= "" then
            row["@run_id"] = run_id
        end
        for _, col in ipairs(columns) do
            local cell = normalize_cell(raw[col.name], col.type)
            if cell ~= nil then
                row[col.name] = cell
            end
        end
        out[idx] = row
    end
    return out
end

-- Detect a natural primary key (`id`) when present and unique across rows.
function M.detect_key(columns: { Column }, target_schema: any?, rows: { Map }): ({ string }, { { string } })
    local has_id = false
    local id_nullable = true
    for _, col in ipairs(columns) do
        if col.name == "id" then
            has_id = true
            id_nullable = col.nullable
            break
        end
    end
    if not has_id then return {}, {} end

    if #rows == 0 then
        if not id_nullable then
            return { "id" }, { { "id" } }
        end
        local row_schema = row_schema_from_target(target_schema)
        if type(row_schema) == "table" and type((row_schema :: Map).required) == "table" then
            for _, r in ipairs((row_schema :: Map).required :: { any }) do
                if r == "id" then return { "id" }, { { "id" } } end
            end
        end
        return {}, {}
    end

    local seen: { [string]: boolean } = {}
    for _, row in ipairs(rows) do
        local v = row["id"]
        if v == nil then return {}, {} end
        local k = type(v) .. ":" .. tostring(v)
        if seen[k] then return {}, {} end
        seen[k] = true
    end
    return { "id" }, { { "id" } }
end

-- Deterministic columns_version hash (insensitive to label/description edits).
function M.columns_version(columns: { Column }, key: { string }): string
    local sig: { Map } = {}
    for i, col in ipairs(columns) do
        sig[i] = { name = col.name, type = col.type, nullable = col.nullable }
    end
    local digest, err = canonical_json.hash({ columns = sig, key = key })
    if not err and type(digest) == "string" and #digest >= 16 then
        return "cols_" .. digest:sub(1, 16)
    end
    return "cols_default"
end

return M
