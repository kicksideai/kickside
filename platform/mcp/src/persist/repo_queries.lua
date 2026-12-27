local sql = require("sql")
local consts = require("mcp_consts")
local error_envelope = require("error_envelope")

-- Credential lifecycle and read-only management queries.
return function(M: any, db_open: any, now_unix: any, decode_restrictions: any)
    -- The old credential remains visible for 30 days after revocation or
    -- expiration, then the retention tick reclaims it. Active rows are retained.
    function M.prune_retired(limit: integer, retired_seconds: integer?): (integer?, error?, any?)
        if type(limit) ~= "number" or limit ~= math.floor(limit) or limit < 1 or limit > 500 then
            return nil, (errors.new({ message = "credential prune limit must be in [1,500]",
                kind = errors.INVALID, retryable = false }) :: error)
        end
        local window = 30 * 86400
        if retired_seconds ~= nil then
            if type(retired_seconds) ~= "number" or retired_seconds ~= math.floor(retired_seconds) or retired_seconds < 1 or retired_seconds > 365 * 86400 then
                return nil, (errors.new({ message = "credential retention window must be in [1,31536000]",
                    kind = errors.INVALID, retryable = false }) :: error)
            end
            window = math.floor(retired_seconds)
        end
        local db, db_err = db_open()
        if not db then
            return nil, (errors.new({ message = tostring(db_err), kind = errors.UNAVAILABLE,
                retryable = true }) :: error)
        end
        local cutoff = now_unix() - window
        local total = 0
        local needs_continue = false
        local deadline: number? = nil
        for _, spec in ipairs({
            { predicate = "status='revoked' AND revoked_at IS NOT NULL AND revoked_at <= $1",
                ordering = "revoked_at", cap = math.floor(limit / 2) },
            { predicate = "expires_at > 0 AND expires_at <= $1",
                ordering = "expires_at", cap = limit - math.floor(limit / 2) },
        }) do
            if spec.cap > 0 then
                local table_name = consts.TABLES.CREDENTIALS
                local result, err = db:execute("WITH expired AS (SELECT credential_id FROM " .. table_name
                    .. " WHERE " .. spec.predicate .. " ORDER BY " .. spec.ordering
                    .. ",credential_id LIMIT $2) DELETE FROM " .. table_name
                    .. " WHERE credential_id IN (SELECT credential_id FROM expired) AND " .. spec.predicate, { cutoff, spec.cap })
                if err then
                    db:release()
                    return nil, (errors.new({ message = "credential prune failed: " .. tostring(err),
                        kind = errors.INTERNAL, retryable = true }) :: error)
                end
                local count = result and tonumber(result.rows_affected)
                if not count then
                    db:release()
                    return nil, (errors.new({ message = "credential prune returned no affected-row count",
                        kind = errors.INTERNAL, retryable = true }) :: error)
                end
                total = total + count
                needs_continue = needs_continue or count >= spec.cap
                local predicate = spec.ordering == "revoked_at"
                    and "status='revoked' AND revoked_at > $1" or "expires_at > $1"
                local rows, read_err = db:query("SELECT " .. spec.ordering .. " AS stamp FROM " .. table_name
                    .. " WHERE " .. predicate .. " ORDER BY " .. spec.ordering .. ",credential_id LIMIT 1", {cutoff})
                if read_err or type(rows) ~= "table" then
                    db:release()
                    return nil, (errors.new({message = "credential retention deadline read failed: " .. tostring(read_err),
                        kind = errors.INTERNAL, retryable = true}) :: error)
                end
                if rows[1] then
                    local stamp = tonumber(rows[1].stamp)
                    if stamp == nil then
                        db:release()
                        return nil, (errors.new({message = "credential retention deadline is invalid", kind = errors.INTERNAL}) :: error)
                    end
                    local next_ms = (stamp + window) * 1000
                    deadline = deadline == nil and next_ms or math.min(deadline, next_ms)
                end
            end
        end
        db:release()
        return total, nil, { needs_continue = needs_continue, deadline_ms = deadline }
    end

    function M.delete_for_actor(actor_id: any): (boolean, error?)
        if type(actor_id) ~= "string" or actor_id == "" then
            return false, (errors.new({ message = "actor_id is required", kind = errors.INVALID }) :: error)
        end
        local db, db_err = db_open()
        if not db then
            return false, errors.new({message = db_err or "MCP database unavailable", kind = errors.UNAVAILABLE, retryable = true})
        end
        local function close(err: error?): error?
            return error_envelope.cleanup(function(): (any, error?) return db:release() end, err, "release MCP cleanup database")
        end
        local tx, begin_err = db:begin({ isolation = sql.isolation.SERIALIZABLE })
        if begin_err or not tx then
            return false, close(begin_err or errors.new({message = "actor credential delete begin returned no transaction",
                kind = errors.UNAVAILABLE, retryable = true}))
        end
        local function abort(err: error?): error?
            return close(error_envelope.cleanup(function(): (any, error?) return tx:rollback() end, err, "rollback MCP cleanup page"))
        end
        local table_name = consts.TABLES.CREDENTIALS
        local result, del_err = tx:execute("WITH page AS (SELECT credential_id FROM " .. table_name
            .. " WHERE actor_id=$1 ORDER BY credential_id LIMIT $2) DELETE FROM " .. table_name
            .. " WHERE credential_id IN (SELECT credential_id FROM page)", { actor_id, 100 })
        if del_err or not result or tonumber(result.rows_affected) == nil then
            return false, abort(del_err or errors.new({message = "actor credential delete returned no count",
                kind = errors.INTERNAL, retryable = true}))
        end
        local remaining, read_err = tx:query("SELECT credential_id FROM " .. table_name
            .. " WHERE actor_id=$1 LIMIT 1", { actor_id })
        if read_err or type(remaining) ~= "table" then
            return false, abort(read_err or errors.new({message = "actor credential continuation returned no rows",
                kind = errors.INTERNAL, retryable = true}))
        end
        local more = remaining[1] ~= nil
        local committed, commit_err = tx:commit()
        local close_err = close(commit_err or (committed ~= true and errors.new({
            message = "actor credential page commit returned no proof", kind = errors.UNAVAILABLE, retryable = true}) or nil))
        if close_err then return false, errors.wrap(close_err, "actor credential page settlement failed") end
        if more then return false, (errors.new({ message = "actor credentials need another cleanup page",
            kind = errors.CONFLICT, retryable = true, details = {cleanup_pending = true, needs_continue = true} }) :: error) end
        return true, nil
    end

    function M.cleanup_principal(args: any): any
        local actor_id = type(args) == "table" and tostring((args :: any).actor_id or (args :: any).user_id or (args :: any).principal_id or "") or ""
        local ok, err = M.delete_for_actor(actor_id)
        if not ok then return { success = false, error = err } end
        return { success = true }
    end

    -- list: an actor's credentials (never the token hash).
    function M.list(actor_id: any): (any?, string?)
        if type(actor_id) ~= "string" or actor_id == "" then
            return nil, "actor_id is required"
        end
        local db, db_err = db_open()
        if not db then return nil, db_err end
        local rows, q_err = sql.builder.select(
            "credential_id", "token_prefix", "whitelist_json",
            "label", "status", "policy_json", "expires_at",
            "created_at", "updated_at", "last_used_at", "execution_identity_json"
        )
            :from(consts.TABLES.CREDENTIALS)
            :where("actor_id = ?", actor_id)
            :order_by("created_at DESC")
            :run_with(db):query()
        db:release()
        if q_err then return nil, "list failed: " .. tostring(q_err) end
        for _, row in ipairs((rows or {}) :: { any }) do
            local decode_err = decode_restrictions(row)
            if decode_err then return nil, decode_err end
            row.execution_identity_json = nil
        end
        return rows or {}, nil
    end

    -- get: a single credential's actor + status (no token), for ownership gating in the
    -- management API. Returns nil when absent.
    function M.get(credential_id: any): (any?, string?)
        if type(credential_id) ~= "string" or credential_id == "" then
            return nil, "credential_id is required"
        end
        local db, db_err = db_open()
        if not db then return nil, db_err end
        local rows, q_err = sql.builder.select("credential_id", "actor_id", "status")
            :from(consts.TABLES.CREDENTIALS)
            :where("credential_id = ?", credential_id)
            :limit(1)
            :run_with(db):query()
        db:release()
        if q_err then return nil, "get failed: " .. tostring(q_err) end
        if not rows or #rows == 0 then return nil, nil end
        return rows[1], nil
    end


end
