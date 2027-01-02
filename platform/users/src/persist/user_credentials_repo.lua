local eligibility = require("credential_eligibility")
-- Password verification and self-service credential rotation.
local sql = require("sql")
local time = require("time")
local consts = require("user_consts")
local session_index = require("session_index")
local user_repo = require("user_repo")
local support = require("user_repo_support")
local get_db = support.get_db
local check_password = support.check_password
local hash_password = support.hash_password
local M = {}

function M.verify_password(identifier, password)
    if type(password) ~= "string" or password == ""
        or #password > consts.LIMITS.MAX_PASSWORD_LENGTH then
        return false, consts.ERROR.INVALID_PASSWORD
    end
    local user, err = user_repo.get(identifier)
    if err then
        return false, err
    end

    local eligible, eligibility_err = eligibility.check(user.user_id)
    if not eligible then
        local _, timing_err = check_password(consts.NO_PASSWORD, password)
        if timing_err then return false, timing_err end
        return false, eligibility_err
    end
    local is_valid, cerr, needs_upgrade = check_password(tostring(user.password_hash), password)
    if cerr then
        return false, cerr
    end
    if not is_valid then
        return false, consts.ERROR.INVALID_PASSWORD
    end

    if needs_upgrade then
        local replacement, hash_err = hash_password(password)
        if hash_err then return false, hash_err end
        local db, db_err = get_db()
        if db_err then return false, db_err end
        local changed, change_err = sql.builder.update("app_users")
            :where("user_id = ? AND password_hash = ? AND auth_generation = ? AND NOT " .. support.BOT_ACCOUNT_PREDICATE,
                user.user_id, user.password_hash, tonumber(user.auth_generation) or 0)
            :set("password_hash", replacement)
            :set("updated_at", time.now():utc():format_rfc3339())
            :run_with(db):exec()
        db:release()
        if change_err then return false, change_err end
        if not changed or changed.rows_affected ~= 1 then return false, consts.ERROR.INVALID_PASSWORD end
        user.password_hash = replacement
    end
    return true, user
end

local function validate_update(update_data)
    if type(update_data) ~= "table" or type(update_data.password) ~= "string" then
        return false, consts.new_error(consts.ERROR_CODE.MISSING_REQUIRED_FIELD,
            { message = consts.ERROR.MISSING_REQUIRED_FIELD .. "password", details = { field = "password" } })
    end
    local pass_valid, pass_err = consts.validate_password(update_data.password)
    if not pass_valid then
        return false, consts.new_error(consts.ERROR_CODE.INVALID_FIELD_VALUE,
            { message = pass_err, details = { field = "password" } })
    end
    if update_data.full_name ~= nil then
        local name_valid, name_err = consts.validate_full_name(update_data.full_name)
        if not name_valid then
            return false, consts.new_error(consts.ERROR_CODE.INVALID_FIELD_VALUE,
                { message = name_err, details = { field = "full_name" } })
        end
    end
    return true, nil
end

-- Writes the new password, clears the generated-password mark and revokes the
-- user's sessions in one transaction. The update matches the observed hash and
-- generation, so a concurrent credential change makes it affect no row.
local function write_password(user_id, observed, update_data, generated_only)
    local replacement, hash_err = hash_password(update_data.password)
    if hash_err or not replacement then return nil, hash_err end

    local db, db_err = get_db()
    if db_err or not db then return nil, db_err end
    local tx, tx_err = db:begin()
    if tx_err or not tx then
        db:release()
        return nil, consts.ERROR.DB_OPERATION_FAILED .. ": " .. tostring(tx_err)
    end

    local condition = "user_id = ? AND password_hash = ? AND auth_generation = ? AND NOT "
        .. support.BOT_ACCOUNT_PREDICATE
    if generated_only then condition = condition .. " AND password_generated <> 0" end
    local query = sql.builder.update("app_users")
        :where(condition, user_id, tostring(observed.password_hash), tonumber(observed.auth_generation) or 0)
        :set("password_hash", replacement)
        :set("password_generated", 0)
        :set("updated_at", time.now():utc():format_rfc3339())
    if update_data.full_name ~= nil then
        query = query:set("full_name", update_data.full_name)
    end
    local changed, change_err = query:run_with(tx):exec()
    if change_err then
        tx:rollback(); db:release()
        return nil, consts.ERROR.DB_OPERATION_FAILED .. ": " .. tostring(change_err)
    end
    if not changed or changed.rows_affected == 0 then
        tx:rollback(); db:release()
        return nil, consts.ERROR.INVALID_PASSWORD
    end

    local invalidated, invalidate_err = session_index.invalidate_user_in(tx, user_id, {revoke_delegations = true})
    if invalidate_err then
        tx:rollback(); db:release()
        return nil, invalidate_err
    end
    local _, commit_err = tx:commit()
    if commit_err then
        tx:rollback(); db:release()
        return nil, consts.ERROR.DB_OPERATION_FAILED .. ": " .. tostring(commit_err)
    end
    db:release()
    return {
        user_id = user_id,
        updated = true,
        rows_affected = changed.rows_affected,
        sessions_revoked = invalidated.revoked,
    }, nil
