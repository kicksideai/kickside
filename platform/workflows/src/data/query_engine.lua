-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Structural query planner, validator, canonicalizer, evaluator, and lookup engine
-- for kickside.data:readable over published workflow run outputs.

local canonical_json = require("canonical_json")

type Map = { [string]: any }
type Column = {
    name: string,
    type: string,
    nullable: boolean,
    label: string?,
    description: string?,
    source: Map?,
}
type Problem = {
    code: string,
    path: string,
    message: string,
    hint: string?,
}

local M = {}

local MAX_SAFE_INTEGER = 9007199254740991
local IDENT_PATTERN = "^[a-z][a-z0-9_]*$"
local ALIAS_MAX_LEN = 16
local IDENT_MAX_LEN = 41
local DATE_PATTERN = "^(%d%d%d%d)%-(%d%d)%-(%d%d)$"
local DATETIME_PATTERN = "^(%d%d%d%d)%-(%d%d)%-(%d%d)T(%d%d):(%d%d):(%d%d)"

M.LIMITS = {
    max_rows = 1000,
    default_rows = 100,
    max_groups = 1000,
    max_joins = 0,
    max_in_values = 100,
    max_lookup_keys = 100,
    max_period_in = 100,
    max_depth = 8,
    max_nodes = 64,
    max_select = 32,
}

M.CAPABILITIES = {
    aggregate = true,
    join = "none",
    derived = true,
    filtered_aggregates = true,
    window = {},
    buckets = { "year", "quarter", "month", "week", "day" },
    text = { "contains", "starts_with", "ends_with", "like", "lower", "upper" },
    lineage = { run_id = true },
    row_ids = true,
    period_latest = false,
    render = false,
}

M.PSEUDO_COLUMNS = { "@run_id", "@id" }

local AGG_FNS: { [string]: boolean } = {
    count = true, count_distinct = true, sum = true, avg = true, min = true, max = true,
}

local DERIVED_FNS: { [string]: boolean } = {
    add = true, sub = true, mul = true, div = true, neg = true, abs = true,
    round = true, coalesce = true, nullif = true, to_text = true,
}

local TEXT_FNS: { [string]: boolean } = {
    lower = true, upper = true,
}

local WINDOW_FNS: { [string]: boolean } = {
    total = true, rank = true, row_number = true, lag = true, lead = true,
}

local VALID_GRAINS: { [string]: boolean } = {
    year = true, quarter = true, month = true, week = true, day = true,
}

local CORE_OPS: { [string]: boolean } = {
    eq = true, ne = true, lt = true, lte = true, gt = true, gte = true,
    ["in"] = true, between = true, is_null = true, not_null = true,
}

local TEXT_OPS: { [string]: boolean } = {
    contains = true, starts_with = true, ends_with = true, like = true,
}

local function is_finite_number(v: any): boolean
    return type(v) == "number" and v == v and v ~= math.huge and v ~= -math.huge
end

local function is_safe_integer(v: any): boolean
    return is_finite_number(v) and v % 1 == 0 and math.abs(v :: number) <= MAX_SAFE_INTEGER
end

local function is_numeric_type(t: string?): boolean
    return t == "integer" or t == "number"
end

local function common_type(a: string?, b: string?): string?
    if a == nil or a == "null" then return b end
    if b == nil or b == "null" then return a end
    if a == b then return a end
    if is_numeric_type(a) and is_numeric_type(b) then return "number" end
    return nil
end

local function scalar_fits_type(val: any, target_type: string): boolean
    if val == nil then return false end
    if target_type == "integer" then
        return is_safe_integer(val) or is_finite_number(val)
    elseif target_type == "number" then
        return is_finite_number(val)
    elseif target_type == "boolean" then
        return type(val) == "boolean"
    elseif target_type == "date" then
        return type(val) == "string" and (val :: string):match(DATE_PATTERN) ~= nil
    elseif target_type == "datetime" then
        return type(val) == "string" and (val :: string):match(DATETIME_PATTERN) ~= nil
    elseif target_type == "string" then
        return type(val) == "string"
    end
    return false
end

local function scalar_strict_key_fits_type(val: any, target_type: string): boolean
    if val == nil then return false end
    if target_type == "integer" then return is_safe_integer(val) end
    return scalar_fits_type(val, target_type)
end

local function literal_type(val: any): string
    if val == nil then return "null" end
    local tv = type(val)
    if tv == "boolean" then return "boolean" end
    if tv == "number" then
        return is_safe_integer(val) and "integer" or "number"
    end
    if tv == "string" then
        local s = val :: string
        if s:match(DATE_PATTERN) then return "date" end
        if s:match(DATETIME_PATTERN) then return "datetime" end
        return "string"
    end
    return "unknown"
end

local function types_compatible(left: string?, right: string?): boolean
    if left == nil or right == nil then return false end
    if left == "null" or right == "null" then return false end
    if left == right then return true end
    if is_numeric_type(left) and is_numeric_type(right) then return true end
    if (left == "date" and right == "string") or (left == "string" and right == "date") then return false end
    return false
end

