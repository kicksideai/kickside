-- Test-only projection worker that raises the error its worker_config names.
local M = {}

function M.run(input: any): ()
    local projection = type(input) == "table" and input.projection or nil
    local body = type(projection) == "table" and projection.body or nil
    local config = type(body) == "table" and body.worker_config or nil
    if type(config) ~= "table" then
        error(errors.new({ message = "raising worker requires worker_config", kind = errors.INVALID }))
    end
    error(errors.new({
        message = tostring(config.message),
        kind = tostring(config.kind),
        retryable = config.retryable,
    }))
end

return M