end

function M.update_self_password(user_id, current_password, update_data)
    if not user_id or user_id == "" then
        return nil, consts.ERROR.MISSING_REQUIRED_FIELD .. "user_id"
    end
    if type(current_password) ~= "string" or current_password == ""
        or #current_password > consts.LIMITS.MAX_PASSWORD_LENGTH then
        return nil, consts.ERROR.INVALID_PASSWORD
    end
    local valid, invalid_err = validate_update(update_data)
    if not valid then return nil, invalid_err end

    local observed, get_err = user_repo.get(user_id)
    if get_err or not observed then return nil, get_err end
    local eligible, eligibility_err = eligibility.check(user_id)
    if not eligible then return nil, eligibility_err end
    local current_valid, verify_err = check_password(
        tostring(observed.password_hash), current_password)
    if verify_err then return nil, verify_err end
    if not current_valid then return nil, consts.ERROR.INVALID_PASSWORD end

    return write_password(user_id, observed, update_data, false)
end

-- True unless the platform generated this user's password and the user has not
-- changed it yet. Unknown accounts and read errors keep the check on.
function M.current_password_required(user_id)
    local db, db_err = get_db()
    if db_err or not db then return true, db_err end
    local rows, err = sql.builder.select("password_generated")
        :from("app_users")
        :where("user_id = ? AND NOT " .. support.BOT_ACCOUNT_PREDICATE, user_id)
        :limit(1)
        :run_with(db):query()
    db:release()
    if err then return true, err end
    if not rows or #rows == 0 then return true, nil end
    return (tonumber(rows[1].password_generated) or 0) == 0, nil
end

-- Marks the password as one the user must replace, so the next change needs no
-- current password. The hash does not change. A handoff from the deploying
-- platform asks for this; that platform can already sign in as the user.
function M.mark_password_reset(user_id)
    if not user_id or user_id == "" then
        return false, consts.ERROR.MISSING_REQUIRED_FIELD .. "user_id"
    end
    local db, db_err = get_db()
    if db_err or not db then return false, db_err end
    local changed, err = sql.builder.update("app_users")
        :set("password_generated", 1)
        :set("updated_at", time.now():utc():format_rfc3339())
        :where("user_id = ? AND NOT " .. support.BOT_ACCOUNT_PREDICATE, user_id)
        :run_with(db):exec()
    db:release()
    if err then return false, consts.ERROR.DB_OPERATION_FAILED .. ": " .. tostring(err) end
    return changed ~= nil and changed.rows_affected == 1, nil
end

-- Replaces a platform-generated password the user never saw. Only allowed while
-- the account still carries the mark; the same write clears it.
function M.replace_generated_password(user_id, update_data)
    if not user_id or user_id == "" then
        return nil, consts.ERROR.MISSING_REQUIRED_FIELD .. "user_id"
    end
    local valid, invalid_err = validate_update(update_data)
    if not valid then return nil, invalid_err end

    local observed, get_err = user_repo.get(user_id)
    if get_err or not observed then return nil, get_err end
    local eligible, eligibility_err = eligibility.check(user_id)
    if not eligible then return nil, eligibility_err end
    return write_password(user_id, observed, update_data, true)
end

-- Idempotent account removal for durable lifecycle consumers. The lifecycle
-- reaper can replay an event after a worker failure, so an already-removed row
-- is a successful no-op rather than USER_NOT_FOUND.

return M
