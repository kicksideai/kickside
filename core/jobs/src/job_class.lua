-- Job classes a job type declares on its worker entry (meta.job_class).
local registry = require("registry")
local job_types = require("job_types")

local M = {}

local function types_of(class: string): ({ string }?, error?)
    local entries, err = registry.find({ [job_types.JOB_CLASS_META] = class })
    if err then
        return nil, errors.wrap(err, class .. " job types unavailable")
    end
    local ids: { string } = {}
    for _, entry in ipairs(entries or {}) do ids[#ids + 1] = tostring((entry :: any).id) end
    table.sort(ids)
    return ids, nil
end

-- awaited_types() -> the sorted job types other jobs wait on: the worker
-- entries declaring meta.job_class awaited.
function M.awaited_types(): ({ string }?, error?)
    return types_of(job_types.JOB_CLASS.AWAITED)
end

-- dedicated_types() -> the sorted job types that run in slots of their own,
-- apart from ordinary work: the entries declaring meta.job_class dedicated.
function M.dedicated_types(): ({ string }?, error?)
    return types_of(job_types.JOB_CLASS.DEDICATED)
end

return M
