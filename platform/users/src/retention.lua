-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Users owns cleanup of expired handoff nonces, expired auth tokens, and
-- expired orphaned session index rows. Legitimate durable records (app_users,
-- app_user_groups, app_user_bot_audit, active non-expired sessions/tokens,
-- and non-expiring expires_at IS NULL sessions) are strictly preserved.
local sql = require("sql")
local time = require("time")
local support = require("user_repo_support")

local M = {}
local BATCH = 500

local function affected_count(result: any, label: string): (integer?, error?)
    if type(result) ~= "table" and type(result) ~= "userdata" then
        return nil, (errors.new({ message = label .. " returned invalid exec metadata",
            kind = errors.INTERNAL, retryable = true }) :: error)
    end
    local n = tonumber((result :: any).rows_affected)
    if n == nil or n ~= n or n < 0 or math.floor(n) ~= n then
        return nil, (errors.new({ message = label .. " returned invalid rows_affected: " .. tostring((result :: any).rows_affected),
            kind = errors.INTERNAL, retryable = true }) :: error)
    end
    return math.floor(n) :: integer, nil
end

local function parse_rfc3339_ms(raw: any, label: string): (integer?, error?)
    if type(raw) ~= "string" or raw == "" then
        return nil, (errors.new({ message = label .. " returned invalid timestamp",
            kind = errors.INTERNAL, retryable = false }) :: error)
    end
    local parsed, err = time.parse(time.RFC3339, raw)
    if err or not parsed then
        return nil, (errors.new({ message = label .. " timestamp parse failed: " .. tostring(err),
            kind = errors.INTERNAL, retryable = false }) :: error)
    end
    return math.floor(parsed:unix_nano() / 1000000) :: integer, nil
end

local function min_deadline(left: integer?, right: integer?): integer?
    if left == nil then return right end
    if right == nil then return left end
    return math.min(left, right)
end

local function prune_handoff_nonces(db: any, now_unix: integer, limit: integer): (integer?, boolean, integer?, error?)
    local result, err = db:execute([[DELETE FROM app_user_handoff_nonces WHERE nonce IN (
        SELECT nonce FROM app_user_handoff_nonces WHERE expires_at <= $1 ORDER BY expires_at, nonce LIMIT $2
    ) AND expires_at <= $1]], { now_unix, limit })
    if err then
        return nil, false, nil, errors.wrap(err, "failed to prune expired handoff nonces")
    end
    local deleted, count_err = affected_count(result, "handoff nonce prune")
    if count_err then return nil, false, nil, count_err end
    local next_rows, next_err = db:query([[SELECT expires_at FROM app_user_handoff_nonces
        WHERE expires_at > $1 ORDER BY expires_at, nonce LIMIT 1]], { now_unix })
    if next_err or type(next_rows) ~= "table" then
        return nil, false, nil, errors.wrap(next_err or "no rows", "failed to read next handoff nonce deadline")
    end
    local deadline_ms: integer? = nil
    if next_rows[1] then
        local exp = tonumber(next_rows[1].expires_at)
        if exp == nil or exp ~= exp then
            return nil, false, nil, (errors.new({ message = "handoff nonce deadline is invalid",
                kind = errors.INTERNAL, retryable = false }) :: error)
        end
        deadline_ms = math.floor(exp * 1000) :: integer
    end
    return deleted :: integer, (deleted :: integer) >= limit, deadline_ms, nil
end

