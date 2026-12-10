-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}

type Details = { [string]: unknown }
type Failure = {
    kind: string?,
    code: string?,
    retryable: boolean?,
    details: Details?,
}

local function identifier(value: unknown): string?
    if type(value) == "string" and #value <= 80 and value:match("^[%w_%-]+$") then return value end
    return nil
end

function M.inspect(value: unknown): Failure
    if type(value) == "userdata" then
        local native = value :: error
        local details = native:details() :: Details?
        return {
            kind = identifier(native:kind()),
            code = details and identifier(details.code) or nil,
            retryable = native:retryable(),
            details = details,
        }
    end
    if type(value) == "table" then
        local fields = value :: Details
        local details = type(fields.details) == "table" and fields.details :: Details or nil
        local retryable: boolean? = nil
        if type(fields.retryable) == "boolean" then retryable = fields.retryable :: boolean end
        return {
            kind = identifier(fields.kind),
            code = identifier(fields.code) or (details and identifier(details.code)),
            retryable = retryable,
            details = details,
        }
    end
    return {}
end

function M.temporary(problem: Failure): boolean
    local kind = problem.kind
    if problem.retryable == false or kind == errors.INVALID or kind == errors.PERMISSION_DENIED
        or kind == errors.NOT_FOUND or kind == errors.CONFLICT or kind == errors.ALREADY_EXISTS
        or kind == errors.CANCELED then return false end
    return problem.retryable == true or kind == errors.UNAVAILABLE or kind == errors.TIMEOUT
        or kind == errors.RATE_LIMITED
end

-- Settings flattens database and cache-reload failures at its contract boundary.
-- Only its storage errors are safe to retry as strings.
function M.settings_temporary(value: unknown): boolean
    if type(value) == "string" then
        return value == "settings db unavailable" or value:match("^settings cache reload failed: ") ~= nil
            or value:match("^settings write failed: ") ~= nil
    end
    return M.temporary(M.inspect(value))
end

function M.restored_stale_selection(problem: Failure): boolean
    local details = problem.details
    if problem.code ~= "MIGRATION_SELECTION_STALE" or not details or type(details.rollback) ~= "table"
        or details.rollback_error ~= nil or type(details.execution) ~= "table" then return false end
    local execution = details.execution :: Details
    local registry = execution["2"]
    local migration = execution["3"]
    if type(registry) ~= "table" or type(migration) ~= "table" then return false end
    local registry_step = registry :: Details
    local migration_step = migration :: Details
    return registry_step.step == "governance" and registry_step.status == "rolled_back"
        and migration_step.step == "migrations" and migration_step.status == "failed"
        and execution["4"] == nil
end

return M
