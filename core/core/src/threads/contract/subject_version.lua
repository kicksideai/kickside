-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local common = require("contract_common")
local error_envelope = require("error_envelope")
local event_access = require("event_access")
local masks = require("core_types")
local subjects = require("subjects")

local M = {}

local function read_version(db: sql.DB, thread_id: string, subject: string): (integer?, error?)
    local request = {class_action = "threads.subject_version.read", mask = masks.ACCESS.WRITE}
    local page = sql.builder.select("version"):from("kickside_thread_subject")
        :where("thread_id = ? AND subject = ?", thread_id, subject)
    local query, build_err = event_access.authorized_query(db, thread_id, page, sql.builder.select(), request, 1)
    if build_err then return nil, build_err end
    local rows, err = event_access.execute(db, thread_id, query, request)
    if err then return nil, errors.wrap(err, "subject version read failed") end
    if type(rows) ~= "table" then
        return nil, errors.new({message = "subject version returned no rows result", kind = errors.INTERNAL})
    end
    local row = rows[1]
    local access_err = event_access.verify(request, row)
    if access_err then return nil, access_err end
    if row.version == nil then return 0, nil end
    return subjects.read_version(row)
end

function M.get_subject_version(args: any): (integer?, error?)
    args = type(args) == "table" and args or {}
    if not common.is_str(args.thread_id) or common.trim(args.thread_id) == "" then
        return nil, errors.new({message = "thread_id is required", kind = errors.INVALID})
    end
    if args.subject == nil then return nil, errors.new({message = "subject is required", kind = errors.INVALID}) end
    local invalid = subjects.validate_subject(args.subject)
    if invalid then return nil, invalid end

    local db, db_err = common.open_db()
    if db_err then return nil, db_err end
    local handle = db :: sql.DB
    local version, read_err = read_version(handle, args.thread_id, args.subject)
    read_err = error_envelope.cleanup(function() return handle:release() end, read_err, "Release subject version database")
    if read_err then return nil, read_err end
    return version, nil
end

return M