-- Prune expired auth tokens first (cascading to kickside_user_sessions via FK on
-- PostgreSQL and trigger on SQLite) so a live bearer token is never detached from
-- its session-index row, then clean any orphaned expired session rows.
-- Outer DELETEs repeat the expiry predicate so PostgreSQL READ COMMITTED concurrent
-- expiry extensions cannot be deleted after waiting on a row lock.
local function prune_expired_sessions(
    db: any,
    dbtype: string,
    now_unix: integer,
    safe_rfc3339: string,
    limit: integer
): (integer?, boolean, integer?, error?)
    local tok_deleted: integer = 0
    local tok_deadline_ms: integer? = nil
    if dbtype == sql.type.POSTGRES then
        local tok_res, tok_err = db:execute([[DELETE FROM kickside_user_auth_tokens WHERE token_key IN (
            SELECT token_key FROM kickside_user_auth_tokens
            WHERE expires_at IS NOT NULL AND expires_at <= (NOW() AT TIME ZONE 'UTC')
            ORDER BY expires_at, token_key LIMIT $1
        ) AND expires_at IS NOT NULL AND expires_at <= (NOW() AT TIME ZONE 'UTC')]], { limit })
        if tok_err then
            return nil, false, nil, errors.wrap(tok_err, "failed to prune expired user auth tokens")
        end
        local cnt, cnt_err = affected_count(tok_res, "user auth token prune")
        if cnt_err then return nil, false, nil, cnt_err end
        tok_deleted = cnt :: integer

        local tok_next, tok_next_err = db:query([[SELECT EXTRACT(EPOCH FROM expires_at)::bigint AS exp_unix
            FROM kickside_user_auth_tokens
            WHERE expires_at IS NOT NULL AND expires_at > (NOW() AT TIME ZONE 'UTC')
            ORDER BY expires_at, token_key LIMIT 1]])
        if tok_next_err or type(tok_next) ~= "table" then
            return nil, false, nil, errors.wrap(tok_next_err or "no rows", "failed to read next user auth token deadline")
        end
        if tok_next[1] then
            local exp_u = tonumber(tok_next[1].exp_unix)
            if exp_u == nil or exp_u ~= exp_u then
                return nil, false, nil, (errors.new({ message = "user auth token deadline is invalid",
                    kind = errors.INTERNAL, retryable = false }) :: error)
            end
            tok_deadline_ms = math.floor((exp_u + 1) * 1000) :: integer
        end
    else
        local tok_res, tok_err = db:execute([[DELETE FROM kickside_user_auth_tokens WHERE token_key IN (
            SELECT token_key FROM kickside_user_auth_tokens
            WHERE expires_at IS NOT NULL AND expires_at <= $1
            ORDER BY expires_at, token_key LIMIT $2
        ) AND expires_at IS NOT NULL AND expires_at <= $1]], { now_unix, limit })
        if tok_err then
            return nil, false, nil, errors.wrap(tok_err, "failed to prune expired user auth tokens")
        end
        local cnt, cnt_err = affected_count(tok_res, "user auth token prune")
        if cnt_err then return nil, false, nil, cnt_err end
        tok_deleted = cnt :: integer

        local tok_next, tok_next_err = db:query([[SELECT expires_at FROM kickside_user_auth_tokens
            WHERE expires_at IS NOT NULL AND expires_at > $1
            ORDER BY expires_at, token_key LIMIT 1]], { now_unix })
        if tok_next_err or type(tok_next) ~= "table" then
            return nil, false, nil, errors.wrap(tok_next_err or "no rows", "failed to read next user auth token deadline")
        end
        if tok_next[1] then
            local exp_u = tonumber(tok_next[1].expires_at)
            if exp_u == nil or exp_u ~= exp_u then
                return nil, false, nil, (errors.new({ message = "user auth token deadline is invalid",
                    kind = errors.INTERNAL, retryable = false }) :: error)
            end
            tok_deadline_ms = math.floor(exp_u * 1000) :: integer
        end
    end

    -- Delete only orphaned expired session rows (no surviving parent token row) so
    -- we never detach an active token from revocation tracking. Use safe_rfc3339
    -- (1s buffer) and reject empty string '' to prevent fractional-second/empty-string early deletion.
    local sess_res, sess_err = db:execute([[DELETE FROM kickside_user_sessions WHERE token_key IN (
        SELECT s.token_key FROM kickside_user_sessions s
        WHERE s.expires_at IS NOT NULL AND s.expires_at <> '' AND s.expires_at <= $1
          AND NOT EXISTS (SELECT 1 FROM kickside_user_auth_tokens t WHERE t.token_key = s.token_key)
        ORDER BY s.expires_at, s.token_key LIMIT $2
    ) AND expires_at IS NOT NULL AND expires_at <> '' AND expires_at <= $1
      AND NOT EXISTS (SELECT 1 FROM kickside_user_auth_tokens t WHERE t.token_key = kickside_user_sessions.token_key)]],
        { safe_rfc3339, limit })
    if sess_err then
        return nil, false, nil, errors.wrap(sess_err, "failed to prune expired orphaned user sessions")
    end
    local sess_deleted, sess_cnt_err = affected_count(sess_res, "orphaned user session prune")
    if sess_cnt_err then return nil, false, nil, sess_cnt_err end

    -- Align orphan-session deadline with deletion eligibility (safe_rfc3339 = now - 1s,
    -- so a row with expires_at = T becomes eligible at T + 1s).
    local next_rows, next_err = db:query([[SELECT s.expires_at FROM kickside_user_sessions s
        WHERE s.expires_at IS NOT NULL AND s.expires_at <> '' AND s.expires_at > $1
          AND NOT EXISTS (SELECT 1 FROM kickside_user_auth_tokens t WHERE t.token_key = s.token_key)
        ORDER BY s.expires_at, s.token_key LIMIT 1]], { safe_rfc3339 })
    if next_err or type(next_rows) ~= "table" then
        return nil, false, nil, errors.wrap(next_err or "no rows", "failed to read next user session deadline")
    end
    local sess_deadline_ms: integer? = nil
    if next_rows[1] then
        local parsed_ms, parse_err = parse_rfc3339_ms(next_rows[1].expires_at, "user session deadline")
        if parse_err then return nil, false, nil, parse_err end
        sess_deadline_ms = (parsed_ms :: integer) + 1000
    end
    local total = tok_deleted + (sess_deleted :: integer)
    return total :: integer, (tok_deleted >= limit or (sess_deleted :: integer) >= limit),
        min_deadline(tok_deadline_ms, sess_deadline_ms), nil
