-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Core retention implementation for Users: reclaims expired handoff nonces,
-- expired auth tokens, and expired orphaned session index rows in bounded
-- O(log N) cursor-resumable steps while strictly preserving legitimate durable
-- records (app_users, app_user_groups, app_user_bot_audit, active sessions/tokens,
-- non-expiring expires_at IS NULL rows, and malformed rows).
local sql = require("sql")
local time = require("time")
local logger = require("logger")
local json = require("json")

local M = {}
local BATCH = 500
local NANOS_PER_MS = 1000000
local MIN_VALID_UNIX_SEC = -62135596800 -- 0001-01-01T00:00:00Z
local MAX_VALID_UNIX_SEC = 253402300799 -- 9999-12-31T23:59:59Z
local MAX_DEADLINE_SEC = 4102444800 -- 2100-01-01T00:00:00Z (safe integer ms cap)
local MAX_ISO_TEXT = "9999-12-31T23:59:59Z"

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

local function validate_rfc3339_syntax(s: string): boolean
    local y, mo, d, h, mi, sec, rest = s:match(
        "^(%d%d%d%d)%-(%d%d)%-(%d%d)T(%d%d):(%d%d):(%d%d)(.*)$"
    )
    if not y then return false end
    local yi = tonumber(y) :: number
    local moi = tonumber(mo) :: number
    local di = tonumber(d) :: number
    local hi = tonumber(h) :: number
    local mii = tonumber(mi) :: number
    local seci = tonumber(sec) :: number
    if yi < 1 or yi > 9999 or moi < 1 or moi > 12 or di < 1 or di > 31 then return false end
    if hi > 23 or mii > 59 or seci > 59 then return false end
    local tz = rest :: string
    local frac, after_frac = tz:match("^%.(%d+)(.*)$")
    if frac then
        if #frac < 1 or #frac > 9 then return false end
        tz = after_frac :: string
    end
    if tz == "Z" then
        return true
    end
    local oh, om = tz:match("^[+-](%d%d):(%d%d)$")
    if not oh then return false end
    local ohi = tonumber(oh) :: number
    local omi = tonumber(om) :: number
    return ohi <= 23 and omi <= 59
end

-- Parse a timestamp into exact (unix_seconds, nanosecond) integer parts without
-- calling unix_nano(), avoiding signed 64-bit nanosecond overflow past year 2262
-- and IEEE-754 float64 division drift.
local function parse_timestamp_parts(
    raw: any,
    label: string,
    allow_unix_seconds: boolean,
    allow_space_separator: boolean
): (integer?, integer?, error?)
    if allow_unix_seconds then
        if type(raw) == "number" then
            if raw ~= raw or raw == math.huge or raw == -math.huge or math.floor(raw) ~= raw
                or raw < MIN_VALID_UNIX_SEC or raw > MAX_VALID_UNIX_SEC then
                return nil, nil, (errors.new({ message = label .. " returned invalid numeric timestamp",
                    kind = errors.INTERNAL, retryable = false }) :: error)
            end
            return math.floor(raw) :: integer, 0, nil
        end
        if type(raw) == "string" and raw:match("^%-?%d+$") then
            local n = tonumber(raw)
            if n == nil or n ~= n or n == math.huge or n == -math.huge or math.floor(n) ~= n
                or n < MIN_VALID_UNIX_SEC or n > MAX_VALID_UNIX_SEC then
                return nil, nil, (errors.new({ message = label .. " returned invalid numeric timestamp",
                    kind = errors.INTERNAL, retryable = false }) :: error)
            end
            return math.floor(n) :: integer, 0, nil
        end
    end
    if type(raw) ~= "string" or raw == "" then
        return nil, nil, (errors.new({ message = label .. " returned invalid timestamp",
            kind = errors.INTERNAL, retryable = false }) :: error)
    end
    local normalized = raw :: string
    if allow_space_separator then
        -- Go's SQLite driver persists time.Time as "YYYY-MM-DD HH:MM:SS[.fffffffff]+00:00";
        -- normalize only that space separator before strict RFC3339 syntax validation.
        normalized = normalized:gsub("^(%d%d%d%d%-%d%d%-%d%d) (%d%d:%d%d:%d%d)", "%1T%2", 1)
    end
    if not validate_rfc3339_syntax(normalized) then
        return nil, nil, (errors.new({ message = label .. " timestamp failed RFC3339 validation",
            kind = errors.INTERNAL, retryable = false }) :: error)
    end
    local parsed, err = time.parse(time.RFC3339, normalized)
    if err or not parsed then
        return nil, nil, (errors.new({ message = label .. " timestamp parse failed: " .. tostring(err),
            kind = errors.INTERNAL, retryable = false }) :: error)
    end
    local sec = math.floor(parsed:unix()) :: integer
    local nsec = math.floor(parsed:nanosecond()) :: integer
    if sec < MIN_VALID_UNIX_SEC or sec > MAX_VALID_UNIX_SEC or nsec < 0 or nsec >= 1000000000 then
        return nil, nil, (errors.new({ message = label .. " timestamp out of supported range",
            kind = errors.INTERNAL, retryable = false }) :: error)
    end
    return sec, nsec, nil
end

local function is_expired(exp_sec: integer, exp_nsec: integer, now_sec: integer, now_nsec: integer): boolean
    return exp_sec < now_sec or (exp_sec == now_sec and exp_nsec <= now_nsec)
end

local function exact_floor_ms(sec: integer, nsec: integer): integer
    return (sec * 1000 + math.floor(nsec / NANOS_PER_MS)) :: integer
end

local function next_deadline_ms(exp_sec: integer, exp_nsec: integer, now_ms: integer): integer
    if exp_sec > MAX_DEADLINE_SEC then
        return (MAX_DEADLINE_SEC * 1000) :: integer
    end
    local frac_ms = math.floor((exp_nsec + NANOS_PER_MS - 1) / NANOS_PER_MS)
    local ms = (exp_sec * 1000 + frac_ms) :: integer
    if ms <= now_ms then
        return (now_ms + 1) :: integer
    end
    return ms
end

local function min_deadline(left: integer?, right: integer?): integer?
    if left == nil then return right end
    if right == nil then return left end
    return math.min(left, right)
end

local function decode_cursor(raw: any): table?
    if type(raw) ~= "string" or raw == "" then return nil end
    local ok, parsed = pcall(json.decode, raw)
    if not ok or type(parsed) ~= "table" or type(parsed.p) ~= "string" then
        return nil
    end
    return parsed :: table
end

local function encode_cursor(state: table): string
    return json.encode(state)
end

-- Encode a SQLite numeric expires_at value into JSON-safe cursor fields (preserving +/-Inf).
local function encode_num_cursor_val(raw_exp: any): (any, string?)
    if type(raw_exp) == "number" then
        if raw_exp == math.huge then
            return nil, "pos_inf"
        elseif raw_exp == -math.huge then
            return nil, "neg_inf"
        end
    end
    return raw_exp, nil
