local M = {}

function M.configure(input)
    M.input = input
    local details = {code = "cleanup_dependency", nested = {stage = input.stage}}
    if input.page then details.cleanup_pending, details.needs_continue = true, true end
    M.source = errors.new({message = "cleanup dependency failure", kind = input.kind,
        retryable = input.retryable, details = details})
    M.calls = {scan = 0, delete = 0, discovery = 0, dispatch = 0}
end

function M.list_system(request)
    M.calls.scan = M.calls.scan + 1
    if M.input.stage == "budget_after_recursion" then
        if request.meta.owner == "owner" then
            local rows = {{component_id = "branch"}, {component_id = "sibling"}}
            return request.limit == 1 and {rows[1]} or rows, nil
        end
        if request.meta.owner == "branch" and M.calls.delete < 50 then
            local rows = {}
            for i = 1, 50 do rows[i] = {component_id = "leaf-" .. i} end
            return rows, nil
        end
        return {}, nil
    end
    if request.meta.owner ~= "owner" then return {}, nil end
    if M.input.stage == "scan" then return nil, M.source end
    if M.input.stage == "continuation" then
        if M.calls.delete == 50 then return nil, M.source end
        local rows = {}
        for i = 1, 50 do rows[i] = {component_id = "child-" .. i} end
        return rows, nil
    end
    if M.input.stage == "delete" then return {{component_id = "child"}}, nil end
    return {}, nil
end

function M.system_delete(id, mode, owner)
    if M.input.stage == "budget_after_recursion" then
        M.calls.delete = M.calls.delete + 1
        return false, nil, "enrolled"
    end
    if owner ~= "owner" then return nil, errors.new({kind = errors.INVALID, message = "missing expected owner"}) end
    M.calls.delete = M.calls.delete + 1
    if M.input.stage == "delete" then return nil, M.source end
    return true, nil
end

function M.find(query)
    M.calls.discovery = M.calls.discovery + 1
    if M.input.stage == "discovery" then return nil, M.source end
    return {{id = "fixture:cleanup"}}, nil
end

function M.call(target, payload)
    M.calls.dispatch = M.calls.dispatch + 1
    if M.input.stage == "dispatch" then return nil, M.source end
    if M.input.stage == "native" then return {success = false, error = M.source}, nil end
    if M.input.stage == "envelope" then
        return {success = false, error = M.source:message(), kind = M.source:kind(),
            retryable = M.source:retryable(), details = M.source:details()}, nil
    end
    return {success = true}, nil
end

return M
