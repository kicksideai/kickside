local M = {values = {}}
M.failure = errors.new({kind = errors.UNAVAILABLE, message = "login theme config unavailable"})
function M.get(id): (any?, any?)
    if id == "kickside.first-run.api:page.endpoint" then
        if M.first_run_page then return {data = {path = M.first_run_page}}, nil end
        return nil, errors.new({kind = errors.NOT_FOUND, message = "entry not found"})
    end
    if id == "kickside.first-run.api:state.endpoint" then
        return {meta = {router = "app:api"}, data = {path = "/first-run/state"}}, nil
    end
    if id == "app:api" then return {data = {prefix = "/api/v1"}}, nil end
    if M.failure then return nil, M.failure end
    return {data = {default = M.values[id]}}, nil
end
return M
