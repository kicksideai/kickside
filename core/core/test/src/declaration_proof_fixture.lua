local M = {}
function M.reset(stage: string, source: error?)
    M.stage, M.source = stage, source
    M.reads, M.registers = 0, 0
end
function M.projections(...): any
    return {{kind = "owned.fixture", worker_ref = "func://core.owned.fixture:fold",
        input_mode = "prefetch_events", on = "thread"}}
end
function M.database(): any
    return {query = function()
        M.reads = M.reads + 1
        return {}, nil
    end}
end
function M.register(...): (any, error?)
    M.registers = M.registers + 1
    if M.stage == "register" then return nil, M.source end
    if M.stage == "missing_registration" then return nil, nil end
    if M.stage == "scalar_registration" then return true, nil end
    if M.stage == "missing_id" then return {}, nil end
    if M.stage == "empty_id" then return {cursor_id = ""}, nil end
    if M.stage == "invalid_id" then return {cursor_id = true}, nil end
    return {projection_id = "projection", cursor_id = "cursor", job_id = "job"}, nil
end
return M
