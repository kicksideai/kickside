local http = require("http")
local security = require("security")
local user_repo = require("user_repo")
local user_groups_repo = require("user_groups_repo")
local logger = require("logger")
local sql = require("sql")
local user_repo_support = require("user_repo_support")
local env = require("env")
local consts = require("user_consts")

local log = logger:named("list_users")

local M = {}

-- Swappable repository seams so the process logic is testable without HTTP.
M._user_repo = user_repo
M._user_groups_repo = user_groups_repo

-- process lists users and attaches each user's security groups. A groups lookup
-- error is propagated as a 500, never swallowed to {}, so the caller cannot treat
-- "error" as "no groups" and save a wiped membership. Returns (status, body) the
-- HTTP shell writes verbatim.
function M.process(limit: number, offset: number, options: any?): (number, any)
    local db, db_err = user_repo_support.get_db()
    if db_err then return http.STATUS.INTERNAL_ERROR, { success = false, error = db_err } end
    -- Account rows and membership existence checks share the same snapshot during deletion.
    local tx, begin_err = db:begin({ isolation = sql.isolation.REPEATABLE_READ })
    if begin_err then
        db:release()
        return http.STATUS.INTERNAL_ERROR, { success = false, error = begin_err }
    end
    local users, err = M._user_repo.list({ limit = limit, offset = offset,
        bot_accounts = options and options.bot_accounts, group_id = options and options.group_id }, tx)
    local memberships
    if not err then
        local user_ids = {}
        for _, user in ipairs(users) do user_ids[#user_ids + 1] = user.user_id end
        memberships, err = M._user_groups_repo.get_user_groups_batch(user_ids, tx)
        if err then log:error("failed to load user groups", { user_count = #user_ids, error = err }) end
    end
    local _, finish_err
    if err then _, finish_err = tx:rollback() else _, finish_err = tx:commit() end
    db:release()
    if err or finish_err then
        local message = err or finish_err
        if err and finish_err then message = tostring(err) .. "; rollback failed: " .. tostring(finish_err) end
        return http.STATUS.INTERNAL_ERROR, { success = false, error = message }
    end
    local baseline_group_id = options and options.baseline_group_id
    for _, user in ipairs(users) do
        user.security_groups = memberships[user.user_id] or {}
        -- A legacy row for the signed-in baseline is redundant for a human.
        -- The editor replaces assigned roles, so omit the implicit scope.
        if baseline_group_id and not user.bot_account then
            for index, group_id in ipairs(user.security_groups) do
                if group_id == baseline_group_id then
                    table.remove(user.security_groups, index)
                    break
                end
            end
        end
    end

    return http.STATUS.OK, { success = true, users = users, limit = limit, offset = offset, count = #users }
end

function M.handler()
    local res = http.response()
    res:set_content_type(http.CONTENT.JSON)
    if not security.actor() or not security.can("access", "kickside.users.api:list_users.endpoint") then
        res:set_status(http.STATUS.FORBIDDEN)
        res:write_json({ success = false, error = "access denied" })
        return
    end

    local req = http.request()
    local limit = tonumber(req and req:query("limit")) or 100
    if limit < 1 then limit = 1 elseif limit > 100 then limit = 100 end
    local offset = tonumber(req and req:query("offset")) or 0
    if offset < 0 then offset = 0 end

    local group_id = req and req:query("group_id")
    local baseline_group_id = env.get(consts.ENV_IDS.BASELINE_GROUP_ID)
    local status, body = M.process(limit, offset, {
        group_id = group_id ~= "" and group_id or nil,
        baseline_group_id = baseline_group_id ~= "" and baseline_group_id or nil,
    })
    res:set_status(status)
    res:write_json(body)
end

return M
