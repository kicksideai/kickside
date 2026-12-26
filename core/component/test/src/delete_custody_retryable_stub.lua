-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M: { [string]: any } = {
    ACCESS = { READ = 1 },
    blocked_calls = 0,
    err_spec = nil,
}

function M.reset(spec: { kind: string, message: string, retryable: boolean? }?): ()
    M.blocked_calls = 0
    M.err_spec = spec
end

function M.validate(): error?
    local spec = M.err_spec
    if not spec then return nil end
    return (errors.new({ kind = spec.kind, message = spec.message, retryable = spec.retryable }) :: error)
end

function M.db_id(): string
    return "app:db"
end

function M.check_user_access(): (boolean, error?)
    return true, nil
end

function M.title_of(): (string, error?)
    return "Child Title", nil
end

function M.blocked_by_child(root_id: string, child: any, code: string, cause: any): error
    M.blocked_calls = M.blocked_calls + 1
    return (errors.new({
        kind = errors.CONFLICT,
        retryable = false,
        message = "blocked:" .. tostring(root_id) .. ":" .. tostring(code),
        details = { code = code, child = child, cause = cause },
    }) :: error)
end

return M
