-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Validated runtime settings for the one workflows owner policy entry, with
-- optional administrator overrides stored in kickside.settings:settings.
local registry = require("registry")
local time = require("time")
local funcs = require("funcs")

local M = {}
M.ENTRY = "kickside.workflows:policy"
local SETTINGS_OVERRIDES_FN = "kickside.workflows.policy:settings_overrides"

local DAY_MS = 24 * 60 * 60 * 1000
local MIN_COUNT_CAP_AGE_MS = 60 * 1000
local MAX_COUNT_CAP_AGE_MS = 24 * 60 * 60 * 1000
local MAX_RUNS_PER_WORKFLOW_LIMIT = 100000
local DEFAULT_MAX_RUNS_PER_WORKFLOW = 200
local DEFAULT_COUNT_CAP_MIN_AGE = "15m"

local EDITABLE_KEYS: { [string]: boolean } = {
    ["retention.runs"] = true,
    ["retention.max_runs_per_workflow"] = true,
    ["retention.count_cap_min_age"] = true,
}

local function copy_table(value: any): any
    if type(value) ~= "table" then return value end
    local out: { [any]: any } = {}
    for key, item in pairs(value) do out[key] = copy_table(item) end
    return out
end

function M.editable(key: any): boolean
    return type(key) == "string" and EDITABLE_KEYS[key :: string] == true
end

local function invalid(path: string, reason: string): error
    return (errors.new({ kind = errors.INVALID, retryable = false,
        message = M.ENTRY .. " " .. path .. " " .. reason }) :: error)
end

local function positive_integer(value: any, path: string, max: integer): (integer?, error?)
    if type(value) ~= "number" or value ~= math.floor(value) or value < 1 or value > max then
        return nil, invalid(path, "must be a positive integer no greater than " .. tostring(max))
    end
    return math.floor(value) :: integer, nil
end

local function non_negative_integer(value: any, path: string, max: integer): (integer?, error?)
    if type(value) ~= "number" or value ~= math.floor(value) or value < 0 or value > max then
        return nil, invalid(path, "must be an integer in [0," .. tostring(max) .. "]")
    end
    return math.floor(value) :: integer, nil
end

local function duration_ms(value: any, path: string): (integer?, error?)
    if type(value) ~= "string" or value == "" then
        return nil, invalid(path, "must be a positive duration")
    end
    local days = value:match("^(%d+)d$")
    if days then
        local count = tonumber(days)
        if not count or count < 1 or count > 36500 then
            return nil, invalid(path, "must be a positive finite duration")
        end
        return math.floor(count * DAY_MS) :: integer, nil
    end
    local parsed, parse_err = time.parse_duration(value)
    if parse_err or not parsed then
        return nil, invalid(path, "must be a positive duration: " .. tostring(value))
    end
    local milliseconds = math.floor((parsed :: any):milliseconds())
    if milliseconds < 1 then return nil, invalid(path, "must be positive") end
    return milliseconds :: integer, nil
end

local function retention_runs_window(value: any): (integer?, integer?, error?)
    if type(value) ~= "string" or value == "" then
        return nil, nil, invalid("retention.runs", "must be a duration in [1d,3650d]")
    end
    local raw_days = value:match("^(%d+)d$")
    if raw_days then
        local days = tonumber(raw_days)
        if not days or days < 1 or days > 3650 then
            return nil, nil, invalid("retention.runs", "must be a day duration in [1d,3650d]")
        end
        return math.floor(days) :: integer, math.floor(days * DAY_MS) :: integer, nil
    end
    local parsed, parse_err = time.parse_duration(value)
    if parse_err or not parsed then
        return nil, nil, invalid("retention.runs", "must be a duration in [1d,3650d]: " .. tostring(value))
    end
    local ms = math.floor((parsed :: any):milliseconds())
    if ms < DAY_MS or ms > 3650 * DAY_MS then
        return nil, nil, invalid("retention.runs", "must be a duration in [1d,3650d]")
    end
    return math.max(1, math.floor(ms / DAY_MS)) :: integer, ms :: integer, nil
end