end

-- True O(log N) SQLite index pagination over idx_kickside_user_auth_tokens_expires_at(expires_at, rowid).
-- Uses separate (expires_at = ? AND rowid > ?) and (expires_at > ? AND expires_at <= ?) seeks
-- so deep duplicate-expiration pages never re-scan prior equal-key entries.
-- Supports finite values, non-finite numeric tags ("pos_inf"/"neg_inf"), and validated hex BLOBs.
local function query_sqlite_index_page(
    db: any,
    lower_bound: any,
    lower_inclusive: boolean,
    upper_bound: any,
    upper_exclusive: boolean,
    last_exp: any,
    last_exp_kind: string?,
    last_rowid: integer?,
    limit: integer,
    label: string
): ({ table }?, error?)
    local select_cols = [[SELECT rowid, token_key, typeof(expires_at) AS tp,
        expires_at AS raw_exp, CAST(expires_at AS TEXT) AS text_exp
        FROM kickside_user_auth_tokens ]]
    local upper_op = upper_exclusive and "<" or "<="

    if last_exp == nil and last_exp_kind == nil then
        local rows: any
        local err: any
        if lower_bound ~= nil and upper_bound ~= nil then
            local lower_op = lower_inclusive and ">=" or ">"
            rows, err = db:query(select_cols .. "WHERE expires_at " .. lower_op .. " $1 AND expires_at " .. upper_op .. " $2 ORDER BY expires_at, rowid LIMIT $3",
                { lower_bound, upper_bound, limit })
        elseif lower_bound ~= nil then
            local lower_op = lower_inclusive and ">=" or ">"
            rows, err = db:query(select_cols .. "WHERE expires_at " .. lower_op .. " $1 ORDER BY expires_at, rowid LIMIT $2",
                { lower_bound, limit })
        elseif upper_bound ~= nil then
            rows, err = db:query(select_cols .. "WHERE expires_at IS NOT NULL AND expires_at " .. upper_op .. " $1 ORDER BY expires_at, rowid LIMIT $2",
                { upper_bound, limit })
        else
            return nil, (errors.new({ message = label .. " missing bounds", kind = errors.INTERNAL }) :: error)
        end
        if err or type(rows) ~= "table" then
            return nil, errors.wrap(err or "no rows", "failed to inspect " .. label)
        end
        return rows :: { table }, nil
    end

    -- Step 1: O(log N) equality tail seek: (expires_at = <bound> AND rowid > $r) ORDER BY rowid LIMIT $limit
    local tail: any
    local tail_err: any
    if last_exp_kind == "pos_inf" then
        tail, tail_err = db:query(
            select_cols .. "WHERE expires_at = 1e999 AND rowid > $1 ORDER BY rowid LIMIT $2",
            { last_rowid or 0, limit }
        )
    elseif last_exp_kind == "neg_inf" then
        tail, tail_err = db:query(
            select_cols .. "WHERE expires_at = -1e999 AND rowid > $1 ORDER BY rowid LIMIT $2",
            { last_rowid or 0, limit }
        )
    else
        tail, tail_err = db:query(
            select_cols .. "WHERE expires_at = $1 AND rowid > $2 ORDER BY rowid LIMIT $3",
            { last_exp, last_rowid or 0, limit }
        )
    end
    if tail_err or type(tail) ~= "table" then
        return nil, errors.wrap(tail_err or "no rows", "failed to inspect equal-key tail of " .. label)
    end
    local out = tail :: { table }
    if #out >= limit then
        return out, nil
    end

    -- Step 2: O(log N) strictly-greater range seek for remaining budget
    local rem = limit - #out
    local more: any
    local more_err: any
    if last_exp_kind == "pos_inf" then
        if upper_bound ~= nil then
            more, more_err = db:query(
                select_cols .. "WHERE expires_at > 1e999 AND expires_at " .. upper_op .. " $1 ORDER BY expires_at, rowid LIMIT $2",
                { upper_bound, rem }
            )
        else
            more, more_err = db:query(
                select_cols .. "WHERE expires_at > 1e999 ORDER BY expires_at, rowid LIMIT $1",
                { rem }
            )
        end
    elseif last_exp_kind == "neg_inf" then
        if upper_bound ~= nil then
            more, more_err = db:query(
                select_cols .. "WHERE expires_at > -1e999 AND expires_at " .. upper_op .. " $1 ORDER BY expires_at, rowid LIMIT $2",
                { upper_bound, rem }
            )
        else
            more, more_err = db:query(
                select_cols .. "WHERE expires_at > -1e999 ORDER BY expires_at, rowid LIMIT $1",
                { rem }
            )
        end
    elseif upper_bound ~= nil then
        more, more_err = db:query(
            select_cols .. "WHERE expires_at > $1 AND expires_at " .. upper_op .. " $2 ORDER BY expires_at, rowid LIMIT $3",
            { last_exp, upper_bound, rem }
        )
    else
        more, more_err = db:query(
            select_cols .. "WHERE expires_at > $1 ORDER BY expires_at, rowid LIMIT $2",
            { last_exp, rem }
        )
    end
    if more_err or type(more) ~= "table" then
        return nil, errors.wrap(more_err or "no rows", "failed to inspect next range of " .. label)
    end
    for _, row in ipairs(more :: { table }) do
        out[#out + 1] = row
    end
    return out, nil
end

-- O(log N) BLOB index pagination using validated hex literals (`X'...'`) directly
-- against idx_kickside_user_auth_tokens_expires_at(expires_at, rowid), never scanning non-BLOB rows.
local function query_sqlite_blob_page(
    db: any,
    last_hex: string?,
    last_rowid: integer?,
    limit: integer
): ({ table }?, error?)
    local select_cols = [[SELECT rowid, token_key, hex(expires_at) AS blob_hex
        FROM kickside_user_auth_tokens ]]
    if last_hex == nil then
        local rows, err = db:query(
            select_cols .. "WHERE expires_at >= X'' ORDER BY expires_at, rowid LIMIT $1",
            { limit }
        )
        if err or type(rows) ~= "table" then
            return nil, errors.wrap(err or "no rows", "failed to inspect blob user auth token timestamps")
        end
        return rows :: { table }, nil
    end
    if type(last_hex) ~= "string" or not last_hex:match("^[0-9A-Fa-f]*$") then
        return nil, (errors.new({ message = "invalid blob hex cursor", kind = errors.INTERNAL }) :: error)
    end
    local blob_lit = "X'" .. last_hex .. "'"
    local tail, tail_err = db:query(
        select_cols .. "WHERE expires_at = " .. blob_lit .. " AND rowid > $1 ORDER BY rowid LIMIT $2",
        { last_rowid or 0, limit }
    )
    if tail_err or type(tail) ~= "table" then
        return nil, errors.wrap(tail_err or "no rows", "failed to inspect equal-blob tail")
    end
    local out = tail :: { table }
    if #out >= limit then
        return out, nil
    end
    local rem = limit - #out
    local more, more_err = db:query(
        select_cols .. "WHERE expires_at > " .. blob_lit .. " ORDER BY expires_at, rowid LIMIT $1",
        { rem }
    )
    if more_err or type(more) ~= "table" then
        return nil, errors.wrap(more_err or "no rows", "failed to inspect next blob range")
    end
    for _, row in ipairs(more :: { table }) do
        out[#out + 1] = row
    end
    return out, nil
end

M.NONCE_PRUNE_SELECT_SQL = [[SELECT nonce FROM app_user_handoff_nonces WHERE expires_at <= $1 ORDER BY expires_at LIMIT $2]]
M.NONCE_NEXT_DEADLINE_SQL = [[SELECT expires_at FROM app_user_handoff_nonces WHERE expires_at > $1 AND expires_at <= 253402300799 ORDER BY expires_at LIMIT 1]]
M.NONCE_EARLIEST_SQL = [[SELECT expires_at FROM app_user_handoff_nonces WHERE expires_at <= 253402300799 ORDER BY expires_at LIMIT 1]]

-- SQLite dynamically typed BIGINT columns can store REAL (+/-Inf, fractional), TEXT, or BLOB.
-- Restrict SQLite nonce queries to exact integer storage affinity so malformed rows are preserved
-- and never produce premature deadlines or abort retention.
M.SQLITE_NONCE_PRUNE_SELECT_SQL = [[SELECT nonce FROM app_user_handoff_nonces WHERE expires_at <= $1 AND typeof(expires_at) = 'integer' ORDER BY expires_at LIMIT $2]]
M.SQLITE_NONCE_NEXT_DEADLINE_SQL = [[SELECT expires_at FROM app_user_handoff_nonces WHERE expires_at > $1 AND expires_at <= 253402300799 AND typeof(expires_at) = 'integer' ORDER BY expires_at LIMIT 1]]
M.SQLITE_NONCE_EARLIEST_SQL = [[SELECT expires_at FROM app_user_handoff_nonces WHERE expires_at <= 253402300799 AND typeof(expires_at) = 'integer' ORDER BY expires_at LIMIT 1]]

local function parse_nonce_deadline_row(rows: { table }, now_ms: integer): (integer?, error?)
    if not rows[1] then return nil, nil end
    local exp = tonumber(rows[1].expires_at)
    if exp == nil or exp ~= exp then
        return nil, (errors.new({ message = "handoff nonce deadline is invalid",
            kind = errors.INTERNAL, retryable = false }) :: error)
    end
    if exp == -math.huge or exp < 0 then
        return next_deadline_ms(0, 0, now_ms), nil
    end
    local exp_sec = math.floor(exp) :: integer
    if exp_sec > MAX_DEADLINE_SEC then exp_sec = MAX_DEADLINE_SEC end
    return next_deadline_ms(exp_sec, 0, now_ms), nil
end

local function query_earliest_nonce_deadline(db: any, dialect: string, now_ms: integer): (integer?, error?)
    local q = dialect == sql.type.POSTGRES and M.NONCE_EARLIEST_SQL or M.SQLITE_NONCE_EARLIEST_SQL
    local rows, err = db:query(q)
    if err or type(rows) ~= "table" then
        return nil, errors.wrap(err or "no rows", "failed to read earliest handoff nonce deadline")
    end
    return parse_nonce_deadline_row(rows :: { table }, now_ms)
end

local function prune_handoff_nonces(db: any, dialect: string, now_unix: integer, now_ms: integer, limit: integer): (integer?, boolean, integer?, error?)
    local is_pg = dialect == sql.type.POSTGRES
    local select_sql = is_pg and M.NONCE_PRUNE_SELECT_SQL or M.SQLITE_NONCE_PRUNE_SELECT_SQL
    local del_guard = is_pg and " AND expires_at <= $1" or " AND expires_at <= $1 AND typeof(expires_at) = 'integer'"
    local result, err = db:execute("DELETE FROM app_user_handoff_nonces WHERE nonce IN ("
        .. select_sql .. ")" .. del_guard, { now_unix, limit })
    if err then
        return nil, false, nil, errors.wrap(err, "failed to prune expired handoff nonces")
    end
    local deleted, count_err = affected_count(result, "handoff nonce prune")
    if count_err then return nil, false, nil, count_err end
    local next_sql = is_pg and M.NONCE_NEXT_DEADLINE_SQL or M.SQLITE_NONCE_NEXT_DEADLINE_SQL
    local next_rows, next_err = db:query(next_sql, { now_unix })
    if next_err or type(next_rows) ~= "table" then
        return nil, false, nil, errors.wrap(next_err or "no rows", "failed to read next handoff nonce deadline")
    end
    local deadline_ms, dl_err = parse_nonce_deadline_row(next_rows :: { table }, now_ms)
    if dl_err then return nil, false, nil, dl_err end
    return deleted :: integer, (deleted :: integer) >= limit, deadline_ms, nil
end

-- Re-check a SQLite auth token after a guarded DELETE affects 0 rows (e.g.
-- concurrent renewal or concurrent timestamp rewrite).
local function reconcile_sqlite_token_zero_delete(
    db: any,
    token_key: string,
    now_sec: integer,
    now_nsec: integer,
    now_ms: integer,
    deadline_ms: integer?,
    malformed: integer
): (integer?, boolean, integer, error?)
    local rows, err = db:query([[SELECT typeof(expires_at) AS tp, CAST(expires_at AS TEXT) AS text_exp
        FROM kickside_user_auth_tokens WHERE token_key = $1 AND expires_at IS NOT NULL]], { token_key })
    if err or type(rows) ~= "table" then
        return deadline_ms, false, malformed, errors.wrap(err or "no rows", "failed to reconcile updated user auth token")
    end
    if not rows[1] then
        return deadline_ms, false, malformed, nil
    end
    local tp = tostring(rows[1].tp)
    if tp ~= "integer" and tp ~= "text" then
        logger:warn("skipping user auth token with unsupported expires_at affinity after concurrent update", {
            token_key = token_key,
            affinity = tp,
        })
        return deadline_ms, false, malformed + 1, nil
    end
    local allow_int = tp == "integer"
    local exp_sec, exp_nsec, parse_err = parse_timestamp_parts(rows[1].text_exp, "user auth token", allow_int, not allow_int)
    if parse_err then
        logger:warn("skipping malformed user auth token timestamp after concurrent update", {
            token_key = token_key,
            error = tostring(parse_err),
        })
        return deadline_ms, false, malformed + 1, nil
    end
    if is_expired(exp_sec :: integer, exp_nsec :: integer, now_sec, now_nsec) then
        return deadline_ms, true, malformed, nil
    end
    return min_deadline(deadline_ms, next_deadline_ms(exp_sec :: integer, exp_nsec :: integer, now_ms)), false, malformed, nil
end

-- Re-check an orphaned session row after a guarded DELETE affects 0 rows.
local function reconcile_orphan_zero_delete(
    db: any,
    token_key: string,
    now_sec: integer,
    now_nsec: integer,
    now_ms: integer,
    deadline_ms: integer?,
    malformed: integer
): (integer?, boolean, integer, error?)
    local rows, err = db:query([[SELECT s.expires_at
        FROM kickside_user_sessions s
        WHERE s.token_key = $1
          AND s.expires_at IS NOT NULL AND s.expires_at <> ''
          AND NOT EXISTS (SELECT 1 FROM kickside_user_auth_tokens t WHERE t.token_key = s.token_key)]], { token_key })
    if err or type(rows) ~= "table" then
        return deadline_ms, false, malformed, errors.wrap(err or "no rows", "failed to reconcile updated orphaned user session")
    end
    if not rows[1] then
        return deadline_ms, false, malformed, nil
    end
    local exp_sec, exp_nsec, parse_err = parse_timestamp_parts(rows[1].expires_at, "orphaned user session", false, false)
    if parse_err then
        logger:warn("skipping malformed orphaned user session timestamp after concurrent update", {
            token_key = token_key,
            error = tostring(parse_err),
        })
        return deadline_ms, false, malformed + 1, nil
    end
    if is_expired(exp_sec :: integer, exp_nsec :: integer, now_sec, now_nsec) then
        return deadline_ms, true, malformed, nil
    end
    return min_deadline(deadline_ms, next_deadline_ms(exp_sec :: integer, exp_nsec :: integer, now_ms)), false, malformed, nil
end

-- Bounded O(log N)-indexed SQLite auth-token retention state machine.
-- Every partition is mutually disjoint and paginated with true O(log N) seeks:
--   1. "num"         : unified numeric range <= MAX_VALID_UNIX_SEC with frozen cutoff `state.ns`;
--                      walks low/expired-real/expired-int/future-real in ascending index order
--                      without SQL typeof filters (O(log N) even with 100k REALs), stops as soon
--                      as the earliest valid future integer > state.ns is found.
--   2. "num_high"    : numeric > MAX_VALID_UNIX_SEC and < '' (supports +/-Inf cursor tags).
--   3. "txt_horizon" : text ['', horizon_iso] (<= now + 25h UTC, covers all RFC3339 offsets).
--   4. "txt_future"  : text (horizon_iso, MAX_ISO_TEXT] — skips malformed future rows and
--                      scans full +25h offset window via O(log N) cursor.
--   5. "txt_above"   : text > MAX_ISO_TEXT and < X'' (disjoint non-ISO text malformed audit).
--   6. "blobs"       : blob >= X'' paginated via O(log N) hex-literal index seeks.
local function step_sqlite_auth_tokens(
    db: any,
    now_utc: any,
    now_sec: integer,
    now_nsec: integer,
    now_ms: integer,
    limit: integer,
    state: table
): (integer?, boolean, integer?, integer, table?, error?)
    local deleted: integer = 0
    local malformed: integer = 0
    local dl: integer? = state.dl
    local horizon_iso: string = state.h or now_utc:add(25 * time.HOUR):format("2006-01-02T15:04:05")
    -- Bound any persisted numeric cutoff by current now_sec so a backward clock jump
    -- or stale future cursor can never delete live integer-expiry tokens.
    local num_cutoff: integer = now_sec
    if type(state.ns) == "number" and state.ns < num_cutoff then
        num_cutoff = math.floor(state.ns) :: integer
    end
    local quiet = state.fp == true
    local phase: string = state.p or "num"
    if phase == "int" or phase == "tokens" or phase == "num_low" then phase = "num" end

    -- Phase 1: Unified numeric range (expires_at IS NOT NULL AND expires_at <= MAX_VALID_UNIX_SEC).
    -- Single frozen num_cutoff eliminates moving-cutoff gaps; zero SQL typeof filter eliminates
    -- unbounded REAL scans; non-finite cursor tags handle -Inf cleanly.
    if phase == "num" then
        local page, err = query_sqlite_index_page(
            db, nil, false, MAX_VALID_UNIX_SEC, false, state.e, state.ek, state.r, limit, "numeric user auth tokens")
        if err then return nil, false, nil, malformed, nil, err end
        local last_exp: any = state.e
        local last_ek: string? = state.ek
        local last_rowid: integer = state.r or 0
        local need_recheck = state.rc == true
        local found_valid_future = false

        for _, row in ipairs(page :: { table }) do
            last_exp, last_ek = encode_num_cursor_val(row.raw_exp)
            last_rowid = math.floor(tonumber(row.rowid) :: number) :: integer
            local key = tostring(row.token_key)
            local tp = tostring(row.tp)
            if tp ~= "integer" then
                if not quiet then
                    logger:warn("skipping malformed numeric user auth token timestamp", {
                        token_key = key,
                        affinity = tp,
                    })
                    malformed = malformed + 1
                end
            else
                local exp_sec, exp_nsec, parse_err = parse_timestamp_parts(row.text_exp, "integer user auth token", true, false)
                if parse_err then
                    if not quiet then
                        logger:warn("skipping out-of-range integer user auth token timestamp", {
                            token_key = key,
                            error = tostring(parse_err),
                        })
                        malformed = malformed + 1
                    end
                elseif (exp_sec :: integer) <= num_cutoff then
                    local del_res, del_err = db:execute([[DELETE FROM kickside_user_auth_tokens
                        WHERE token_key = $1 AND typeof(expires_at) = 'integer' AND expires_at = $2]],
                        { row.token_key, exp_sec })
                    if del_err then
                        return nil, false, nil, malformed, nil, errors.wrap(del_err, "failed to prune expired integer user auth token")
                    end
                    local cnt, cnt_err = affected_count(del_res, "integer user auth token prune")
                    if cnt_err then return nil, false, nil, malformed, nil, cnt_err end
                    if (cnt :: integer) == 0 then
                        local next_dl, rec_more, next_mal, rec_err = reconcile_sqlite_token_zero_delete(
                            db, key, now_sec, now_nsec, now_ms, dl, malformed)
                        if rec_err then return nil, false, nil, malformed, nil, rec_err end
                        dl = next_dl
                        if not quiet then malformed = next_mal end
                        if rec_more then need_recheck = true end
                    else
                        deleted = deleted + (cnt :: integer)
                    end
                else
                    -- First valid integer > num_cutoff: schedule its exact deadline (clamped >= now_ms + 1
                    -- if the wall clock crossed it during continuation, so it is never lost) and stop scanning.
                    dl = min_deadline(dl, next_deadline_ms(exp_sec :: integer, exp_nsec :: integer, now_ms))
                    found_valid_future = true
                    break
                end
            end
        end

        if not found_valid_future and #(page :: { table }) >= limit then
            return deleted, true, dl, malformed, {
                p = "num", e = last_exp, ek = last_ek, r = last_rowid, h = horizon_iso, ns = num_cutoff, dl = dl, rc = need_recheck,
            }, nil
        end
        if need_recheck then
            return deleted, true, dl, malformed, {
                p = "num", h = horizon_iso, ns = num_cutoff, dl = dl, rc = false,
            }, nil
        end
        phase = quiet and "txt_horizon" or "num_high"
        state = { p = phase, h = horizon_iso, ns = num_cutoff, dl = dl, fp = quiet or nil }
    end

    -- Phase 2: Out-of-range high numeric rows (> MAX_VALID_UNIX_SEC and < ''), including +Inf (1e999).
    if phase == "num_high" then
        local page, err = query_sqlite_index_page(
            db, MAX_VALID_UNIX_SEC, false, "", true, state.e, state.ek, state.r, limit, "high numeric tokens")
        if err then return nil, false, nil, malformed, nil, err end
        local last_exp: any = state.e
        local last_ek: string? = state.ek
        local last_rowid: integer = state.r or 0
        for _, row in ipairs(page :: { table }) do
            last_exp, last_ek = encode_num_cursor_val(row.raw_exp)
            last_rowid = math.floor(tonumber(row.rowid) :: number) :: integer
            logger:warn("skipping out-of-range high numeric user auth token timestamp", { token_key = tostring(row.token_key) })
            malformed = malformed + 1
        end
        if #(page :: { table }) >= limit then
            return deleted, true, dl, malformed, {
                p = "num_high", e = last_exp, ek = last_ek, r = last_rowid, h = horizon_iso, ns = num_cutoff, dl = dl,
            }, nil
        end
        phase = "txt_horizon"
        state = { p = phase, h = horizon_iso, ns = num_cutoff, dl = dl }
    end

    -- Phase 3: Disjoint text horizon ['', horizon_iso], one O(log N) indexed page per call.
    -- Persists recheck flag (`rc`) across full pages so zero-delete concurrent rewrites are never lost.
    if phase == "txt_horizon" then
        local page, err = query_sqlite_index_page(
            db, "", true, horizon_iso, false, state.e, nil, state.r, limit, "text horizon user auth tokens")
        if err then return nil, false, nil, malformed, nil, err end
        local last_exp: any = state.e
        local last_rowid: integer = state.r or 0
        local need_recheck = state.rc == true
        for _, row in ipairs(page :: { table }) do
            last_exp = row.text_exp
            last_rowid = math.floor(tonumber(row.rowid) :: number) :: integer
            local key = tostring(row.token_key)
            local tp = tostring(row.tp)
            if tp ~= "text" then
                if not quiet then
                    logger:warn("skipping user auth token with unsupported expires_at affinity", { token_key = key, affinity = tp })
                    malformed = malformed + 1
                end
            else
                local exp_sec, exp_nsec, parse_err = parse_timestamp_parts(row.text_exp, "user auth token", false, true)
                if parse_err then
                    if not quiet then
                        logger:warn("skipping malformed user auth token timestamp", { token_key = key, error = tostring(parse_err) })
                        malformed = malformed + 1
                    end
                elseif is_expired(exp_sec :: integer, exp_nsec :: integer, now_sec, now_nsec) then
                    local del_res, del_err = db:execute([[DELETE FROM kickside_user_auth_tokens
                        WHERE token_key = $1 AND typeof(expires_at) = 'text' AND expires_at = $2]],
                        { row.token_key, row.text_exp })
                    if del_err then
                        return nil, false, nil, malformed, nil, errors.wrap(del_err, "failed to prune expired user auth token")
                    end
                    local cnt, cnt_err = affected_count(del_res, "user auth token prune")
                    if cnt_err then return nil, false, nil, malformed, nil, cnt_err end
                    if (cnt :: integer) == 0 then
                        local next_dl, rec_more, next_mal, rec_err = reconcile_sqlite_token_zero_delete(
                            db, key, now_sec, now_nsec, now_ms, dl, malformed)
                        if rec_err then return nil, false, nil, malformed, nil, rec_err end
                        dl = next_dl
                        if not quiet then malformed = next_mal end
                        if rec_more then need_recheck = true end
                    else
                        deleted = deleted + (cnt :: integer)
                    end
                else
                    dl = min_deadline(dl, next_deadline_ms(exp_sec :: integer, exp_nsec :: integer, now_ms))
                end
            end
        end
        if #(page :: { table }) >= limit then
            return deleted, true, dl, malformed, {
                p = "txt_horizon", e = last_exp, r = last_rowid, h = horizon_iso, ns = num_cutoff, dl = dl, rc = need_recheck,
            }, nil
        end
        if need_recheck then
            -- A concurrent rewrite during txt_horizon may have changed a row's storage affinity
            -- (e.g. expired TEXT -> expired INTEGER), so restart from the numeric phase.
            return deleted, true, dl, malformed, { p = "num", h = nil, ns = nil, dl = nil, rc = false }, nil
        end
        phase = "txt_future"
        state = { p = phase, h = horizon_iso, ns = num_cutoff, dl = dl, fp = quiet or nil }
    end

    -- Phase 4: Disjoint future text range (horizon_iso, MAX_ISO_TEXT].
    -- Walks past arbitrary runs of malformed future rows via O(log N) cursor until finding
    -- the earliest valid future row, then walks its entire +25h offset window via cursor.
    if phase == "txt_future" then
        local upper: string = state.we or MAX_ISO_TEXT
        local page, err = query_sqlite_index_page(
            db, horizon_iso, false, upper, false, state.e, nil, state.r, limit, "future text user auth tokens")
        if err then return nil, false, nil, malformed, nil, err end
        local win_end: string? = state.we
        local last_exp: any = state.e
        local last_rowid: integer = state.r or 0
        local finished_window = false
        for _, row in ipairs(page :: { table }) do
            local raw = tostring(row.text_exp)
            if win_end ~= nil and raw > (win_end :: string) then
                finished_window = true
                break
            end
            last_exp = raw
            last_rowid = math.floor(tonumber(row.rowid) :: number) :: integer
            local key = tostring(row.token_key)
            local tp = tostring(row.tp)
            if tp ~= "text" then
                if not quiet then
                    logger:warn("skipping future user auth token with unsupported affinity", { token_key = key, affinity = tp })
                    malformed = malformed + 1
                end
            else
                local exp_sec, exp_nsec, parse_err = parse_timestamp_parts(raw, "future user auth token", false, true)
                if parse_err then
                    if not quiet then
                        logger:warn("skipping malformed future user auth token timestamp", { token_key = key, error = tostring(parse_err) })
                        malformed = malformed + 1
                    end
                else
                    dl = min_deadline(dl, next_deadline_ms(exp_sec :: integer, exp_nsec :: integer, now_ms))
                    if win_end == nil then
                        local w_sec = math.min((exp_sec :: integer), MAX_VALID_UNIX_SEC - 25 * 3600)
                        win_end = time.unix(w_sec, 0):utc():add(25 * time.HOUR):format("2006-01-02T15:04:05")
                        if (win_end :: string) > MAX_ISO_TEXT then
                            win_end = MAX_ISO_TEXT
                        end
                    end
                end
            end
        end
        if not finished_window and #(page :: { table }) >= limit then
            local cons_dl = dl
            if cons_dl ~= nil then
                local shifted = (cons_dl :: integer) - 25 * 3600 * 1000
                if shifted <= now_ms then shifted = (now_ms + 1) :: integer end
                cons_dl = shifted
            end
            return deleted, true, cons_dl, malformed, {
                p = "txt_future", e = last_exp, r = last_rowid, h = horizon_iso, ns = num_cutoff, we = win_end, dl = dl,
            }, nil
        end
        if quiet then
            return deleted, false, dl, malformed, nil, nil
        end
        phase = "txt_above"
        state = { p = phase, h = horizon_iso, ns = num_cutoff, dl = dl }
    end

    -- Phase 5: Disjoint non-ISO text range (> MAX_ISO_TEXT and strictly TEXT, < X''), O(log N) indexed.
    if phase == "txt_above" then
        local rows: any
        local err: any
        if state.e == nil then
            rows, err = db:query([[SELECT rowid, token_key, CAST(expires_at AS TEXT) AS text_exp
                FROM kickside_user_auth_tokens
                WHERE expires_at > $1 AND expires_at < X''
                ORDER BY expires_at, rowid LIMIT $2]], { MAX_ISO_TEXT, limit })
        else
            local tail, tail_err = db:query([[SELECT rowid, token_key, CAST(expires_at AS TEXT) AS text_exp
                FROM kickside_user_auth_tokens
                WHERE expires_at = $1 AND rowid > $2
                ORDER BY rowid LIMIT $3]], { state.e, state.r or 0, limit })
            if tail_err or type(tail) ~= "table" then
                return nil, false, nil, malformed, nil, errors.wrap(tail_err or "no rows", "failed to inspect text above max ISO tail")
            end
            rows = tail
            if #(rows :: { table }) < limit then
                local rem = limit - #(rows :: { table })
                local more, more_err = db:query([[SELECT rowid, token_key, CAST(expires_at AS TEXT) AS text_exp
                    FROM kickside_user_auth_tokens
                    WHERE expires_at > $1 AND expires_at < X''
                    ORDER BY expires_at, rowid LIMIT $2]], { state.e, rem })
                if more_err or type(more) ~= "table" then
                    return nil, false, nil, malformed, nil, errors.wrap(more_err or "no rows", "failed to inspect text above max ISO")
                end
                for _, r in ipairs(more :: { table }) do
                    (rows :: { table })[#(rows :: { table }) + 1] = r
                end
            end
        end
        if err or type(rows) ~= "table" then
            return nil, false, nil, malformed, nil, errors.wrap(err or "no rows", "failed to inspect malformed text tokens above max ISO")
        end
        local page = rows :: { table }
        local last_exp: string? = state.e
        local last_rowid: integer = state.r or 0
        for _, row in ipairs(page) do
            last_exp = tostring(row.text_exp)
            last_rowid = math.floor(tonumber(row.rowid) :: number) :: integer
            logger:warn("skipping malformed non-ISO text user auth token timestamp", { token_key = tostring(row.token_key) })
            malformed = malformed + 1
        end
        if #page >= limit then
            return deleted, true, dl, malformed, { p = "txt_above", e = last_exp, r = last_rowid, h = horizon_iso, ns = num_cutoff, dl = dl }, nil
        end
        phase = "blobs"
        state = { p = phase, h = horizon_iso, ns = num_cutoff, dl = dl }
    end

    -- Phase 6: Disjoint BLOB range (expires_at >= X''), paginated directly on the expires_at
    -- index via validated hex literals (`X'...'`) so non-BLOB rows are never scanned.
    if phase == "blobs" then
        local page, blob_err = query_sqlite_blob_page(db, state.eb, state.r, limit)
        if blob_err then return nil, false, nil, malformed, nil, blob_err end
        local last_hex: string? = state.eb
        local last_rowid: integer = state.r or 0
        for _, row in ipairs(page :: { table }) do
            last_hex = tostring(row.blob_hex)
            last_rowid = math.floor(tonumber(row.rowid) :: number) :: integer
            logger:warn("skipping blob user auth token timestamp", { token_key = tostring(row.token_key) })
            malformed = malformed + 1
        end
        if #(page :: { table }) >= limit then
            return deleted, true, dl, malformed, { p = "blobs", eb = last_hex, r = last_rowid, h = horizon_iso, ns = num_cutoff, dl = dl }, nil
        end
    end

    return deleted, false, dl, malformed, nil, nil
end

-- Bounded candidate-key pagination over kickside_user_sessions (at most `limit` rows
-- inspected per call, even when millions of legitimate linked sessions exist).
-- Strictly enforces RFC3339 (no space separator) and persists zero-delete retry across pages.
local function step_orphan_sessions(
    db: any,
    now_sec: integer,
    now_nsec: integer,
    now_ms: integer,
    limit: integer,
    state: table
): (integer?, boolean, integer?, integer, table?, error?)
    local deleted: integer = 0
    local malformed: integer = 0
    local dl: integer? = state.dl
    local after_key: string? = state.ok
    local need_recheck = state.rc == true

    local rows: any
    local err: any
    if after_key == nil then
        rows, err = db:query([[SELECT s.token_key, s.expires_at,
                EXISTS (SELECT 1 FROM kickside_user_auth_tokens t WHERE t.token_key = s.token_key) AS has_token
            FROM kickside_user_sessions s
            ORDER BY s.token_key LIMIT $1]], { limit })
    else
        rows, err = db:query([[SELECT s.token_key, s.expires_at,
                EXISTS (SELECT 1 FROM kickside_user_auth_tokens t WHERE t.token_key = s.token_key) AS has_token
            FROM kickside_user_sessions s
            WHERE s.token_key > $1
            ORDER BY s.token_key LIMIT $2]], { after_key, limit })
    end
    if err or type(rows) ~= "table" then
        return nil, false, nil, malformed, nil, errors.wrap(err or "no rows", "failed to inspect user sessions for orphans")
    end
    local page = rows :: { table }
    for _, row in ipairs(page) do
        local key = tostring(row.token_key)
        after_key = key
        local has_tok = row.has_token == true or tonumber(row.has_token) == 1
        if not has_tok and row.expires_at ~= nil and row.expires_at ~= "" then
            local exp_sec, exp_nsec, parse_err = parse_timestamp_parts(row.expires_at, "orphaned user session", false, false)
            if parse_err then
                logger:warn("skipping malformed orphaned user session timestamp", {
                    token_key = key,
                    error = tostring(parse_err),
                })
                malformed = malformed + 1
            elseif is_expired(exp_sec :: integer, exp_nsec :: integer, now_sec, now_nsec) then
                local del_res, del_err = db:execute([[DELETE FROM kickside_user_sessions
                    WHERE token_key = $1 AND expires_at = $2
                      AND NOT EXISTS (SELECT 1 FROM kickside_user_auth_tokens t WHERE t.token_key = kickside_user_sessions.token_key)]],
                    { row.token_key, row.expires_at })
                if del_err then
                    return nil, false, nil, malformed, nil, errors.wrap(del_err, "failed to prune expired orphaned user session")
                end
                local cnt, cnt_err = affected_count(del_res, "orphaned user session prune")
                if cnt_err then return nil, false, nil, malformed, nil, cnt_err end
                if (cnt :: integer) == 0 then
                    local next_dl, rec_more, next_mal, rec_err = reconcile_orphan_zero_delete(
                        db, key, now_sec, now_nsec, now_ms, dl, malformed)
                    if rec_err then return nil, false, nil, malformed, nil, rec_err end
                    dl = next_dl
                    malformed = next_mal
                    if rec_more then need_recheck = true end
                else
                    deleted = deleted + (cnt :: integer)
                end
            else
                dl = min_deadline(dl, next_deadline_ms(exp_sec :: integer, exp_nsec :: integer, now_ms))
            end
        end
    end
    if #page >= limit then
        return deleted, true, dl, malformed, { p = "orphans", ok = after_key, dl = dl, rc = need_recheck }, nil
    end
    if need_recheck then
        return deleted, true, dl, malformed, { p = "orphans", dl = dl, rc = false }, nil
    end
    return deleted, false, dl, malformed, nil, nil
end

local function query_pg_earliest_token_deadline(db: any, now_ms: integer): (integer?, error?)
    local tok_next, tok_next_err = db:query([[SELECT
            FLOOR(EXTRACT(EPOCH FROM expires_at))::bigint AS exp_sec,
            FLOOR((EXTRACT(EPOCH FROM expires_at) - FLOOR(EXTRACT(EPOCH FROM expires_at))) * 1000000000)::bigint AS exp_nsec
        FROM kickside_user_auth_tokens
        WHERE expires_at IS NOT NULL
          AND expires_at > '-infinity'::timestamp
          AND expires_at < 'infinity'::timestamp
        ORDER BY expires_at LIMIT 1]])
    if tok_next_err or type(tok_next) ~= "table" then
        return nil, errors.wrap(tok_next_err or "no rows", "failed to read earliest user auth token deadline")
    end
    if not tok_next[1] then return nil, nil end
    local exp_sec = tonumber(tok_next[1].exp_sec)
    local exp_nsec = tonumber(tok_next[1].exp_nsec) or 0
    if exp_sec == nil or exp_sec ~= exp_sec or exp_nsec ~= exp_nsec then
        return nil, (errors.new({ message = "user auth token deadline is invalid",
            kind = errors.INTERNAL, retryable = false }) :: error)
    end
    if exp_nsec < 0 then exp_nsec = 0 end
    if exp_nsec >= 1000000000 then exp_nsec = 999999999 end
    return next_deadline_ms(math.floor(exp_sec) :: integer, math.floor(exp_nsec) :: integer, now_ms), nil
end

-- Bounded O(log N) SQLite numeric-partition deadline check used on the terminal call of
-- a paginated final verification pass when numeric scanning finished in an earlier call.
local function query_sqlite_terminal_numeric_deadline(db: any, now_sec: integer, now_ms: integer, limit: integer): (integer?, error?)
    local dl: integer? = nil
    local ranges = {
        { low = nil, low_inc = false, high = now_sec, label = "terminal due numeric user auth tokens" },
        { low = now_sec, low_inc = true, high = MAX_VALID_UNIX_SEC, label = "terminal future numeric user auth tokens" },
    }
    for _, rng in ipairs(ranges) do
        local page, err = query_sqlite_index_page(
            db, rng.low, rng.low_inc, rng.high, false, nil, nil, nil, limit, rng.label)
        if err then return nil, err end
        for _, row in ipairs(page :: { table }) do
            if tostring(row.tp) == "integer" then
                local exp_sec, exp_nsec, parse_err = parse_timestamp_parts(row.text_exp, "integer user auth token", true, false)
                if not parse_err then
                    dl = min_deadline(dl, next_deadline_ms(exp_sec :: integer, exp_nsec :: integer, now_ms))
                    break
                end
            end
        end
    end
    return dl, nil
end

function M.run_in(db: any, input: table?): any
    local change = type(input) == "table" and input.change or nil
    if type(change) == "table" and change.kind == "lease_released" then
        local cur = type(input) == "table" and input.cursor or nil
        if type(cur) == "string" and cur ~= "" then
            return { success = true, deleted = 0, needs_continue = true, cursor = cur }
        end
        return { success = true, deleted = 0 }
    end
    local dbtype, type_err = db:type()
    if type_err or not dbtype then
        return { success = false, error = type_err or errors.new({
            message = "Users retention database dialect unavailable", kind = errors.INTERNAL, retryable = true }) }
    end

    local now = time.now():utc()
    local now_sec = math.floor(now:unix()) :: integer
    local now_nsec = math.floor(now:nanosecond()) :: integer
    local now_ms = exact_floor_ms(now_sec, now_nsec)
    local dialect = tostring(dbtype)

    local cursor_state = decode_cursor(type(input) == "table" and input.cursor or nil)
    local is_final_pass = cursor_state ~= nil and cursor_state.fp == true
    local was_token_or_orphan_continuation = cursor_state ~= nil and cursor_state.p ~= "nonces"
    local nonces: integer = 0
    local nonce_deadline: integer? = nil

    if cursor_state == nil or cursor_state.p == "nonces" then
        local n_del, n_more, n_dl, n_err = prune_handoff_nonces(db, dialect, now_sec, now_ms, BATCH)
        if n_err then
            return { success = false, error = n_err }
        end
        nonces = n_del :: integer
        nonce_deadline = n_dl
        if n_more then
            return {
                success = true,
                deleted = nonces,
                nonces_deleted = nonces,
                sessions_deleted = 0,
                malformed_count = 0,
                needs_continue = true,
                cursor = encode_cursor({ p = "nonces", dl = nonce_deadline }),
                deadline_ms = nonce_deadline,
            }
        end
        cursor_state = nil
    else
        -- Always recompute the live global nonce deadline on continuation calls so
        -- newly inserted earlier-expiring nonces are never missed.
        local fresh_ndl, ndl_err = query_earliest_nonce_deadline(db, dialect, now_ms)
        if ndl_err then
            return { success = false, error = ndl_err }
        end
        nonce_deadline = fresh_ndl
    end

    local tok_deleted: integer = 0
    local sess_deleted: integer = 0
    local malformed: integer = 0
    local next_cursor: table? = nil
    local dl: integer? = min_deadline(nonce_deadline, cursor_state and cursor_state.dl or nil)
    local phase = cursor_state and tostring(cursor_state.p) or "num"

    if phase ~= "orphans" then
        if dialect == sql.type.POSTGRES then
            -- Floor cutoff to exact PostgreSQL microsecond precision (never round forward)
            -- and exclude +/-infinity sentinel timestamps so EXTRACT(EPOCH) never overflows bigint.
            local now_usec = math.floor(now_nsec / 1000) :: integer
            local cutoff_iso = string.format("%s.%06dZ", now:format("2006-01-02T15:04:05"), now_usec)
            local tok_res, tok_err = db:execute([[DELETE FROM kickside_user_auth_tokens WHERE token_key IN (
                SELECT token_key FROM kickside_user_auth_tokens
                WHERE expires_at IS NOT NULL
                  AND expires_at > '-infinity'::timestamp
                  AND expires_at <= ($1::timestamptz AT TIME ZONE 'UTC')
                ORDER BY expires_at LIMIT $2
            ) AND expires_at IS NOT NULL
              AND expires_at > '-infinity'::timestamp
              AND expires_at <= ($1::timestamptz AT TIME ZONE 'UTC')]], { cutoff_iso, BATCH })
            if tok_err then
                return { success = false, error = errors.wrap(tok_err, "failed to prune expired user auth tokens") }
            end
            local cnt, cnt_err = affected_count(tok_res, "user auth token prune")
            if cnt_err then return { success = false, error = cnt_err } end
            tok_deleted = cnt :: integer

            local tok_next, tok_next_err = db:query([[SELECT
                    FLOOR(EXTRACT(EPOCH FROM expires_at))::bigint AS exp_sec,
                    FLOOR((EXTRACT(EPOCH FROM expires_at) - FLOOR(EXTRACT(EPOCH FROM expires_at))) * 1000000000)::bigint AS exp_nsec
                FROM kickside_user_auth_tokens
                WHERE expires_at IS NOT NULL
                  AND expires_at > ($1::timestamptz AT TIME ZONE 'UTC')
                  AND expires_at < 'infinity'::timestamp
                ORDER BY expires_at LIMIT 1]], { cutoff_iso })
            if tok_next_err or type(tok_next) ~= "table" then
                return { success = false, error = errors.wrap(tok_next_err or "no rows", "failed to read next user auth token deadline") }
            end
            if tok_next[1] then
                local exp_sec = tonumber(tok_next[1].exp_sec)
                local exp_nsec = tonumber(tok_next[1].exp_nsec) or 0
                if exp_sec == nil or exp_sec ~= exp_sec or exp_nsec ~= exp_nsec then
                    return { success = false, error = errors.new({ message = "user auth token deadline is invalid",
                        kind = errors.INTERNAL, retryable = false }) }
                end
                if exp_nsec < 0 then exp_nsec = 0 end
                if exp_nsec >= 1000000000 then exp_nsec = 999999999 end
                dl = min_deadline(dl, next_deadline_ms(math.floor(exp_sec) :: integer, math.floor(exp_nsec) :: integer, now_ms))
            end
            if tok_deleted >= BATCH then
                next_cursor = { p = "tokens", dl = dl }
            end
        else
            local sq_state = cursor_state or { p = "num", dl = dl }
            sq_state.dl = dl
            local sq_del, sq_more, sq_dl, sq_mal, sq_next, sq_err =
                step_sqlite_auth_tokens(db, now, now_sec, now_nsec, now_ms, BATCH, sq_state)
            if sq_err then
                return { success = false, error = sq_err }
            end
            tok_deleted = sq_del :: integer
            dl = min_deadline(nonce_deadline, sq_dl)
            malformed = malformed + sq_mal
            if sq_more and sq_next then
                if is_final_pass then sq_next.fp = true end
                next_cursor = sq_next
            end
        end
    end

    if next_cursor == nil and not is_final_pass then
        local orph_state = (phase == "orphans" and cursor_state) or { p = "orphans", dl = dl }
        orph_state.dl = dl
        local o_del, o_more, o_dl, o_mal, o_next, o_err =
            step_orphan_sessions(db, now_sec, now_nsec, now_ms, BATCH, orph_state)
        if o_err then
            return { success = false, error = o_err }
        end
        sess_deleted = o_del :: integer
        dl = min_deadline(nonce_deadline, o_dl)
        malformed = malformed + o_mal
        if o_more and o_next then
            next_cursor = o_next
        end
    end

    -- Refresh global earliest token deadline when finishing a multi-page continuation
    -- so earlier tokens inserted after earlier phases completed are never missed:
    -- PostgreSQL uses an exact O(log N) TIMESTAMPTZ lookup; SQLite runs a bounded one-shot
    -- final token pass (fp=true) through the full cursor state machine to handle arbitrary
    -- malformed future REALs and mixed-offset text windows accurately without looping.
    if was_token_or_orphan_continuation and not is_final_pass and next_cursor == nil then
        if dialect == sql.type.POSTGRES then
            local fresh_tok_dl, fresh_tok_err = query_pg_earliest_token_deadline(db, now_ms)
            if fresh_tok_err then
                return { success = false, error = fresh_tok_err }
            end
            dl = min_deadline(dl, fresh_tok_dl)
        else
            next_cursor = { p = "num", dl = dl, fp = true }
        end
    elseif is_final_pass and next_cursor == nil and dialect ~= sql.type.POSTGRES and phase ~= "num" then
        -- If the final pass paginated into txt_horizon/txt_future across calls, re-check the
        -- numeric partition on the terminal call so an earlier integer token inserted mid-fp is seen.
        local term_num_dl, term_num_err = query_sqlite_terminal_numeric_deadline(db, now_sec, now_ms, BATCH)
        if term_num_err then
            return { success = false, error = term_num_err }
        end
        dl = min_deadline(dl, term_num_dl)
    end
    if dl ~= nil and dl <= now_ms then
        dl = (now_ms + 1) :: integer
    end

    local needs_continue = next_cursor ~= nil
    local encoded_cursor: string? = nil
    if needs_continue and next_cursor ~= nil then
        encoded_cursor = encode_cursor(next_cursor)
    end
    local total_sessions = tok_deleted + sess_deleted
    return {
        success = true,
        deleted = nonces + total_sessions,
        nonces_deleted = nonces,
        sessions_deleted = total_sessions,
        malformed_count = malformed,
        needs_continue = needs_continue,
        cursor = encoded_cursor,
        deadline_ms = dl,
    }
end

return M