end

function M.run(input: table?): any
    local change = type(input) == "table" and input.change or nil
    if type(change) == "table" and change.kind == "lease_released" then
        return { success = true, deleted = 0 }
    end
    local db, db_err = support.get_db()
    if db_err or not db then
        return { success = false, error = db_err or errors.new({
            message = "Users retention database unavailable", kind = errors.UNAVAILABLE, retryable = true }) }
    end
    local dbtype, type_err = db:type()
    if type_err or not dbtype then
        db:release()
        return { success = false, error = type_err or errors.new({
            message = "Users retention database dialect unavailable", kind = errors.INTERNAL, retryable = true }) }
    end
    local now = time.now():utc()
    local now_unix = math.floor(now:unix()) :: integer
    -- Subtract 1s so fractional-second RFC3339 strings are never lexicographically pruned up to 999ms early.
    local safe_rfc3339 = now:add(-1 * time.SECOND):format(time.RFC3339) :: string
    local nonces, nonces_more, nonce_deadline, nonce_err = prune_handoff_nonces(db, now_unix, BATCH)
    if nonce_err then
        db:release()
        return { success = false, error = nonce_err }
    end
    local sessions, sessions_more, session_deadline, session_err =
        prune_expired_sessions(db, tostring(dbtype), now_unix, safe_rfc3339, BATCH)
    db:release()
    if session_err then
        return { success = false, error = session_err }
    end
    return {
        success = true,
        deleted = (nonces :: integer) + (sessions :: integer),
        nonces_deleted = nonces,
        sessions_deleted = sessions,
        needs_continue = nonces_more or sessions_more,
        deadline_ms = min_deadline(nonce_deadline, session_deadline),
    }
end

return M