function M.resolve(meta: any): (any?, error?)
    if type(meta) ~= "table" then return nil, invalid("meta", "must be an object") end
    local limits = meta.limits
    if type(limits) ~= "table" then return nil, invalid("limits", "must be an object") end
    local creation_payload_bytes, creation_err = positive_integer(
        limits.creation_payload_bytes, "limits.creation_payload_bytes", 2147483647)
    if creation_err then return nil, creation_err end
    local max_inflight_runs, inflight_err = positive_integer(
        limits.max_inflight_runs, "limits.max_inflight_runs", 10000)
    if inflight_err then return nil, inflight_err end
    local document_bytes, document_err = positive_integer(limits.document_bytes, "limits.document_bytes", 2147483647)
    if document_err then return nil, document_err end
    local command_bytes, command_err = positive_integer(limits.command_bytes, "limits.command_bytes", 2147483647)
    if command_err then return nil, command_err end

    local launch = meta.launch
    if type(launch) ~= "table" then return nil, invalid("launch", "must be an object") end
    local admission_timeout_ms, timeout_err = duration_ms(launch.admission_timeout, "launch.admission_timeout")
    if timeout_err then return nil, timeout_err end
    local check = launch.completion_check
    if type(check) ~= "table" then
        return nil, invalid("launch.completion_check", "must be an object")
    end
    local initial_ms, initial_err = duration_ms(check.initial, "launch.completion_check.initial")
    if initial_err then return nil, initial_err end
    local max_ms, max_err = duration_ms(check.max, "launch.completion_check.max")
    if max_err then return nil, max_err end
    if (max_ms :: integer) < (initial_ms :: integer) then
        return nil, invalid("launch.completion_check.max", "must be at least initial")
    end
    local batch, batch_err = positive_integer(check.batch, "launch.completion_check.batch", 10000)
    if batch_err then return nil, batch_err end

    local retention = meta.retention
    if type(retention) ~= "table" then return nil, invalid("retention", "must be an object") end
    local runs_days, runs_ms, retention_err = retention_runs_window(retention.runs)
    if retention_err then return nil, retention_err end
    local raw_max_runs = retention.max_runs_per_workflow
    if raw_max_runs == nil then raw_max_runs = DEFAULT_MAX_RUNS_PER_WORKFLOW end
    local max_runs_per_workflow, max_runs_err = non_negative_integer(
        raw_max_runs, "retention.max_runs_per_workflow", MAX_RUNS_PER_WORKFLOW_LIMIT)
    if max_runs_err then return nil, max_runs_err end
    local raw_count_cap_age = retention.count_cap_min_age
    if raw_count_cap_age == nil then raw_count_cap_age = DEFAULT_COUNT_CAP_MIN_AGE end
    local count_cap_min_age_ms, grace_err = duration_ms(raw_count_cap_age, "retention.count_cap_min_age")
    if grace_err then return nil, grace_err end
    if (count_cap_min_age_ms :: integer) < MIN_COUNT_CAP_AGE_MS
        or (count_cap_min_age_ms :: integer) > MAX_COUNT_CAP_AGE_MS then
        return nil, invalid("retention.count_cap_min_age", "must be a duration in [1m,24h]")
    end

    return {
        creation_payload_bytes = creation_payload_bytes :: integer,
        max_inflight_runs = max_inflight_runs :: integer,
        document_bytes = document_bytes :: integer,
        command_bytes = command_bytes :: integer,
        admission_timeout_ms = admission_timeout_ms :: integer,
        completion_initial_ms = initial_ms :: integer,
        completion_max_ms = max_ms :: integer,
        completion_batch = batch :: integer,
        retention_runs_days = runs_days :: integer,
        retention_runs_ms = runs_ms :: integer,
        retention_max_runs_per_workflow = max_runs_per_workflow :: integer,
        retention_count_cap_min_age_ms = count_cap_min_age_ms :: integer,
    }, nil
end

function M.runtime(overrides: table?): (any?, error?)
    local entry, get_err = registry.get(M.ENTRY)
    if get_err or not entry then
        return nil, (errors.new({ kind = errors.UNAVAILABLE, retryable = true,
            message = M.ENTRY .. " is unavailable: " .. tostring(get_err) }) :: error)
    end
    if type(overrides) ~= "table" or next(overrides) == nil then
        return M.resolve((entry :: any).meta)
    end
    local meta = copy_table((entry :: any).meta)
    if type(meta) ~= "table" then return nil, invalid("meta", "must be an object") end
    for key, value in pairs(overrides) do
        if not M.editable(key) then
            return nil, invalid(tostring(key), "is not live-editable")
        end
        local group, field = tostring(key):match("^([^.]+)%.(.+)$")
        if not group or not field or type(meta[group]) ~= "table" then
            return nil, invalid(tostring(group or key), "must be an object")
        end
        meta[group][field] = copy_table(value)
    end
    return M.resolve(meta)
end

function M.policy(): (any?, error?)
    local overrides: table? = nil
    local result, call_err = funcs.call(SETTINGS_OVERRIDES_FN)
    if call_err then
        if not errors.is(call_err, errors.NOT_FOUND) and not errors.is(call_err, errors.PERMISSION_DENIED) then
            return nil, errors.wrap(call_err, "Workflows policy settings read failed")
        end
    elseif type(result) == "table" and next(result) ~= nil then
        overrides = result
    end
    return M.runtime(overrides)
end

function M.next_completion_delay(settings: any, elapsed_ms: number): integer
    local initial_ms = (settings :: any).completion_initial_ms :: integer
    local maximum_ms = (settings :: any).completion_max_ms :: integer
    local elapsed = math.max(0, math.floor(elapsed_ms))
    local interval = initial_ms
    local next_boundary = initial_ms
    -- Derive exponential retry bands from persisted run age, so retry timing
    -- remains recoverable without a separate attempt counter.
    while elapsed >= next_boundary and interval < maximum_ms do
        next_boundary = next_boundary + interval
        interval = math.min(maximum_ms, interval * 2)
    end
    return interval
end

return M