local function add_problem(problems: { Problem }, code: string, path: string, message: string, hint: string?): ()
    local entry: Problem = { code = code, path = path, message = message }
    if type(hint) == "string" and hint ~= "" then entry.hint = hint end
    problems[#problems + 1] = entry
end

local function add_use(uses_set: { [string]: boolean }, name: string): ()
    uses_set[name] = true
end

local function sorted_keys(set: { [string]: boolean }): { string }
    local out: { string } = {}
    for k, _ in pairs(set) do out[#out + 1] = k end
    table.sort(out)
    return out
end

local function deep_copy(val: any): any
    if type(val) ~= "table" then return val end
    local out: Map = {}
    for k, v in pairs(val :: Map) do
        out[k] = deep_copy(v)
    end
    return out
end

local function expr_signature(expr: any): string
    local encoded, err = canonical_json.encode(expr)
    if not err and type(encoded) == "string" then return encoded end
    return tostring(expr)
end

local function valid_ident(s: any, max_len: number): boolean
    return type(s) == "string" and #(s :: string) >= 1 and #(s :: string) <= max_len
        and (s :: string):match(IDENT_PATTERN) ~= nil
end

-- ISO-8601 week calculation for bucket(col, "week").
local function days_in_month(y: number, m: number): number
    local days = { 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 }
    if m == 2 and ((y % 4 == 0 and y % 100 ~= 0) or (y % 400 == 0)) then return 29 end
    return days[m] or 30
end

local function day_of_year(y: number, m: number, d: number): number
    local total = d
    for month = 1, m - 1 do
        total = total + days_in_month(y, month)
    end
    return total
end

-- Sakamoto's algorithm: returns 1=Mon .. 7=Sun.
local function iso_weekday(y: number, m: number, d: number): number
    local t = { 0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4 }
    local yy = m < 3 and (y - 1) or y
    local tm: number = t[m] or 0
    local sun0 = (yy + math.floor(yy / 4) - math.floor(yy / 100) + math.floor(yy / 400) + tm + d) % 7
    return sun0 == 0 and 7 or sun0
end

local function iso_weeks_in_year(y: number): number
    local jan1 = iso_weekday(y, 1, 1)
    local is_leap = (y % 4 == 0 and y % 100 ~= 0) or (y % 400 == 0)
    if jan1 == 4 or (is_leap and jan1 == 3) then return 53 end
    return 52
end

local function format_bucket(raw: any, grain: string): string?
    if type(raw) ~= "string" then return nil end
    local s = raw :: string
    local ys, ms, ds = s:match("^(%d%d%d%d)%-(%d%d)%-(%d%d)")
    if not ys or not ms or not ds then return nil end
    local y = tonumber(ys) or 0
    local m = tonumber(ms) or 1
    local d = tonumber(ds) or 1
    if grain == "year" then
        return ys
    elseif grain == "quarter" then
        local q = math.floor((m - 1) / 3) + 1
        return string.format("%s-Q%d", ys, q)
    elseif grain == "month" then
        return string.format("%s-%s", ys, ms)
    elseif grain == "day" then
        return string.format("%s-%s-%s", ys, ms, ds)
    elseif grain == "week" then
        local doy = day_of_year(y, m, d)
        local dow = iso_weekday(y, m, d)
        local week = math.floor((doy - dow + 10) / 7)
        local iso_year = y
        if week < 1 then
            iso_year = y - 1
            week = iso_weeks_in_year(iso_year)
        elseif week > iso_weeks_in_year(y) then
            iso_year = y + 1
            week = 1
        end
        return string.format("%04d-W%02d", iso_year, week)
    end
    return nil
end

-- SQL LIKE matching (case-insensitive, % matches 0+, _ matches 1, \ escapes).
local function match_like(value: string, pattern: string): boolean
    local v = value:lower()
    local p = pattern:lower()
    local lua_parts: { string } = { "^" }
    local i = 1
    local len = #p
    while i <= len do
        local ch = p:sub(i, i)
        if ch == "\\" and i < len then
            local next_ch = p:sub(i + 1, i + 1)
            lua_parts[#lua_parts + 1] = next_ch:gsub("([%^%$%(%)%%%.%[%]%*%+%-%?])", "%%%1")
            i = i + 2
        elseif ch == "%" then
            lua_parts[#lua_parts + 1] = ".*"
            i = i + 1
        elseif ch == "_" then
            lua_parts[#lua_parts + 1] = "."
            i = i + 1
        else
            lua_parts[#lua_parts + 1] = ch:gsub("([%^%$%(%)%%%.%[%]%*%+%-%?])", "%%%1")
            i = i + 1
        end
    end
    lua_parts[#lua_parts + 1] = "$"
    return v:match(table.concat(lua_parts)) ~= nil
end

local function is_valid_like_value(val: any): boolean
    return type(val) == "string"
end

-- Build a lookup table of known columns plus pseudo-columns for a target.
local function build_column_map(columns: { Column }): { [string]: Column }
    local map: { [string]: Column } = {}
    for _, col in ipairs(columns) do
        map[col.name] = col
    end
    map["@id"] = { name = "@id", type = "integer", nullable = false }
    map["@run_id"] = { name = "@run_id", type = "string", nullable = true }
    return map
end

type PlanContext = {
    target_id: string,
    source_alias: string?,
    columns: { Column },
    col_map: { [string]: Column },
    params: Map,
    select_aliases: { [string]: { expr: any, col_type: string, nullable: boolean, has_agg: boolean } },
    problems: { Problem },
    warnings: { Problem },
    uses: { [string]: boolean },
    node_count: number,
    max_depth_seen: number,
    has_aggregate: boolean,
    group_sigs: { [string]: boolean },
}

local function check_limits(ctx: PlanContext, depth: number, path: string): ()
    ctx.node_count = ctx.node_count + 1
    if depth > ctx.max_depth_seen then ctx.max_depth_seen = depth end
    if depth > M.LIMITS.max_depth then
        add_problem(ctx.problems, "limit_exceeded", path,
            "expression nesting depth exceeds limit " .. tostring(M.LIMITS.max_depth))
    end
    if ctx.node_count == M.LIMITS.max_nodes + 1 then
        add_problem(ctx.problems, "limit_exceeded", path,
            "query expression node count exceeds limit " .. tostring(M.LIMITS.max_nodes))
    end
end

local function is_expr_constant(expr: any): boolean
    if type(expr) ~= "table" then return true end
    local e = expr :: Map
    return e.value ~= nil or e.values ~= nil or e.param ~= nil
end

-- Expand `{ ref }` references and validate expressions recursively.
local analyze_expr: (PlanContext, any, string, number, boolean, boolean, boolean) -> (any, string?, boolean, boolean)
local analyze_pred: (PlanContext, any, string, number, boolean, boolean, boolean) -> (any, boolean)

analyze_pred = function(
    ctx: PlanContext,
    pred: any,
    path: string,
    depth: number,
    allow_ref: boolean,
    allow_agg: boolean,
    in_agg: boolean
): (any, boolean)
    check_limits(ctx, depth, path)
    if type(pred) ~= "table" then
        add_problem(ctx.problems, "malformed", path, "predicate must be an object")
        return pred, false
    end
    local p = pred :: Map
    local has_agg = false

    if p["and"] ~= nil then
        if type(p["and"]) ~= "table" or #(p["and"] :: { any }) == 0 then
            add_problem(ctx.problems, "malformed", path .. "/and", "and must be a non-empty array")
            return pred, false
        end
        local items: { any } = {}
        for i, sub in ipairs(p["and"] :: { any }) do
            local exp_sub, sub_agg = analyze_pred(ctx, sub, path .. "/and/" .. tostring(i - 1), depth + 1, allow_ref, allow_agg, in_agg)
            items[i] = exp_sub
            if sub_agg then has_agg = true end
        end
        return { ["and"] = items }, has_agg
    elseif p["or"] ~= nil then
        if type(p["or"]) ~= "table" or #(p["or"] :: { any }) == 0 then
            add_problem(ctx.problems, "malformed", path .. "/or", "or must be a non-empty array")
            return pred, false
        end
        local items: { any } = {}
        for i, sub in ipairs(p["or"] :: { any }) do
            local exp_sub, sub_agg = analyze_pred(ctx, sub, path .. "/or/" .. tostring(i - 1), depth + 1, allow_ref, allow_agg, in_agg)
            items[i] = exp_sub
            if sub_agg then has_agg = true end
        end
        return { ["or"] = items }, has_agg
    elseif p["not"] ~= nil then
        local exp_sub, sub_agg = analyze_pred(ctx, p["not"], path .. "/not", depth + 1, allow_ref, allow_agg, in_agg)
        return { ["not"] = exp_sub }, sub_agg
    elseif type(p.op) == "string" then
        local op = p.op :: string
        if not CORE_OPS[op] and not TEXT_OPS[op] then
            add_problem(ctx.problems, "unsupported_op", path .. "/op", "unsupported predicate operator: " .. op)
            return pred, false
        end
        if TEXT_OPS[op] then add_use(ctx.uses, "text") end
        if type(p.args) ~= "table" then
            add_problem(ctx.problems, "malformed", path .. "/args", "predicate args must be an array")
            return pred, false
        end
        local args = p.args :: { any }
        local expected_arity = (op == "is_null" or op == "not_null") and 1 or (op == "between" and 3 or 2)
        if #args ~= expected_arity then
            add_problem(ctx.problems, "arity", path .. "/args",
                op .. " expects " .. tostring(expected_arity) .. " argument(s), got " .. tostring(#args))
            return pred, false
        end

        local expanded_args: { any } = {}
        local arg_types: { string? } = {}
        for i = 1, #args do
            local arg = args[i]
            local arg_path = path .. "/args/" .. tostring(i - 1)
            if op == "in" and i == 2 then
                check_limits(ctx, depth + 1, arg_path)
                if type(arg) ~= "table" or type((arg :: Map).values) ~= "table" then
                    add_problem(ctx.problems, "malformed", arg_path, "second argument of in must be a ListLiteral { values: [...] }")
                    expanded_args[i] = arg
                else
                    local vals = (arg :: Map).values :: { any }
                    if #vals == 0 then
                        add_problem(ctx.problems, "malformed", arg_path .. "/values", "in values list must be non-empty")
                    elseif #vals > M.LIMITS.max_in_values then
                        add_problem(ctx.problems, "limit_exceeded", arg_path .. "/values",
                            "in list exceeds limit " .. tostring(M.LIMITS.max_in_values))
                    end
                    local lt = arg_types[1]
                    for vi = 1, #vals do
                        local v = vals[vi]
                        if v == nil then
                            add_problem(ctx.problems, "type_mismatch", arg_path .. "/values/" .. tostring(vi - 1),
                                "null cannot be compared in an in list; use is_null")
                        elseif lt and not scalar_fits_type(v, lt) then
                            add_problem(ctx.problems, "type_mismatch", arg_path .. "/values/" .. tostring(vi - 1),
                                "in value does not fit column type " .. lt)
                        end
                    end
                    expanded_args[i] = { values = deep_copy(vals) }
                end
            else
                local exp_a, at, _, a_agg = analyze_expr(ctx, arg, arg_path, depth + 1, allow_ref, allow_agg, in_agg)
                expanded_args[i] = exp_a
                arg_types[i] = at
                if a_agg then has_agg = true end
            end
        end

        if op == "is_null" or op == "not_null" then
            -- Accepts any typed expression.
            return { op = op, args = expanded_args }, has_agg
        elseif TEXT_OPS[op] then
            if arg_types[1] and arg_types[1] ~= "string" then
                add_problem(ctx.problems, "type_mismatch", path .. "/args/0", op .. " requires string operand")
            end
            if arg_types[2] and arg_types[2] ~= "string" then
                add_problem(ctx.problems, "type_mismatch", path .. "/args/1", op .. " requires string pattern")
            end
        elseif op == "between" then
            local t0, t1, t2 = arg_types[1], arg_types[2], arg_types[3]
            if t0 and t1 and not types_compatible(t0, t1) then
                add_problem(ctx.problems, "type_mismatch", path .. "/args/1", "between lower bound does not fit " .. t0)
            end
            if t0 and t2 and not types_compatible(t0, t2) then
                add_problem(ctx.problems, "type_mismatch", path .. "/args/2", "between upper bound does not fit " .. t0)
            end
        elseif op ~= "in" then
            local t0, t1 = arg_types[1], arg_types[2]
            if t0 == "null" or t1 == "null" then
                add_problem(ctx.problems, "type_mismatch", path, "null cannot be compared with " .. op .. "; use is_null or not_null")
            elseif t0 and t1 and not types_compatible(t0, t1) then
                -- Allow comparing date/datetime literals represented as ISO strings against date/datetime cols.
                local compat_iso = false
                if (t0 == "date" or t0 == "datetime") and type(expanded_args[2]) == "table" and (expanded_args[2] :: Map).value ~= nil then
                    compat_iso = scalar_fits_type((expanded_args[2] :: Map).value, t0)
                elseif (t1 == "date" or t1 == "datetime") and type(expanded_args[1]) == "table" and (expanded_args[1] :: Map).value ~= nil then
                    compat_iso = scalar_fits_type((expanded_args[1] :: Map).value, t1)
                end
                if not compat_iso then
                    add_problem(ctx.problems, "type_mismatch", path, "incompatible operand types: " .. t0 .. " and " .. t1)
                end
            end
        end

        return { op = op, args = expanded_args }, has_agg
    end

    add_problem(ctx.problems, "malformed", path, "predicate must specify and, or, not, or op/args")
    return pred, false
end

analyze_expr = function(
    ctx: PlanContext,
    expr: any,
    path: string,
    depth: number,
    allow_ref: boolean,
    allow_agg: boolean,
    in_agg: boolean
): (any, string?, boolean, boolean)
    check_limits(ctx, depth, path)
    if type(expr) ~= "table" then
        add_problem(ctx.problems, "malformed", path, "expression must be an object")
        return expr, nil, true, false
    end
    local e = expr :: Map

    -- ColRef
    if e.col ~= nil then
        if type(e.col) ~= "string" or e.col == "" then
            add_problem(ctx.problems, "malformed", path .. "/col", "col must be a non-empty string")
            return expr, nil, true, false
        end
        if e.of ~= nil then
            if type(e.of) ~= "string" or (ctx.source_alias ~= nil and e.of ~= ctx.source_alias) then
                add_problem(ctx.problems, "unknown_alias", path .. "/of", "unknown source alias: " .. tostring(e.of))
            end
        end
        local col_name = e.col :: string
        if col_name == "@id" then add_use(ctx.uses, "row_ids") end
        if col_name == "@run_id" then add_use(ctx.uses, "lineage.run_id") end
        local col = ctx.col_map[col_name]
        if not col then
            add_problem(ctx.problems, "unknown_column", path .. "/col", "unknown column: " .. col_name)
            return { col = col_name }, nil, true, false
        end
        local canon: Map = { col = col_name }
        if ctx.source_alias then canon.of = ctx.source_alias end
        return canon, col.type, col.nullable, false
    end

    -- Ref
    if e.ref ~= nil then
        if type(e.ref) ~= "string" or e.ref == "" then
            add_problem(ctx.problems, "malformed", path .. "/ref", "ref must be a non-empty string")
            return expr, nil, true, false
        end
        if not allow_ref then
            add_problem(ctx.problems, "ref_misplaced", path .. "/ref", "{ ref } is only allowed in select, having, and order_by")
            return expr, nil, true, false
        end
        local target_ref = ctx.select_aliases[e.ref :: string]
        if not target_ref then
            add_problem(ctx.problems, "unknown_alias", path .. "/ref", "unknown select alias: " .. (e.ref :: string))
            return expr, nil, true, false
        end
        -- Re-count expanded nodes/depth against limits.
        local expanded = deep_copy(target_ref.expr)
        if target_ref.has_agg and in_agg then
            add_problem(ctx.problems, "nested_aggregate", path .. "/ref", "aggregate cannot reference another aggregate")
        end
        return expanded, target_ref.col_type, target_ref.nullable, target_ref.has_agg
    end

    -- Literal (check rawget for explicit nil key isn't needed; check key presence via pairs)
    local has_value_key = false
    for k, _ in pairs(e) do
        if k == "value" then has_value_key = true; break end
    end
    if has_value_key then
        local v = e.value
        local lt = literal_type(v)
        if lt == "unknown" then
            add_problem(ctx.problems, "malformed", path .. "/value", "literal value must be a scalar")
            return { value = v }, nil, true, false
        end
        return { value = v }, lt, v == nil, false
    end

    -- ListLiteral outside `in`
    if e.values ~= nil then
        add_problem(ctx.problems, "malformed", path, "ListLiteral is only valid as the second argument of in")
        return expr, nil, true, false
    end

    -- Param
    if e.param ~= nil then
        local pname = e.param
        if not valid_ident(pname, IDENT_MAX_LEN) then
            add_problem(ctx.problems, "malformed", path .. "/param", "invalid parameter name")
            return expr, nil, true, false
        end
        local pkey = pname :: string
        local found_param = false
        for k, _ in pairs(ctx.params) do
            if k == pkey then found_param = true; break end
        end
        if not found_param then
            add_problem(ctx.problems, "missing_param", path .. "/param", "missing parameter value: " .. pkey)
            return { param = pkey }, nil, true, false
        end
        local pval = ctx.params[pkey]
        local lt = literal_type(pval)
        if lt == "unknown" then
            add_problem(ctx.problems, "malformed", path .. "/param", "parameter value must be a scalar: " .. pkey)
            return { param = pkey }, nil, true, false
        end
        return { param = pkey }, lt, pval == nil, false
    end

    -- Case
    if e["case"] ~= nil then
        add_use(ctx.uses, "derived")
        if type(e["case"]) ~= "table" or #(e["case"] :: { any }) == 0 then
            add_problem(ctx.problems, "malformed", path .. "/case", "case must be a non-empty array")
            return expr, nil, true, false
        end
        local branches: { Map } = {}
        local result_type: string? = nil
        local has_agg = false
        for i, branch in ipairs(e["case"] :: { any }) do
            local bpath = path .. "/case/" .. tostring(i - 1)
            if type(branch) ~= "table" or (branch :: Map)["when"] == nil or (branch :: Map)["then"] == nil then
                add_problem(ctx.problems, "malformed", bpath, "case branch requires when and then")
            else
                local b = branch :: Map
                local exp_w, w_agg = analyze_pred(ctx, b["when"], bpath .. "/when", depth + 1, allow_ref, allow_agg, in_agg)
                local exp_t, t_type, _, t_agg = analyze_expr(ctx, b["then"], bpath .. "/then", depth + 1, allow_ref, allow_agg, in_agg)
                if w_agg or t_agg then has_agg = true end
                if t_type and t_type ~= "null" then
                    if result_type == nil then
                        result_type = t_type
                    else
                        local widened = common_type(result_type, t_type)
                        if not widened then
                            add_problem(ctx.problems, "type_mismatch", bpath .. "/then",
                                "case branch type " .. t_type .. " does not match " .. result_type)
                        else
                            result_type = widened
                        end
                    end
                end
                branches[i] = { ["when"] = exp_w, ["then"] = exp_t }
            end
        end
        local canon_case: Map = { ["case"] = branches }
        if e["else"] ~= nil then
            local exp_el, el_type, _, el_agg = analyze_expr(ctx, e["else"], path .. "/else", depth + 1, allow_ref, allow_agg, in_agg)
            if el_agg then has_agg = true end
            if el_type and el_type ~= "null" then
                if result_type == nil then
                    result_type = el_type
                else
                    local widened = common_type(result_type, el_type)
                    if not widened then
                        add_problem(ctx.problems, "type_mismatch", path .. "/else",
                            "case else type " .. el_type .. " does not match " .. result_type)
                    else
                        result_type = widened
                    end
                end
            end
            canon_case["else"] = exp_el
        end
        return canon_case, result_type or "string", true, has_agg
    end

    -- Call
    if e.fn ~= nil then
        if type(e.fn) ~= "string" then
            add_problem(ctx.problems, "malformed", path .. "/fn", "fn must be a string")
            return expr, nil, true, false
        end
        local fn = e.fn :: string
        if WINDOW_FNS[fn] then
            add_problem(ctx.problems, "unsupported_capability", path .. "/fn",
                "window function not supported: " .. fn)
            return expr, nil, true, false
        end
        if e.over ~= nil then
            add_problem(ctx.problems, "unsupported_capability", path .. "/over", "window clauses are not supported")
            return expr, nil, true, false
        end

        local args: { any } = type(e.args) == "table" and (e.args :: { any }) or {}

        if AGG_FNS[fn] then
            if not allow_agg then
                add_problem(ctx.problems, "aggregate_misplaced", path, "aggregate " .. fn .. " is not allowed here")
            end
            if in_agg then
                add_problem(ctx.problems, "nested_aggregate", path, "nested aggregate is not allowed: " .. fn)
            end
            ctx.has_aggregate = true
            local min_a = fn == "count" and 0 or 1
            local max_a = 1
            if #args < min_a or #args > max_a then
                add_problem(ctx.problems, "arity", path .. "/args", fn .. " expects " .. tostring(min_a) .. ".." .. tostring(max_a) .. " arg(s)")
            end
            local exp_args: { any } = {}
            local arg_type: string? = nil
            for i, a in ipairs(args) do
                local ea, at = analyze_expr(ctx, a, path .. "/args/" .. tostring(i - 1), depth + 1, allow_ref, false, true)
                exp_args[i] = ea
                if i == 1 then arg_type = at end
            end
            local canon: Map = { fn = fn }
            if #exp_args > 0 then canon.args = exp_args end
            if e.filter ~= nil then
                add_use(ctx.uses, "filtered_aggregates")
                local exp_filter = select(1, analyze_pred(ctx, e.filter, path .. "/filter", depth + 1, allow_ref, false, true))
                canon.filter = exp_filter
            end

            if fn == "count" or fn == "count_distinct" then
                return canon, "integer", false, true
            elseif fn == "sum" then
                if arg_type and not is_numeric_type(arg_type) then
                    add_problem(ctx.problems, "type_mismatch", path .. "/args/0", "sum requires numeric argument, got " .. arg_type)
                end
                return canon, arg_type or "number", true, true
            elseif fn == "avg" then
                if arg_type and not is_numeric_type(arg_type) then
                    add_problem(ctx.problems, "type_mismatch", path .. "/args/0", "avg requires numeric argument, got " .. arg_type)
                end
                return canon, "number", true, true
            else
                -- min / max
                return canon, arg_type or "string", true, true
            end
        end

        if e.filter ~= nil then
            add_problem(ctx.problems, "malformed", path .. "/filter", "filter is only valid on aggregate functions")
        end

        if fn == "bucket" then
            add_use(ctx.uses, "buckets")
            if #args ~= 2 then
                add_problem(ctx.problems, "arity", path .. "/args", "bucket expects 2 arguments: [date_or_datetime_expr, grain_literal]")
                return expr, "string", true, false
            end
            local ea0, at0, an0, a0_agg = analyze_expr(ctx, args[1], path .. "/args/0", depth + 1, allow_ref, allow_agg, in_agg)
            if at0 and at0 ~= "date" and at0 ~= "datetime" then
                add_problem(ctx.problems, "type_mismatch", path .. "/args/0", "bucket requires date or datetime column, got " .. at0)
            end
            local g_arg = args[2]
            local grain = type(g_arg) == "table" and (g_arg :: Map).value or nil
            if type(grain) ~= "string" or not VALID_GRAINS[grain] then
                add_problem(ctx.problems, "unsupported_grain", path .. "/args/1", "unsupported bucket grain: " .. tostring(grain))
            end
            return { fn = "bucket", args = { ea0, { value = grain } } }, "string", an0, a0_agg
        end

        if TEXT_FNS[fn] then
            add_use(ctx.uses, "text")
            if #args ~= 1 then
                add_problem(ctx.problems, "arity", path .. "/args", fn .. " expects 1 argument")
                return expr, "string", true, false
            end
            local ea0, at0, an0, a0_agg = analyze_expr(ctx, args[1], path .. "/args/0", depth + 1, allow_ref, allow_agg, in_agg)
            if at0 and at0 ~= "string" then
                add_problem(ctx.problems, "type_mismatch", path .. "/args/0", fn .. " requires string argument")
            end
            return { fn = fn, args = { ea0 } }, "string", an0, a0_agg
        end

        if DERIVED_FNS[fn] then
            add_use(ctx.uses, "derived")
            local exp_args: { any } = {}
            local arg_types: { string? } = {}
            local has_agg = false
            for i, a in ipairs(args) do
                local ea, at, _, aa = analyze_expr(ctx, a, path .. "/args/" .. tostring(i - 1), depth + 1, allow_ref, allow_agg, in_agg)
                exp_args[i] = ea
                arg_types[i] = at
                if aa then has_agg = true end
            end

            if fn == "neg" or fn == "abs" then
                if #args ~= 1 then
                    add_problem(ctx.problems, "arity", path .. "/args", fn .. " expects 1 argument")
                elseif arg_types[1] and not is_numeric_type(arg_types[1]) then
                    add_problem(ctx.problems, "type_mismatch", path .. "/args/0", fn .. " requires numeric argument")
                end
                return { fn = fn, args = exp_args }, arg_types[1] or "number", true, has_agg
            elseif fn == "add" or fn == "sub" or fn == "mul" or fn == "div" then
                if #args ~= 2 then
                    add_problem(ctx.problems, "arity", path .. "/args", fn .. " expects 2 arguments")
                else
                    for i = 1, 2 do
                        if arg_types[i] and not is_numeric_type(arg_types[i]) then
                            add_problem(ctx.problems, "type_mismatch", path .. "/args/" .. tostring(i - 1),
                                fn .. " requires numeric operands")
                        end
                    end
                end
                local rtype = fn == "div" and "number"
                    or ((arg_types[1] == "integer" and arg_types[2] == "integer") and "integer" or "number")
                return { fn = fn, args = exp_args }, rtype, true, has_agg
            elseif fn == "round" then
                if #args < 1 or #args > 2 then
                    add_problem(ctx.problems, "arity", path .. "/args", "round expects 1 or 2 arguments")
                else
                    if arg_types[1] and not is_numeric_type(arg_types[1]) then
                        add_problem(ctx.problems, "type_mismatch", path .. "/args/0", "round requires numeric first argument")
                    end
                    if #args == 2 and arg_types[2] and arg_types[2] ~= "integer" then
                        add_problem(ctx.problems, "type_mismatch", path .. "/args/1", "round precision must be integer")
                    end
                end
                return { fn = fn, args = exp_args }, "number", true, has_agg
            elseif fn == "to_text" then
                if #args ~= 1 then
                    add_problem(ctx.problems, "arity", path .. "/args", "to_text expects 1 argument")
                end
                return { fn = fn, args = exp_args }, "string", true, has_agg
            elseif fn == "coalesce" then
                if #args < 2 then
                    add_problem(ctx.problems, "arity", path .. "/args", "coalesce expects at least 2 arguments")
                end
                local res_t: string? = nil
                for i = 1, #arg_types do
                    local at = arg_types[i]
                    if at and at ~= "null" then
                        if res_t == nil then
                            res_t = at
                        else
                            local w = common_type(res_t, at)
                            if not w then
                                add_problem(ctx.problems, "type_mismatch", path .. "/args/" .. tostring(i - 1),
                                    "coalesce argument type " .. at .. " does not match " .. res_t)
                            else
                                res_t = w
                            end
                        end
                    end
                end
                return { fn = fn, args = exp_args }, res_t or "string", true, has_agg
            elseif fn == "nullif" then
                if #args ~= 2 then
                    add_problem(ctx.problems, "arity", path .. "/args", "nullif expects 2 arguments")
                else
                    local w = common_type(arg_types[1], arg_types[2])
                    if arg_types[1] and arg_types[2] and not w then
                        add_problem(ctx.problems, "type_mismatch", path .. "/args/1",
                            "nullif arguments must share a compatible type")
                    end
                end
                return { fn = fn, args = exp_args }, common_type(arg_types[1], arg_types[2]) or "string", true, has_agg
            end
        end

        add_problem(ctx.problems, "unknown_function", path .. "/fn", "unknown function: " .. fn)
        return expr, nil, true, false
    end

    add_problem(ctx.problems, "malformed", path, "unrecognized expression node")
    return expr, nil, true, false
end

-- Verify that every non-aggregated column reference inside an aggregate query
-- appears in group_by.
local function check_grouped_expr(expr: any, group_sigs: { [string]: boolean }, path: string, problems: { Problem }): ()
    if type(expr) ~= "table" then return end
    local e = expr :: Map
    if e.fn ~= nil and AGG_FNS[tostring(e.fn)] then return end
    if group_sigs[expr_signature(e)] then return end
    if e.col ~= nil then
        add_problem(problems, "not_grouped", path, "column " .. tostring(e.col) .. " must appear in group_by or inside an aggregate")
        return
    end
    if e.fn ~= nil and type(e.args) == "table" then
        for i, a in ipairs(e.args :: { any }) do
            check_grouped_expr(a, group_sigs, path .. "/args/" .. tostring(i - 1), problems)
        end
    elseif e["case"] ~= nil and type(e["case"]) == "table" then
        for i, br in ipairs(e["case"] :: { any }) do
            if type(br) == "table" then
                local b = br :: Map
                check_grouped_expr(b["then"], group_sigs, path .. "/case/" .. tostring(i - 1) .. "/then", problems)
            end
        end
        if e["else"] ~= nil then
            check_grouped_expr(e["else"], group_sigs, path .. "/else", problems)
        end
    end
end

local function check_grouped_pred(pred: any, group_sigs: { [string]: boolean }, path: string, problems: { Problem }): ()
    if type(pred) ~= "table" then return end
    local p = pred :: Map
    if type(p["and"]) == "table" then
        for i, s in ipairs(p["and"] :: { any }) do check_grouped_pred(s, group_sigs, path .. "/and/" .. tostring(i - 1), problems) end
    elseif type(p["or"]) == "table" then
        for i, s in ipairs(p["or"] :: { any }) do check_grouped_pred(s, group_sigs, path .. "/or/" .. tostring(i - 1), problems) end
    elseif p["not"] ~= nil then
        check_grouped_pred(p["not"], group_sigs, path .. "/not", problems)
    elseif type(p.args) == "table" then
        for i, a in ipairs(p.args :: { any }) do
            check_grouped_expr(a, group_sigs, path .. "/args/" .. tostring(i - 1), problems)
        end
    end
end

-- Plan and validate a query request against target metadata.
function M.plan(req: any, target: Map): (Map?, { Problem }?)
    local problems: { Problem } = {}
    local warnings: { Problem } = {}
    local uses: { [string]: boolean } = {}

    if type(req) ~= "table" then
        add_problem(problems, "malformed", "", "request must be an object")
        return nil, problems
    end
    local r = req :: Map

    -- Allowed top-level keys
    local allowed_top: { [string]: boolean } = {
        from = true, joins = true, select = true, where = true, group_by = true,
        having = true, order_by = true, limit = true, offset = true,
        distinct = true, params = true, render = true,
    }
    for k, _ in pairs(r) do
        if not allowed_top[tostring(k)] then
            add_problem(problems, "malformed", "/" .. tostring(k), "unknown request field: " .. tostring(k))
        end
    end

    if type(r.from) ~= "table" or type((r.from :: Map).target) ~= "string" then
        add_problem(problems, "malformed", "/from", "from.target is required")
        return nil, problems
    end
    local from_tbl = r.from :: Map
    local source_alias: string? = nil
    if from_tbl.as ~= nil then
        if not valid_ident(from_tbl.as, ALIAS_MAX_LEN) then
            add_problem(problems, "malformed", "/from/as", "from.as must match alias identifier rules")
        else
            source_alias = from_tbl.as :: string
        end
    end

    -- Validate scope
    local run_id_filter: { string }? = nil
    if from_tbl.scope ~= nil then
        if type(from_tbl.scope) ~= "table" then
            add_problem(problems, "malformed", "/from/scope", "scope must be an object")
        else
            local sc = from_tbl.scope :: Map
            for sk, _ in pairs(sc) do
                if sk ~= "period" and sk ~= "run_id" then
                    add_problem(problems, "malformed", "/from/scope/" .. tostring(sk), "unknown scope field")
                end
            end
            if sc.period ~= nil then
                add_problem(problems, "scope_unsupported", "/from/scope/period",
                    "workflow targets do not declare a role=period column")
            end
            if sc.run_id ~= nil then
                add_use(uses, "lineage.run_id")
                if type(sc.run_id) == "string" and sc.run_id ~= "" then
                    run_id_filter = { sc.run_id :: string }
                elseif type(sc.run_id) == "table" and #(sc.run_id :: { any }) > 0 then
                    local list: { string } = {}
                    for i, v in ipairs(sc.run_id :: { any }) do
                        if type(v) ~= "string" or v == "" then
                            add_problem(problems, "malformed", "/from/scope/run_id/" .. tostring(i - 1), "run_id must be a non-empty string")
                        else
                            list[#list + 1] = v :: string
                        end
                    end
                    run_id_filter = list
                else
                    add_problem(problems, "malformed", "/from/scope/run_id", "scope.run_id must be a non-empty string or array of strings")
                end
            end
        end
    end

    -- Joins
    if r.joins ~= nil then
        if type(r.joins) ~= "table" then
            add_problem(problems, "malformed", "/joins", "joins must be an array")
        elseif #(r.joins :: { any }) > 0 then
            add_problem(problems, "unsupported_capability", "/joins", "joins are not supported on workflow targets")
        end
    end

    -- Render
    if r.render == true then
        add_problem(problems, "unsupported_capability", "/render", "render is not supported on workflow targets")
    elseif r.render ~= nil and type(r.render) ~= "boolean" then
        add_problem(problems, "malformed", "/render", "render must be a boolean")
    end

    -- Params
    local params: Map = {}
    if r.params ~= nil then
        if type(r.params) ~= "table" then
            add_problem(problems, "malformed", "/params", "params must be an object")
        else
            for k, v in pairs(r.params :: Map) do
                if not valid_ident(k, IDENT_MAX_LEN) then
                    add_problem(problems, "malformed", "/params/" .. tostring(k), "invalid param name")
                else
                    params[k] = v
                end
            end
        end
    end

    local columns = target.columns :: { Column }
    local ctx: PlanContext = {
        target_id = tostring(target.target),
        source_alias = source_alias,
        columns = columns,
        col_map = build_column_map(columns),
        params = params,
        select_aliases = {},
        problems = problems,
        warnings = warnings,
        uses = uses,
        node_count = 0,
        max_depth_seen = 0,
        has_aggregate = false,
        group_sigs = {},
    }

    -- Select
    if type(r.select) ~= "table" or #(r.select :: { any }) == 0 then
        add_problem(problems, "malformed", "/select", "select must be a non-empty array")
        return nil, problems
    end
    local select_items = r.select :: { any }
    if #select_items > M.LIMITS.max_select then
        add_problem(problems, "limit_exceeded", "/select", "select exceeds limit " .. tostring(M.LIMITS.max_select))
    end

    local result_columns: { Column } = {}
    local planned_select: { Map } = {}
    local seen_aliases: { [string]: boolean } = {}
    local select_sigs: { [string]: boolean } = {}

    for i, raw_item in ipairs(select_items) do
        local ipath = "/select/" .. tostring(i - 1)
        if type(raw_item) ~= "table" or (raw_item :: Map).expr == nil then
            add_problem(problems, "malformed", ipath, "select item requires expr")
        else
            local item = raw_item :: Map
            local raw_expr = item.expr
            local exp_expr, col_type, nullable, item_has_agg = analyze_expr(ctx, raw_expr, ipath .. "/expr", 1, true, true, false)
            local is_bare_col = type(raw_expr) == "table" and (raw_expr :: Map).col ~= nil
            local alias = item.as
            local name: string
            if alias ~= nil then
                if not valid_ident(alias, IDENT_MAX_LEN) then
                    add_problem(problems, "malformed", ipath .. "/as", "invalid select alias")
                    name = tostring(alias)
                else
                    name = alias :: string
                end
            elseif is_bare_col then
                name = tostring((raw_expr :: Map).col)
            else
                add_problem(problems, "alias_required", ipath, "non-column select expression requires an as alias")
                name = "_col_" .. tostring(i)
            end

            if seen_aliases[name] then
                add_problem(problems, "duplicate_alias", ipath .. "/as", "duplicate select alias: " .. name)
            else
                seen_aliases[name] = true
            end

            ctx.select_aliases[name] = {
                expr = exp_expr,
                col_type = col_type or "string",
                nullable = nullable,
                has_agg = item_has_agg,
            }
            select_sigs[expr_signature(exp_expr)] = true

            local res_col: Column = {
                name = name,
                type = col_type or "string",
                nullable = nullable,
            }
            if is_bare_col and type((raw_expr :: Map).col) == "string" then
                local col_n = (raw_expr :: Map).col :: string
                if col_n:sub(1, 1) ~= "@" then
                    res_col.source = { target = ctx.target_id, column = col_n }
                end
            end
            result_columns[#result_columns + 1] = res_col
            planned_select[#planned_select + 1] = {
                name = name,
                expr = exp_expr,
                type = res_col.type,
                nullable = res_col.nullable,
                has_agg = item_has_agg,
            }
        end
    end

    -- Where (no refs, no aggregates)
    local planned_where: any = nil
    if r.where ~= nil then
        planned_where = select(1, analyze_pred(ctx, r.where, "/where", 1, false, false, false))
    end

    -- Group by (no refs, no aggregates, no constants)
    local planned_group_by: { any } = {}
    if r.group_by ~= nil then
        if type(r.group_by) ~= "table" then
            add_problem(problems, "malformed", "/group_by", "group_by must be an array")
        else
            for i, gexpr in ipairs(r.group_by :: { any }) do
                local gpath = "/group_by/" .. tostring(i - 1)
                if is_expr_constant(gexpr) then
                    add_problem(problems, "malformed", gpath, "cannot group by a constant")
                else
                    local exp_g = select(1, analyze_expr(ctx, gexpr, gpath, 1, false, false, false))
                    planned_group_by[#planned_group_by + 1] = exp_g
                    ctx.group_sigs[expr_signature(exp_g)] = true
                    -- Any group_by other than @run_id uses aggregate capability
                    if not (type(exp_g) == "table" and (exp_g :: Map).col == "@run_id") then
                        add_use(uses, "aggregate")
                    end
                end
            end
        end
    end

    local is_aggregate = ctx.has_aggregate or #planned_group_by > 0

    -- Having (refs allowed, aggregates allowed; needs aggregate capability)
    local planned_having: any = nil
    if r.having ~= nil then
        add_use(uses, "aggregate")
        if not is_aggregate then
            add_problem(problems, "aggregate_misplaced", "/having", "having requires group_by or an aggregate in select")
        end
        planned_having = select(1, analyze_pred(ctx, r.having, "/having", 1, true, true, false))
    end

    -- Validate grouping rules on select and having when aggregate query
    if is_aggregate then
        for i, sel in ipairs(planned_select) do
            check_grouped_expr(sel.expr, ctx.group_sigs, "/select/" .. tostring(i - 1) .. "/expr", problems)
        end
        if planned_having ~= nil then
            check_grouped_pred(planned_having, ctx.group_sigs, "/having", problems)
        end
    end

    -- Distinct
    local distinct = r.distinct == true
    if r.distinct ~= nil and type(r.distinct) ~= "boolean" then
        add_problem(problems, "malformed", "/distinct", "distinct must be a boolean")
    end

    -- Order by
    local planned_order_by: { Map } = {}
    if r.order_by ~= nil then
        if type(r.order_by) ~= "table" then
            add_problem(problems, "malformed", "/order_by", "order_by must be an array")
        else
            for i, raw_ord in ipairs(r.order_by :: { any }) do
                local opath = "/order_by/" .. tostring(i - 1)
                if type(raw_ord) ~= "table" or (raw_ord :: Map).expr == nil then
                    add_problem(problems, "malformed", opath, "order_by item requires expr")
                else
                    local ord = raw_ord :: Map
                    local dir = ord.dir == nil and "asc" or ord.dir
                    if dir ~= "asc" and dir ~= "desc" then
                        add_problem(problems, "malformed", opath .. "/dir", "order_by.dir must be asc or desc")
                        dir = "asc"
                    end
                    local nulls = ord.nulls
                    if nulls == nil then
                        nulls = dir == "asc" and "last" or "first"
                    elseif nulls ~= "first" and nulls ~= "last" then
                        add_problem(problems, "malformed", opath .. "/nulls", "order_by.nulls must be first or last")
                        nulls = "last"
                    end
                    if is_expr_constant(ord.expr) then
                        add_problem(problems, "malformed", opath .. "/expr", "cannot order by a constant")
                    else
                        local exp_o, _, _, o_agg = analyze_expr(ctx, ord.expr, opath .. "/expr", 1, true, is_aggregate, false)
                        if o_agg then add_use(uses, "aggregate") end
                        if is_aggregate then
                            check_grouped_expr(exp_o, ctx.group_sigs, opath .. "/expr", problems)
                        end
                        if distinct and not select_sigs[expr_signature(exp_o)] then
                            add_problem(problems, "not_grouped", opath .. "/expr",
                                "order_by on a distinct query must reference a selected item")
                        end
                        planned_order_by[#planned_order_by + 1] = {
                            expr = exp_o,
                            dir = dir,
                            nulls = nulls,
                        }
                    end
                end
            end
        end
    end

    -- Limit and offset
    local limit = M.LIMITS.default_rows
    if r.limit ~= nil then
        if not is_safe_integer(r.limit) or (r.limit :: number) < 1 then
            add_problem(problems, "malformed", "/limit", "limit must be a positive integer")
        elseif (r.limit :: number) > M.LIMITS.max_rows then
            add_problem(problems, "limit_exceeded", "/limit",
                "limit exceeds max_rows (" .. tostring(M.LIMITS.max_rows) .. ")")
        else
            limit = math.floor(r.limit :: number)
        end
    end
    if is_aggregate and limit > M.LIMITS.max_groups then
        add_problem(warnings, "limit_exceeded", "/limit",
            "aggregate query limit lowered to max_groups (" .. tostring(M.LIMITS.max_groups) .. ")")
        limit = M.LIMITS.max_groups
    end

    local offset = 0
    if r.offset ~= nil then
        if not is_safe_integer(r.offset) or (r.offset :: number) < 0 then
            add_problem(problems, "malformed", "/offset", "offset must be a non-negative integer")
        else
            offset = math.floor(r.offset :: number)
        end
    end

    if #problems > 0 then
        return nil, problems
    end

    -- Build canonical normalized representation (refs expanded, params kept as { param }).
    local canonical_select: { Map } = {}
    for i, sel in ipairs(planned_select) do
        canonical_select[i] = { expr = sel.expr, as = sel.name }
    end
    local canonical_from: Map = { target = ctx.target_id }
    if source_alias then canonical_from.as = source_alias end
    if run_id_filter then canonical_from.scope = { run_id = run_id_filter } end

    local canonical_obj: Map = {
        from = canonical_from,
        select = canonical_select,
        distinct = distinct,
        limit = limit,
        offset = offset,
    }
    if planned_where ~= nil then canonical_obj.where = planned_where end
    if #planned_group_by > 0 then canonical_obj.group_by = planned_group_by end
    if planned_having ~= nil then canonical_obj.having = planned_having end
    if #planned_order_by > 0 then canonical_obj.order_by = planned_order_by end

    local canonical_str, c_err = canonical_json.encode(canonical_obj)
    if c_err or type(canonical_str) ~= "string" then
        canonical_str = "{}"
    end

    return {
        columns = result_columns,
        select = planned_select,
        where = planned_where,
        group_by = planned_group_by,
        having = planned_having,
        order_by = planned_order_by,
        distinct = distinct,
        limit = limit,
        offset = offset,
        is_aggregate = is_aggregate,
        run_id_filter = run_id_filter,
        params = params,
        canonical = canonical_str,
        uses = sorted_keys(uses),
        warnings = warnings,
    }, nil
end

-- ── Runtime Evaluator ────────────────────────────────────────────────────────

local eval_expr: (any, Map?, { Map }?, Map) -> (any?, string?)
local eval_pred: (any, Map?, { Map }?, Map) -> (boolean, string?)

local function compare_values(a: any, b: any): number
    if a == b then return 0 end
    if type(a) == "number" and type(b) == "number" then
        return (a :: number) < (b :: number) and -1 or 1
    end
    if type(a) == "boolean" and type(b) == "boolean" then
        return (not a and b) and -1 or 1
    end
    local sa, sb = tostring(a), tostring(b)
    if sa < sb then return -1 elseif sa > sb then return 1 else return 0 end
end

local function eval_aggregate(fn: string, args: { any }, filter: any?, group_rows: { Map }, params: Map): (any?, string?)
    local filtered_rows: { Map } = group_rows
    if filter ~= nil then
        filtered_rows = {}
        for _, row in ipairs(group_rows) do
            local ok, err = eval_pred(filter, row, nil, params)
            if err then return nil, err end
            if ok then filtered_rows[#filtered_rows + 1] = row end
        end
    end

    if fn == "count" then
        if #args == 0 then return #filtered_rows, nil end
        local n = 0
        for _, row in ipairs(filtered_rows) do
            local v, err = eval_expr(args[1], row, nil, params)
            if err then return nil, err end
            if v ~= nil then n = n + 1 end
        end
        return n, nil
    elseif fn == "count_distinct" then
        local seen: { [string]: boolean } = {}
        local n = 0
        for _, row in ipairs(filtered_rows) do
            local v, err = eval_expr(args[1], row, nil, params)
            if err then return nil, err end
            if v ~= nil then
                local k = type(v) .. ":" .. tostring(v)
                if not seen[k] then
                    seen[k] = true
                    n = n + 1
                end
            end
        end
        return n, nil
    elseif fn == "sum" then
        local total = 0
        local count = 0
        for _, row in ipairs(filtered_rows) do
            local v, err = eval_expr(args[1], row, nil, params)
            if err then return nil, err end
            if type(v) == "number" then
                total = total + (v :: number)
                count = count + 1
            end
        end
        if count == 0 then return nil, nil end
        if not is_finite_number(total) then return nil, "numeric overflow in sum" end
        return total, nil
    elseif fn == "avg" then
        local total = 0
        local count = 0
        for _, row in ipairs(filtered_rows) do
            local v, err = eval_expr(args[1], row, nil, params)
            if err then return nil, err end
            if type(v) == "number" then
                total = total + (v :: number)
                count = count + 1
            end
        end
        if count == 0 then return nil, nil end
        local avg = total / count
        if not is_finite_number(avg) then return nil, "numeric overflow in avg" end
        return avg, nil
    elseif fn == "min" or fn == "max" then
        local best: any = nil
        for _, row in ipairs(filtered_rows) do
            local v, err = eval_expr(args[1], row, nil, params)
            if err then return nil, err end
            if v ~= nil then
                if best == nil then
                    best = v
                else
                    local cmp = compare_values(v, best)
                    if (fn == "min" and cmp < 0) or (fn == "max" and cmp > 0) then
                        best = v
                    end
                end
            end
        end
        return best, nil
    end
    return nil, "unknown aggregate: " .. fn
end

eval_expr = function(expr: any, row: Map?, group_rows: { Map }?, params: Map): (any?, string?)
    if type(expr) ~= "table" then return nil, nil end
    local e = expr :: Map

    if e.col ~= nil then
        local src = row or (group_rows and group_rows[1])
        if not src then return nil, nil end
        return src[e.col :: string], nil
    end

    for k, _ in pairs(e) do
        if k == "value" then return e.value, nil end
    end

    if e.param ~= nil then
        return params[e.param :: string], nil
    end

    if e["case"] ~= nil then
        for _, branch in ipairs(e["case"] :: { Map }) do
            local cond, cerr = eval_pred(branch["when"], row, group_rows, params)
            if cerr then return nil, cerr end
            if cond then
                return eval_expr(branch["then"], row, group_rows, params)
            end
        end
        if e["else"] ~= nil then
            return eval_expr(e["else"], row, group_rows, params)
        end
        return nil, nil
    end

    if e.fn ~= nil then
        local fn = e.fn :: string
        local args: { any } = type(e.args) == "table" and (e.args :: { any }) or {}

        if AGG_FNS[fn] then
            return eval_aggregate(fn, args, e.filter, group_rows or {}, params)
        end

        if fn == "bucket" then
            local v, err = eval_expr(args[1], row, group_rows, params)
            if err then return nil, err end
            local grain = type(args[2]) == "table" and tostring((args[2] :: Map).value or "") or ""
            return format_bucket(v, grain), nil
        elseif fn == "lower" then
            local v, err = eval_expr(args[1], row, group_rows, params)
            if err then return nil, err end
            return type(v) == "string" and (v :: string):lower() or nil, nil
        elseif fn == "upper" then
            local v, err = eval_expr(args[1], row, group_rows, params)
            if err then return nil, err end
            return type(v) == "string" and (v :: string):upper() or nil, nil
        elseif fn == "to_text" then
            local v, err = eval_expr(args[1], row, group_rows, params)
            if err then return nil, err end
            if v == nil then return nil, nil end
            if type(v) == "boolean" then return v and "true" or "false", nil end
            return tostring(v), nil
        elseif fn == "coalesce" then
            for _, a in ipairs(args) do
                local v, err = eval_expr(a, row, group_rows, params)
                if err then return nil, err end
                if v ~= nil then return v, nil end
            end
            return nil, nil
        elseif fn == "nullif" then
            local a, ea = eval_expr(args[1], row, group_rows, params)
            if ea then return nil, ea end
            local b, eb = eval_expr(args[2], row, group_rows, params)
            if eb then return nil, eb end
            if a ~= nil and b ~= nil and compare_values(a, b) == 0 then return nil, nil end
            return a, nil
        elseif fn == "neg" then
            local v, err = eval_expr(args[1], row, group_rows, params)
            if err then return nil, err end
            if type(v) ~= "number" then return nil, nil end
            return -(v :: number), nil
        elseif fn == "abs" then
            local v, err = eval_expr(args[1], row, group_rows, params)
            if err then return nil, err end
            if type(v) ~= "number" then return nil, nil end
            return math.abs(v :: number), nil
        elseif fn == "round" then
            local v, err = eval_expr(args[1], row, group_rows, params)
            if err then return nil, err end
            if type(v) ~= "number" then return nil, nil end
            local prec = 0
            if #args == 2 then
                local p, perr = eval_expr(args[2], row, group_rows, params)
                if perr then return nil, perr end
                if type(p) == "number" then prec = math.floor(p :: number) end
            end
            local mult = 10 ^ prec
            local rounded = math.floor((v :: number) * mult + 0.5) / mult
            if not is_finite_number(rounded) then return nil, "numeric overflow in round" end
            return rounded, nil
        elseif fn == "add" or fn == "sub" or fn == "mul" or fn == "div" then
            local a, ea = eval_expr(args[1], row, group_rows, params)
            if ea then return nil, ea end
            local b, eb = eval_expr(args[2], row, group_rows, params)
            if eb then return nil, eb end
            if type(a) ~= "number" or type(b) ~= "number" then return nil, nil end
            local na, nb = a :: number, b :: number
            if fn == "div" then
                if nb == 0 then return nil, "division by zero" end
                local res = na / nb
                if not is_finite_number(res) then return nil, "numeric overflow in div" end
                return res, nil
            elseif fn == "add" then
                local res = na + nb
                if not is_finite_number(res) then return nil, "numeric overflow in add" end
                return res, nil
            elseif fn == "sub" then
                local res = na - nb
                if not is_finite_number(res) then return nil, "numeric overflow in sub" end
                return res, nil
            else
                local res = na * nb
                if not is_finite_number(res) then return nil, "numeric overflow in mul" end
                return res, nil
            end
        end
    end

    return nil, nil
end

eval_pred = function(pred: any, row: Map?, group_rows: { Map }?, params: Map): (boolean, string?)
    if type(pred) ~= "table" then return false, nil end
    local p = pred :: Map

    if p["and"] ~= nil then
        for _, sub in ipairs(p["and"] :: { any }) do
            local ok, err = eval_pred(sub, row, group_rows, params)
            if err then return false, err end
            if not ok then return false, nil end
        end
        return true, nil
    elseif p["or"] ~= nil then
        for _, sub in ipairs(p["or"] :: { any }) do
            local ok, err = eval_pred(sub, row, group_rows, params)
            if err then return false, err end
            if ok then return true, nil end
        end
        return false, nil
    elseif p["not"] ~= nil then
        local ok, err = eval_pred(p["not"], row, group_rows, params)
        if err then return false, err end
        return not ok, nil
    elseif type(p.op) == "string" then
        local op = p.op :: string
        local args = p.args :: { any }
        local left, lerr = eval_expr(args[1], row, group_rows, params)
        if lerr then return false, lerr end

        if op == "is_null" then return left == nil, nil end
        if op == "not_null" then return left ~= nil, nil end
        if left == nil then return false, nil end

        if op == "in" then
            local vals = (args[2] :: Map).values :: { any }
            for _, v in ipairs(vals) do
                if v ~= nil and compare_values(left, v) == 0 then return true, nil end
            end
            return false, nil
        elseif op == "between" then
            local lo, lo_err = eval_expr(args[2], row, group_rows, params)
            if lo_err then return false, lo_err end
            local hi, hi_err = eval_expr(args[3], row, group_rows, params)
            if hi_err then return false, hi_err end
            if lo == nil or hi == nil then return false, nil end
            return compare_values(left, lo) >= 0 and compare_values(left, hi) <= 0, nil
        end

        local right, rerr = eval_expr(args[2], row, group_rows, params)
        if rerr then return false, rerr end
        if right == nil then return false, nil end

        if op == "eq" then return compare_values(left, right) == 0, nil
        elseif op == "ne" then return compare_values(left, right) ~= 0, nil
        elseif op == "lt" then return compare_values(left, right) < 0, nil
        elseif op == "lte" then return compare_values(left, right) <= 0, nil
        elseif op == "gt" then return compare_values(left, right) > 0, nil
        elseif op == "gte" then return compare_values(left, right) >= 0, nil
        elseif op == "contains" then
            if not is_valid_like_value(left) or not is_valid_like_value(right) then return false, nil end
            return (left :: string):lower():find((right :: string):lower(), 1, true) ~= nil, nil
        elseif op == "starts_with" then
            if not is_valid_like_value(left) or not is_valid_like_value(right) then return false, nil end
            local ls, rs = (left :: string):lower(), (right :: string):lower()
            return ls:sub(1, #rs) == rs, nil
        elseif op == "ends_with" then
            if not is_valid_like_value(left) or not is_valid_like_value(right) then return false, nil end
            local ls, rs = (left :: string):lower(), (right :: string):lower()
            return #rs == 0 or ls:sub(-#rs) == rs, nil
        elseif op == "like" then
            if not is_valid_like_value(left) or not is_valid_like_value(right) then return false, nil end
            return match_like(left :: string, right :: string), nil
        end
    end

    return false, nil
end

local function coerce_output_value(val: any, col_type: string): (any?, string?)
    if val == nil then return nil, nil end
    if col_type == "integer" then
        if not is_finite_number(val) then return nil, "numeric overflow in integer result" end
        local floored = math.floor(val :: number)
        if math.abs(floored) > MAX_SAFE_INTEGER then return nil, "integer exceeds safe range" end
        return floored, nil
    elseif col_type == "number" then
        if not is_finite_number(val) then return nil, "non-finite number in result" end
        return val, nil
    elseif col_type == "boolean" then
        return val == true, nil
    end
    return tostring(val), nil
end

local function sort_entries(entries: { Map }, order_spec: { Map }, tiebreak_cols: { string }): ()
    table.sort(entries, function(a: Map, b: Map): boolean
        local av = a.order_vals :: { any }
        local bv = b.order_vals :: { any }
        for i, spec in ipairs(order_spec) do
            local x, y = av[i], bv[i]
            if x ~= y then
                if x == nil then return spec.nulls == "first" end
                if y == nil then return spec.nulls == "last" end
                local cmp = compare_values(x, y)
                if cmp ~= 0 then
                    return spec.dir == "desc" and cmp > 0 or cmp < 0
                end
            end
        end
        for _, col in ipairs(tiebreak_cols) do
            local x = (a.tie :: Map)[col]
            local y = (b.tie :: Map)[col]
            if x ~= y then
                if x == nil then return false end
                if y == nil then return true end
                local cmp = compare_values(x, y)
                if cmp ~= 0 then return cmp < 0 end
            end
        end
        return (a.seq :: number) < (b.seq :: number)
    end)
end

-- Execute a validated plan over normalized target rows.
function M.execute(plan: Map, target: Map): (Map?, string?)
    local all_rows = target.rows :: { Map }
    local total = #all_rows
    local params = plan.params :: Map

    -- 1. Scope filter (run_id)
    local scoped: { Map } = all_rows
    if type(plan.run_id_filter) == "table" then
        local wanted: { [string]: boolean } = {}
        for _, rid in ipairs(plan.run_id_filter :: { string }) do wanted[rid] = true end
        scoped = {}
        for _, row in ipairs(all_rows) do
            local rid = row["@run_id"]
            if type(rid) == "string" and wanted[rid] then
                scoped[#scoped + 1] = row
            end
        end
    end

    -- 2. Where filter
    local filtered_rows: { Map } = scoped
    if plan.where ~= nil then
        filtered_rows = {}
        for _, row in ipairs(scoped) do
            local ok, err = eval_pred(plan.where, row, nil, params)
            if err then return nil, err end
            if ok then filtered_rows[#filtered_rows + 1] = row end
        end
    end

    local planned_select = plan.select :: { Map }
    local planned_order = plan.order_by :: { Map }
    local result_entries: { Map } = {}

    if plan.is_aggregate == true then
        local group_by = plan.group_by :: { any }
        local groups_order: { string } = {}
        local groups_map: { [string]: { rows: { Map }, sample: Map? } } = {}

        if #group_by == 0 then
            -- Ungrouped aggregate always produces 1 row (even over 0 input rows).
            groups_order[1] = "__all__"
            groups_map["__all__"] = { rows = filtered_rows, sample = filtered_rows[1] }
        else
            for _, row in ipairs(filtered_rows) do
                local key_parts: { any } = {}
                for i, gexpr in ipairs(group_by) do
                    local gv, gerr = eval_expr(gexpr, row, nil, params)
                    if gerr then return nil, gerr end
                    key_parts[i] = gv == nil and "__null__" or (type(gv) .. ":" .. tostring(gv))
                end
                local gkey = table.concat(key_parts, "\0")
                local grp = groups_map[gkey]
                if not grp then
                    grp = { rows = {}, sample = row }
                    groups_map[gkey] = grp
                    groups_order[#groups_order + 1] = gkey
                end
                grp.rows[#grp.rows + 1] = row
            end
        end

        for idx, gkey in ipairs(groups_order) do
            local grp = groups_map[gkey]
            if grp then
                local grp_sample: Map? = grp.sample
                local grp_rows: { Map } = grp.rows
                local keep = true
                if plan.having ~= nil then
                    local hok, herr = eval_pred(plan.having, grp_sample, grp_rows, params)
                    if herr then return nil, herr end
                    keep = hok
                end
                if keep then
                    local out_row: Map = {}
                    for _, sel in ipairs(planned_select) do
                        local raw_v, verr = eval_expr(sel.expr, grp_sample, grp_rows, params)
                        if verr then return nil, verr end
                        local v, cerr = coerce_output_value(raw_v, sel.type :: string)
                        if cerr then return nil, cerr end
                        if v ~= nil then out_row[sel.name :: string] = v end
                    end
                    local ord_vals: { any } = {}
                    for oi, ord in ipairs(planned_order) do
                        local ov, oerr = eval_expr(ord.expr, grp_sample, grp_rows, params)
                        if oerr then return nil, oerr end
                        ord_vals[oi] = ov
                    end
                    result_entries[#result_entries + 1] = {
                        row = out_row,
                        order_vals = ord_vals,
                        tie = out_row,
                        seq = idx,
                    }
                end
            end
        end
    else
        for idx, row in ipairs(filtered_rows) do
            local out_row: Map = {}
            for _, sel in ipairs(planned_select) do
                local raw_v, verr = eval_expr(sel.expr, row, nil, params)
                if verr then return nil, verr end
                local v, cerr = coerce_output_value(raw_v, sel.type :: string)
                if cerr then return nil, cerr end
                if v ~= nil then out_row[sel.name :: string] = v end
            end
            local ord_vals: { any } = {}
            for oi, ord in ipairs(planned_order) do
                local ov, oerr = eval_expr(ord.expr, row, nil, params)
                if oerr then return nil, oerr end
                ord_vals[oi] = ov
            end
            result_entries[#result_entries + 1] = {
                row = out_row,
                order_vals = ord_vals,
                tie = plan.distinct == true and out_row or row,
                seq = idx,
            }
        end
    end

    -- Distinct deduplication
    if plan.distinct == true then
        local seen: { [string]: boolean } = {}
        local deduped: { Map } = {}
        for _, entry in ipairs(result_entries) do
            local r = entry.row :: Map
            local parts: { string } = {}
            for i, sel in ipairs(planned_select) do
                local v = r[sel.name :: string]
                parts[i] = v == nil and "__null__" or (type(v) .. ":" .. tostring(v))
            end
            local sig = table.concat(parts, "\0")
            if not seen[sig] then
                seen[sig] = true
                deduped[#deduped + 1] = entry
            end
        end
        result_entries = deduped
    end

    -- Deterministic total ordering
    local tiebreak_cols: { string } = {}
    if plan.distinct == true or plan.is_aggregate == true then
        for _, sel in ipairs(planned_select) do
            tiebreak_cols[#tiebreak_cols + 1] = sel.name :: string
        end
    else
        local target_key = target.key :: { string }
        if #target_key > 0 then
            for _, k in ipairs(target_key) do tiebreak_cols[#tiebreak_cols + 1] = k end
        else
            tiebreak_cols[1] = "@id"
        end
    end
    sort_entries(result_entries, planned_order, tiebreak_cols)

    local filtered_count = #result_entries
    local offset = plan.offset :: number
    local limit = plan.limit :: number
    local page_rows: { Map } = {}
    local start_i = offset + 1
    local end_i = math.min(filtered_count, offset + limit)
    for i = start_i, end_i do
        page_rows[#page_rows + 1] = result_entries[i].row :: Map
    end

    return {
        columns = plan.columns,
        rows = page_rows,
        page = {
            total = total,
            filtered = filtered_count,
            offset = offset,
            limit = limit,
            returned = #page_rows,
        },
    }, nil
end

-- Execute a keyed lookup over normalized target rows.
function M.execute_lookup(req: Map, target: Map): (Map?, Map?)
    local key_cols = target.key :: { string }
    if #key_cols == 0 then
        return nil, {
            code = "invalid_request",
            message = "target does not declare a primary key for lookup",
            retriable = false,
            scope = "item",
            details = { reason = "keys_invalid" },
        }
    end
    if type(req.keys) ~= "table" or #(req.keys :: { any }) == 0 then
        return nil, {
            code = "invalid_request",
            message = "keys must be a non-empty array",
            retriable = false,
            scope = "item",
            details = { reason = "keys_invalid" },
        }
    end
    local keys = req.keys :: { any }
    if #keys > M.LIMITS.max_lookup_keys then
        return nil, {
            code = "invalid_request",
            message = "keys exceeds max_lookup_keys (" .. tostring(M.LIMITS.max_lookup_keys) .. ")",
            retriable = false,
            scope = "item",
            details = { reason = "limit_exceeded" },
        }
    end

    local col_map = build_column_map(target.columns :: { Column })
    local key_set: { [string]: boolean } = {}
    for _, kc in ipairs(key_cols) do key_set[kc] = true end

    -- Validate optional scope
    local run_id_filter: { [string]: boolean }? = nil
    if req.scope ~= nil then
        if type(req.scope) ~= "table" then
            return nil, { code = "invalid_request", message = "scope must be an object", retriable = false, scope = "item", details = { reason = "invalid_query" } }
        end
        local sc = req.scope :: Map
        if sc.period ~= nil then
            return nil, { code = "invalid_request", message = "target has no period column", retriable = false, scope = "item", details = { reason = "scope_unsupported" } }
        end
        if sc.run_id ~= nil then
            run_id_filter = {}
            if type(sc.run_id) == "string" and sc.run_id ~= "" then
                (run_id_filter :: { [string]: boolean })[sc.run_id :: string] = true
            elseif type(sc.run_id) == "table" and #(sc.run_id :: { any }) > 0 then
                for _, rid in ipairs(sc.run_id :: { any }) do
                    if type(rid) ~= "string" or rid == "" then
                        return nil, { code = "invalid_request", message = "invalid scope.run_id", retriable = false, scope = "item", details = { reason = "invalid_query" } }
                    end
                    (run_id_filter :: { [string]: boolean })[rid :: string] = true
                end
            else
                return nil, { code = "invalid_request", message = "invalid scope.run_id", retriable = false, scope = "item", details = { reason = "invalid_query" } }
            end
        end
    end

    -- Validate requested extra columns
    local extra_cols: { string }? = nil
    if req.columns ~= nil then
        if type(req.columns) ~= "table" then
            return nil, { code = "invalid_request", message = "columns must be an array", retriable = false, scope = "item", details = { reason = "keys_invalid" } }
        end
        extra_cols = {}
        for _, c in ipairs(req.columns :: { any }) do
            if type(c) ~= "string" or (c :: string):sub(1, 1) == "@" or not col_map[c :: string] then
                return nil, { code = "invalid_request", message = "unknown column in lookup: " .. tostring(c), retriable = false, scope = "item", details = { reason = "keys_invalid" } }
            end
            (extra_cols :: { string })[#(extra_cols :: { string }) + 1] = c :: string
        end
    end

    -- Validate every key object
    for i, raw_key in ipairs(keys) do
        if type(raw_key) ~= "table" then
            return nil, { code = "invalid_request", message = "key " .. tostring(i) .. " must be an object", retriable = false, scope = "item", details = { reason = "keys_invalid" } }
        end
        local kt = raw_key :: Map
        local count = 0
        for k, v in pairs(kt) do
            if not key_set[tostring(k)] then
                return nil, { code = "invalid_request", message = "unexpected key column: " .. tostring(k), retriable = false, scope = "item", details = { reason = "keys_invalid" } }
            end
            local col = col_map[tostring(k)]
            if not col or not scalar_strict_key_fits_type(v, col.type) then
                return nil, { code = "invalid_request", message = "key value does not fit column type: " .. tostring(k), retriable = false, scope = "item", details = { reason = "keys_invalid" } }
            end
            count = count + 1
        end
        if count ~= #key_cols then
            return nil, { code = "invalid_request", message = "key " .. tostring(i) .. " must name every key column", retriable = false, scope = "item", details = { reason = "keys_invalid" } }
        end
    end

    local function key_sig(obj: Map): string
        local parts: { string } = {}
        for i, kc in ipairs(key_cols) do
            local v = obj[kc]
            parts[i] = type(v) .. ":" .. tostring(v)
        end
        return table.concat(parts, "\0")
    end

    local index: { [string]: Map } = {}
    for _, row in ipairs(target.rows :: { Map }) do
        local keep = true
        if run_id_filter then
            local rid = row["@run_id"]
            keep = type(rid) == "string" and (run_id_filter :: { [string]: boolean })[rid] == true
        end
        if keep then
            local complete = true
            for _, kc in ipairs(key_cols) do
                if row[kc] == nil then complete = false; break end
            end
            if complete then
                index[key_sig(row)] = row
            end
        end
    end

    local found: { Map } = {}
    local missing: { Map } = {}
    for _, raw_key in ipairs(keys) do
        local kt = raw_key :: Map
        local matched = index[key_sig(kt)]
        if matched then
            local entry: Map = {
                key = deep_copy(kt),
                run_id = matched["@run_id"],
            }
            if extra_cols then
                local cols_out: Map = {}
                for _, cname in ipairs(extra_cols) do
                    if matched[cname] ~= nil then
                        cols_out[cname] = matched[cname]
                    end
                end
                entry.columns = cols_out
            end
            found[#found + 1] = entry
        else
            missing[#missing + 1] = deep_copy(kt)
        end
    end

    return {
        success = true,
        key = key_cols,
        found = found,
        missing = missing,
        data_version = tostring(target.data_version),
    }, nil
end

return M
