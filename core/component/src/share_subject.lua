local contract = require("contract")
local access_policy = require("access_policy")

local M = {}

local function directory_failure(message: string, cause: error?): error
    if cause then return errors.wrap(cause, message) end
    return errors.new({ message = message, kind = errors.UNAVAILABLE })
end

function M.find(subject_id: string, subject_type: string): (string?, error?)
    if subject_type ~= "user" or not subject_id:find("@", 1, true) then return subject_id, nil end
    local def, get_err = contract.get("kickside.contract:directory")
    if get_err or not def then return nil, directory_failure("principal directory is unavailable", get_err) end
    local directory, open_err = def:open()
    if open_err or not directory then return nil, directory_failure("principal directory does not open", open_err) end
    local result, resolve_err = directory:resolve({ refs = { { type = "user", id = subject_id } } })
    if resolve_err then return nil, directory_failure("principal directory resolution fails", resolve_err) end
    local principal = type(result) == "table" and type(result.principals) == "table" and result.principals[1] or nil
    if type(principal) ~= "table" or principal.type ~= "user" or type(principal.id) ~= "string" or principal.id == "" then
        return nil, directory_failure("principal directory returns no user identity", nil)
    end
    local exists, exists_err = directory:exists({ type = "user", id = principal.id })
    if exists_err then return nil, directory_failure("principal directory existence check fails", exists_err) end
    if type(exists) ~= "table" or type(exists.exists) ~= "boolean" then
        return nil, directory_failure("principal directory returns no existence result", nil)
    end
    if not exists.exists then return nil, nil end
    return principal.id, nil
end

function M.resolve(subject_id: string, subject_type: string): (string?, error?)
    local id, err = M.find(subject_id, subject_type)
    if err then return nil, err end
    if not id then return nil, errors.new({ message = "share subject does not exist", kind = errors.INVALID }) end
    return id, nil
end

-- Resolve an email alias for a revoke operation without failing on deleted
-- users (exists == false): when directory:resolve maps the email to a canonical
-- user ID (principal.id ~= subject_id), return that canonical ID directly
-- without requiring exists == true. When the directory echoes the raw email
-- unchanged (unknown email), fall through to exists so unknown emails still
-- return INVALID ("share subject does not exist").
function M.resolve_for_revoke(subject_id: string, subject_type: string): (string?, error?)
    if subject_type ~= "user" or not subject_id:find("@", 1, true) then return subject_id, nil end
    local def, get_err = contract.get("kickside.contract:directory")
    if get_err or not def then return nil, directory_failure("principal directory is unavailable", get_err) end
    local directory, open_err = def:open()
    if open_err or not directory then return nil, directory_failure("principal directory does not open", open_err) end
    local result, resolve_err = directory:resolve({ refs = { { type = "user", id = subject_id } } })
    if resolve_err then return nil, directory_failure("principal directory resolution fails", resolve_err) end
    local principal = type(result) == "table" and type(result.principals) == "table" and result.principals[1] or nil
    if type(principal) ~= "table" or principal.type ~= "user" or type(principal.id) ~= "string" or principal.id == "" then
        return nil, directory_failure("principal directory returns no user identity", nil)
    end
    if principal.id ~= subject_id then
        return principal.id, nil
    end
    local exists, exists_err = directory:exists({ type = "user", id = principal.id })
    if exists_err then return nil, directory_failure("principal directory existence check fails", exists_err) end
    if type(exists) ~= "table" or type(exists.exists) ~= "boolean" then
        return nil, directory_failure("principal directory returns no existence result", nil)
    end
    if not exists.exists then
        return nil, errors.new({ message = "share subject does not exist", kind = errors.INVALID })
    end
    return principal.id, nil
end

-- Verify that a user or group subject exists in the principal directory when
-- the directory contract is bound. Prevents grants/denies to phantom principals
-- without breaking standalone component deployments that ship no user directory.
function M.verify_exists(subject_id: string, subject_type: string): error?
    if subject_type ~= "user" and subject_type ~= "group" then return nil end
    local def, get_err = contract.get("kickside.contract:directory")
    if get_err then
        if errors.is(get_err, errors.NOT_FOUND) then return nil end
        return directory_failure("principal directory is unavailable", get_err)
    end
    if not def then return nil end
    local directory, open_err = def:open()
    if open_err then
        if errors.is(open_err, errors.NOT_FOUND) then return nil end
        return directory_failure("principal directory does not open", open_err)
    end
    if not directory then return nil end
    local exists, exists_err = directory:exists({ type = subject_type, id = subject_id })
    if exists_err then return directory_failure("principal directory existence check fails", exists_err) end
    if type(exists) ~= "table" or type(exists.exists) ~= "boolean" then
        return directory_failure("principal directory returns no existence result", nil)
    end
    if not exists.exists then
        return errors.new({
            message = "share subject does not exist",
            kind = errors.INVALID,
            retryable = false,
            details = { code = "component_share_subject_not_found", field = "subject.subject_id" },
        })
    end
    return nil
end

function M.validate_shape(subject: any): (string?, string?, error?)
    if type(subject) ~= "table" then
        return nil, nil, errors.new({message = "subject must be a table with subject_id", kind = errors.INVALID, retryable = false,
            details = {code = "component_share_subject_invalid", field = "subject"}})
    end
    local subject_id = subject.subject_id
    if type(subject_id) ~= "string" or subject_id == "" then
        return nil, nil, errors.new({message = "subject must contain a non-empty subject_id", kind = errors.INVALID, retryable = false,
            details = {code = "component_share_subject_invalid", field = "subject.subject_id"}})
    end
    local subject_type, type_err = access_policy.normalize_subject_type(subject.subject_type)
    if type_err then
        return nil, nil, type_err
    end
    return subject_id, subject_type, nil
end

-- Resolve an email user alias (which already checks existence once) or verify
-- non-email user/group existence once when verify_existence is true.
function M.resolve_subject(subject_id: string, subject_type: string, verify_existence: boolean?): (string?, error?)
    if subject_type == "user" and subject_id:find("@", 1, true) then
        return M.resolve(subject_id, subject_type)
    end
    if verify_existence == true then
        local exists_err = M.verify_exists(subject_id, subject_type)
        if exists_err then return nil, exists_err end
    end
    return subject_id, nil
end

function M.normalize(subject)
    local subject_id, subject_type, shape_err = M.validate_shape(subject)
    if shape_err or not subject_id or not subject_type then return nil, nil, shape_err end
    local canonical_id, resolve_err = M.resolve(subject_id, subject_type)
    if resolve_err or not canonical_id then return nil, nil, resolve_err end
    return canonical_id, subject_type, nil
end

return M
