local M = {}
function M.remove_deleted_groups()
    return nil, errors.new({kind = errors.RATE_LIMITED, retryable = false,
        message = "membership cleanup unavailable", details = {code = "fencing_dependency", nested = {marker = "kept"}}})
end
return M
