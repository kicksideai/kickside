-- The component store owns direct grants. Deleting a user or a role also
-- removes its grants on components that remain owned by someone else, one
-- indexed page per transaction. The lifecycle cursor holds its position until
-- every page of a user is removed; a role is cleared within one call.
local sql = require("sql")
local component_types = require("component_types")
local error_envelope = require("error_envelope")

local BATCH = 50

local function failure(err: error): any
    return {success = false, error = err}
end

local function response_error(field: string): error
    return errors.new({kind = errors.INTERNAL, retryable = false,
        message = "component grant cleanup response is invalid", details = {code = "component_grant_cleanup_response", field = field}})
end

-- remove_page deletes up to BATCH grants of one subject and tells whether more remain.
local function remove_page(subject_type: string, subject_id: string): ({ deleted: integer, more: boolean }?, error?)
    local db, db_err = sql.get(component_types.db_id())
    if db_err then return nil, errors.wrap(db_err, "component database unavailable") end
    if type(db) ~= "table" and type(db) ~= "userdata" then return nil, response_error("database") end
    local tx, begin_err = db:begin()
    if not begin_err and type(tx) ~= "table" and type(tx) ~= "userdata" then begin_err = response_error("transaction") end
    if begin_err then
        return nil, error_envelope.cleanup(function(): (any, error?) return db:release() end,
            errors.wrap(begin_err, "component grant cleanup transaction failed"), "release component grant cleanup database")
    end

    local function abort(primary: error): (nil, error?)
        local err = error_envelope.cleanup(function(): (any, error?) return tx:rollback() end,
            primary, "rollback component grant cleanup")
        return nil, error_envelope.cleanup(function(): (any, error?) return db:release() end,
            err, "release component grant cleanup database")
    end

    local rows, read_err = tx:query([[SELECT access_id FROM kickside_component_access
        WHERE subject_type = $1 AND subject_id = $2 LIMIT 51]], { subject_type, subject_id })
    if read_err then return abort(errors.wrap(read_err, "component grant cleanup scan failed")) end
    if type(rows) ~= "table" then return abort(response_error("rows")) end

    local count = math.min(#rows, BATCH)
    for index = 1, count do
        local _, delete_err = tx:execute([[DELETE FROM kickside_component_access
            WHERE access_id = $1 AND subject_type = $2 AND subject_id = $3]],
            { rows[index].access_id, subject_type, subject_id })
        if delete_err then return abort(errors.wrap(delete_err, "component grant cleanup delete failed")) end
    end

    local committed, commit_err = tx:commit()
    if not commit_err and committed ~= true then commit_err = response_error("commit") end
    commit_err = error_envelope.cleanup(function(): (any, error?) return db:release() end,
        commit_err, "release component grant cleanup database")
    if commit_err then return nil, errors.wrap(commit_err, "component grant cleanup commit failed") end
    return { deleted = count, more = #rows > BATCH }, nil
end

local function run(request: any): any
    local principal_id = type(request) == "table" and request.principal_id or nil
    if type(principal_id) ~= "string" or principal_id == "" then
        return failure(errors.new({ message = "principal_id is required", kind = errors.INVALID }))
    end
    local page, page_err = remove_page(component_types.SUBJECT_TYPES.USER, principal_id)
    if not page then return failure(page_err :: error) end
    if page.more then
        return failure(errors.new({kind = errors.CONFLICT, retryable = true,
            message = "component grant cleanup has another bounded page", details = {code = "component_grant_cleanup_pending", cleanup_pending = true, needs_continue = true}}))
    end
    return { success = true, deleted = page.deleted }
end

local function run_group(request: any): (any?, error?)
    local group_id = type(request) == "table" and request.group_id or nil
    if type(group_id) ~= "string" or group_id == "" then
        return nil, errors.new({ message = "group_id is required", kind = errors.INVALID })
    end
    local deleted = 0
    while true do
        local page, page_err = remove_page(component_types.SUBJECT_TYPES.GROUP, group_id)
        if not page then return nil, page_err end
        deleted = deleted + page.deleted
        if not page.more then return { deleted = deleted }, nil end
    end
end

return { run = run, run_group = run_group }
