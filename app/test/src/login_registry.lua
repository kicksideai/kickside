local M = {values = {}}
M.failure = errors.new({kind = errors.UNAVAILABLE, message = "login theme config unavailable"})
function M.get(id): (any?, any?)
    if id == "kickside.first-run.setup:page.endpoint" then
        if M.first_run_page then return {data = {path = M.first_run_page}}, nil end
        return nil, errors.new({kind = errors.NOT_FOUND, message = "entry not found"})
    end
    if M.failure then return nil, M.failure end
    return {data = {default = M.values[id]}}, nil
end
return M
