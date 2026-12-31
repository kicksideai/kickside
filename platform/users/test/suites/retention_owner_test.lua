-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local time = require("time")
local uuid = require("uuid")
local funcs = require("funcs")
local security = require("security")
local json = require("json")
local session_index = require("session_index")
local retention_core = require("retention_core")

-- The layout in which the token store writes and compares expires_at on SQLite.
local STORED_TIME = "2006-01-02 15:04:05.999999999-07:00"

local function open_db(id: string?): sql.DB
    local target = id or "app:db"
    local db, err = sql.get(target)
    if err or not db then error("users test database unavailable (" .. target .. "): " .. tostring(err)) end
    return db :: sql.DB
end

-- Initialize the minimal Users retention schema on the isolated SQLite database
-- (with cleanup_interval: 0s token storage so no background cleaner can race).
local function reset_isolated_db(db: sql.DB)
    assert(db:execute("PRAGMA foreign_keys = OFF"))
    assert(db:execute("DROP TRIGGER IF EXISTS trg_test_rewrite_token"))
    assert(db:execute("DROP TRIGGER IF EXISTS trg_test_rewrite_orphan"))
    assert(db:execute("DROP TRIGGER IF EXISTS trg_kickside_user_auth_tokens_delete"))
    assert(db:execute("DROP TABLE IF EXISTS kickside_user_sessions"))
    assert(db:execute("DROP TABLE IF EXISTS kickside_user_auth_tokens"))
    assert(db:execute("DROP TABLE IF EXISTS app_user_handoff_nonces"))
    assert(db:execute("DROP TABLE IF EXISTS app_user_bot_audit"))
    assert(db:execute("DROP TABLE IF EXISTS app_users"))
    assert(db:execute([[CREATE TABLE app_users (
        user_id TEXT PRIMARY KEY,
        email TEXT NOT NULL,
        full_name TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        status TEXT NOT NULL,
        auth_generation INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
    )]]))
    assert(db:execute([[CREATE TABLE app_user_bot_audit (
        audit_id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        actor_id TEXT NOT NULL,
        operation TEXT NOT NULL,
        payload TEXT NOT NULL,
        created_at TEXT NOT NULL
    )]]))
    assert(db:execute([[CREATE TABLE app_user_handoff_nonces (
        nonce TEXT PRIMARY KEY,
        expires_at BIGINT NOT NULL
    )]]))
    assert(db:execute("CREATE INDEX app_user_handoff_nonces_expires_at_idx ON app_user_handoff_nonces (expires_at)"))
    assert(db:execute([[CREATE TABLE kickside_user_auth_tokens (
        token_key TEXT PRIMARY KEY,
        token_value BLOB NOT NULL,
        expires_at INTEGER,
        created_at INTEGER
    )]]))
    assert(db:execute("CREATE INDEX idx_kickside_user_auth_tokens_expires_at ON kickside_user_auth_tokens(expires_at)"))
    assert(db:execute([[CREATE TABLE kickside_user_sessions (
        token_key TEXT PRIMARY KEY REFERENCES kickside_user_auth_tokens(token_key) ON DELETE CASCADE,
        user_id TEXT NOT NULL,
        auth_generation INTEGER NOT NULL,
        created_at TEXT NOT NULL,
        expires_at TEXT
    )]]))
    assert(db:execute([[CREATE TRIGGER trg_kickside_user_auth_tokens_delete
        AFTER DELETE ON kickside_user_auth_tokens
        BEGIN
            DELETE FROM kickside_user_sessions WHERE token_key = OLD.token_key;
        END]]))
    assert(db:execute("PRAGMA foreign_keys = ON"))
end

local function drain_retention(db: sql.DB, max_steps: integer?): (integer, integer, integer?, integer, integer)
    local cap = max_steps or 30
    local cursor: string? = nil
    local total_deleted: integer = 0
    local total_sessions: integer = 0
    local total_malformed: integer = 0
    local last_deadline: integer? = nil
    local steps: integer = 0
    for _ = 1, cap do
        steps = steps + 1
        local res = retention_core.run_in(db, cursor and { cursor = cursor } or {})
        test.is_true(res.success, tostring(res.error))
        total_deleted = total_deleted + math.floor(tonumber(res.deleted) or 0)
        total_sessions = total_sessions + math.floor(tonumber(res.sessions_deleted) or 0)
        total_malformed = total_malformed + math.floor(tonumber(res.malformed_count) or 0)
        last_deadline = res.deadline_ms
        if not res.needs_continue then
            test.is_nil(res.cursor, "terminal pass must not return a cursor")
            return total_deleted, total_sessions, last_deadline, total_malformed, steps
        end
        test.is_true(type(res.cursor) == "string" and res.cursor ~= "", "continuation pass must return a non-empty string cursor")
        cursor = res.cursor
    end
    error("retention did not terminate within " .. tostring(cap) .. " continuation passes")
end

local function count_rows(db: sql.DB, query: string, params: { any }?): integer
    local rows = assert(db:query(query, params or {}))
    return math.floor(tonumber(rows[1].n) :: number) :: integer
end

local function define_tests()
    test.describe("Users retention owner", function()
        test.it("runs end-to-end through kickside.users:retention preserving durable records and live real tokens", function()
            local db = open_db("app:db")
            local now = time.now():utc()
            local now_unix = math.floor(now:unix())
            local past_iso = now:add(-3600 * time.SECOND):format(time.RFC3339)
            local future_iso = now:add(3600 * time.SECOND):format(time.RFC3339)
            local now_iso = now:format(time.RFC3339)
            local past_stored = now:add(-3600 * time.SECOND):format(STORED_TIME)
            local future_stored = now:add(3600 * time.SECOND):format(STORED_TIME)

            local user_id = "ret-user-" .. uuid.v4()
            local email = user_id .. "@example.test"
            local exp_nonce = "nonce-exp-" .. uuid.v4()
            local live_nonce = "nonce-live-" .. uuid.v4()
            local exp_tok = ":tok-exp-" .. uuid.v4()
            local live_tok = ":tok-live-" .. uuid.v4()
            local null_tok = ":tok-null-" .. uuid.v4()
            local empty_tok = ":tok-empty-" .. uuid.v4()
            local mismatched_live_tok = ":tok-mismatch-" .. uuid.v4()
            local inf_tok = ":tok-inf-" .. uuid.v4()
            local ninf_tok = ":tok-ninf-" .. uuid.v4()
            local audit_id = "audit-" .. uuid.v4()
            local real_live_token: string? = nil

            local store, store_err = security.token_store("kickside.users.security:tokens")
            test.is_nil(store_err, tostring(store_err))
            test.not_nil(store)

            local ok, failure = pcall(function()
                assert(db:execute([[INSERT INTO app_users (user_id, email, full_name, password_hash, status, auth_generation, created_at, updated_at)
                    VALUES ($1,$2,'Retention User','hash-placeholder','active',1,$3,$3)]], { user_id, email, now_iso }))
                assert(db:execute([[INSERT INTO app_user_bot_audit (audit_id, user_id, actor_id, operation, payload, created_at)
                    VALUES ($1,$2,$2,'created','{}',$3)]], { audit_id, user_id, past_iso }))
                assert(db:execute("INSERT INTO app_user_handoff_nonces (nonce, expires_at) VALUES ($1,$2)", { exp_nonce, now_unix - 120 }))
                assert(db:execute("INSERT INTO app_user_handoff_nonces (nonce, expires_at) VALUES ($1,$2)", { live_nonce, now_unix + 3600 }))

                local actor = security.new_actor(user_id, { email = email })
                local scope = security.new_scope()
                local minted, mint_err = store:create(actor, scope, { expiration = "2h" })
                test.is_nil(mint_err, tostring(mint_err))
                real_live_token = minted
                assert(session_index.record_minted(minted, user_id, 1, now:add(2 * time.HOUR):format(time.RFC3339)))

                local dialect = tostring(db:type())
                -- The token store's cleaner reclaims an expired token at any time, so its session is written with it.
                local expired = assert(db:begin())
                if dialect == sql.type.POSTGRES then
                    assert(expired:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                        VALUES ($1, decode('746f6b', 'hex'), (NOW() AT TIME ZONE 'UTC') - INTERVAL '1 hour')]], { exp_tok }))
                else
                    assert(expired:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                        VALUES ($1, X'746f6b', $2)]], { exp_tok, past_stored }))
                end
                assert(expired:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                    VALUES ($1,$2,1,$3,$4)]], { exp_tok, user_id, past_iso, past_iso }))
                assert(expired:commit())
                if dialect == sql.type.POSTGRES then
                    assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                        VALUES ($1, decode('746f6b', 'hex'), (NOW() AT TIME ZONE 'UTC') + INTERVAL '1 hour')]], { live_tok }))
                    assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                        VALUES ($1, decode('746f6b', 'hex'), NULL)]], { null_tok }))
                    assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                        VALUES ($1, decode('746f6b', 'hex'), (NOW() AT TIME ZONE 'UTC') + INTERVAL '1 hour')]], { empty_tok }))
                    assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                        VALUES ($1, decode('746f6b', 'hex'), (NOW() AT TIME ZONE 'UTC') + INTERVAL '1 hour')]], { mismatched_live_tok }))
                    assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                        VALUES ($1, decode('746f6b', 'hex'), 'infinity'::timestamp)]], { inf_tok }))
                    assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                        VALUES ($1, decode('746f6b', 'hex'), '-infinity'::timestamp)]], { ninf_tok }))
                else
                    assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                        VALUES ($1, X'746f6b', $2)]], { live_tok, future_stored }))
                    assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                        VALUES ($1, X'746f6b', NULL)]], { null_tok }))
                    assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                        VALUES ($1, X'746f6b', $2)]], { empty_tok, future_stored }))
                    assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                        VALUES ($1, X'746f6b', $2)]], { mismatched_live_tok, future_stored }))
                end
                assert(db:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                    VALUES ($1,$2,1,$3,$4)]], { live_tok, user_id, now_iso, future_iso }))
                assert(db:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                    VALUES ($1,$2,1,$3,NULL)]], { null_tok, user_id, past_iso }))
                assert(db:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                    VALUES ($1,$2,1,$3,'')]], { empty_tok, user_id, past_iso }))
                assert(db:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                    VALUES ($1,$2,1,$3,$4)]], { mismatched_live_tok, user_id, past_iso, past_iso }))
                db:release()
                db = nil :: any

                local lr, lr_err = funcs.new():call("kickside.users:retention", { change = { kind = "lease_released" } })
                test.is_nil(lr_err, tostring(lr_err))
                test.is_true(lr.success)
                test.eq(lr.deleted, 0)
                test.is_nil(lr.cursor)

                -- H1 (v8): lease_released must preserve an unfinished cursor with needs_continue = true.
                local lr_cur, lr_cur_err = funcs.new():call("kickside.users:retention",
                    { change = { kind = "lease_released" }, cursor = '{"p":"num","r":42}' })
                test.is_nil(lr_cur_err, tostring(lr_cur_err))
                test.is_true(lr_cur.success)
                test.eq(lr_cur.deleted, 0)
                test.is_true(lr_cur.needs_continue, "lease_released must keep needs_continue = true for unfinished cursor")
                test.eq(lr_cur.cursor, '{"p":"num","r":42}', "lease_released must return unfinished cursor unchanged")

                local res, call_err = funcs.new():call("kickside.users:retention", {})
                test.is_nil(call_err, tostring(call_err))
                test.is_true(res.success, tostring(res.error))
                -- The core retention tick runs the same owner on this database, so either pass may reclaim the
                -- expired rows; the row counts below hold for both.
                test.is_true((tonumber(res.nonces_deleted) or -1) >= 0 and (tonumber(res.nonces_deleted) or 2) <= 1, "at most the expired handoff nonce")
                test.is_true((tonumber(res.sessions_deleted) or -1) >= 0 and (tonumber(res.sessions_deleted) or 2) <= 1, "at most the expired auth token/session")
                test.eq(tonumber(res.malformed_count), 0, "live real security.token_store token must parse cleanly")
                test.not_nil(res.deadline_ms, "deadline_ms scheduled for remaining live nonce/token")
                test.is_true((res.deadline_ms :: integer) > now_unix * 1000, "deadline_ms must be strictly in the future")
                test.is_true((res.deadline_ms :: integer) <= (now_unix + 3700) * 1000, "deadline_ms must align with +1h remaining expiry")

                local live_actor, _, live_verify_err = store:validate(minted)
                test.is_nil(live_verify_err, tostring(live_verify_err))
                test.not_nil(live_actor, "live real token must remain valid after retention")

                db = open_db("app:db")
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM app_user_handoff_nonces WHERE nonce=$1", { exp_nonce }), 0)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM app_user_handoff_nonces WHERE nonce=$1", { live_nonce }), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=$1", { exp_tok }), 0)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=$1", { exp_tok }), 0)
                if dialect == sql.type.SQLITE then
                    -- The statement of the token store's cleaner, which runs at any time and keeps every live row.
                    assert(db:execute("DELETE FROM kickside_user_auth_tokens WHERE expires_at IS NOT NULL AND expires_at < $1",
                        { time.now():utc():format(STORED_TIME) }))
                end
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=$1", { live_tok }), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=$1", { null_tok }), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=$1", { empty_tok }), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=$1", { mismatched_live_tok }), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM app_users WHERE user_id=$1", { user_id }), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM app_user_bot_audit WHERE audit_id=$1", { audit_id }), 1)
                if dialect == sql.type.POSTGRES then
                    test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=$1", { inf_tok }), 1,
                        "Postgres +infinity sentinel token must be preserved")
                    -- The token store reads -infinity as expired and its own cleaner reclaims that row at any time;
                    -- sessions_deleted above holds the owner to the expired token alone.
                end
                db:release()
                db = nil :: any

                -- Repeat pass must be idempotent on both SQLite and PostgreSQL.
                local res2, call_err2 = funcs.new():call("kickside.users:retention", {})
                test.is_nil(call_err2, tostring(call_err2))
                test.is_true(res2.success, tostring(res2.error))
                test.eq(tonumber(res2.deleted), 0, "repeat pass must delete 0 rows")
                test.is_false(res2.needs_continue, "repeat pass must not request continuation")
                test.eq(tonumber(res2.malformed_count), 0)
                test.not_nil(res2.deadline_ms)

                -- On PostgreSQL, also verify +/-infinity tokens alone (without masking finite rows)
                -- do not overflow EXTRACT(EPOCH)::bigint when queried as the only remaining rows.
                if dialect == sql.type.POSTGRES then
                    if real_live_token then
                        pcall(function() store:revoke(real_live_token) end)
                        real_live_token = nil
                    end
                    db = open_db("app:db")
                    assert(db:execute("DELETE FROM app_user_handoff_nonces WHERE nonce IN ($1,$2)", { exp_nonce, live_nonce }))
                    assert(db:execute("DELETE FROM kickside_user_sessions WHERE user_id=$1", { user_id }))
                    assert(db:execute("DELETE FROM kickside_user_auth_tokens WHERE token_key IN ($1,$2,$3,$4,$5)", { exp_tok, live_tok, null_tok, empty_tok, mismatched_live_tok }))
                    db:release()
                    db = nil :: any
                    local res_inf, inf_err = funcs.new():call("kickside.users:retention", {})
                    test.is_nil(inf_err, tostring(inf_err))
                    test.is_true(res_inf.success, "Postgres +/-infinity alone must not overflow: " .. tostring(res_inf.error))
                    db = open_db("app:db")
                    test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=$1", { inf_tok }), 1)
                    test.eq(tonumber(res_inf.deleted), 0, "the owner deletes neither sentinel")
                    db:release()
                    db = nil :: any
                end
            end)

            if real_live_token then pcall(function() store:revoke(real_live_token) end) end
            pcall(function() store:close() end)
            if db == nil then db = open_db("app:db") end
            db:execute("DELETE FROM app_user_handoff_nonces WHERE nonce IN ($1,$2)", { exp_nonce, live_nonce })
            db:execute("DELETE FROM kickside_user_sessions WHERE user_id=$1", { user_id })
            db:execute("DELETE FROM kickside_user_auth_tokens WHERE token_key IN ($1,$2,$3,$4,$5,$6,$7)", { exp_tok, live_tok, null_tok, empty_tok, mismatched_live_tok, inf_tok, ninf_tok })
            db:execute("DELETE FROM app_user_bot_audit WHERE audit_id=$1", { audit_id })
            db:execute("DELETE FROM app_users WHERE user_id=$1", { user_id })
            db:release()
            if not ok then error(failure) end
        end)

        test.it("prunes real cleanup_interval=0s token_store rows deterministically and handles year-2300, REAL, BLOB, and malformed timestamps", function()
            local db = open_db("app:retention_isolated_db")
            local store, store_err = security.token_store("app:retention_isolated_tokens")
            test.is_nil(store_err, tostring(store_err))
            test.not_nil(store)

            local ok, failure = pcall(function()
                reset_isolated_db(db)
                local now = time.now():utc()
                local now_iso = now:format(time.RFC3339)
                local user_id = "iso-user-" .. uuid.v4()
                local email = user_id .. "@example.test"
                assert(db:execute([[INSERT INTO app_users (user_id, email, full_name, password_hash, status, auth_generation, created_at, updated_at)
                    VALUES ($1,$2,'Isolated User','hash','active',1,$3,$3)]], { user_id, email, now_iso }))

                local actor = security.new_actor(user_id, { email = email })
                local scope = security.new_scope()
                local t_exp = assert(store:create(actor, scope, { expiration = "1h" }))
                local t_live = assert(store:create(actor, scope, { expiration = "2h" }))
                local exp_key = assert(session_index.token_key(t_exp))
                local live_key = assert(session_index.token_key(t_live))

                local real_rows = assert(db:query("SELECT typeof(expires_at) AS tp FROM kickside_user_auth_tokens WHERE token_key=$1", { exp_key }))
                test.eq(tostring(real_rows[1].tp), "text", "Go SQLite token_store persists time.Time as text")
                local go_past = now:add(-2 * time.HOUR):format("2006-01-02 15:04:05") .. ".58340352+00:00"
                assert(db:execute("UPDATE kickside_user_auth_tokens SET expires_at=$1 WHERE token_key=$2", { go_past, exp_key }))
                assert(db:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                    VALUES ($1,$2,1,$3,$4)]], { exp_key, user_id, now_iso, now:add(-2 * time.HOUR):format(time.RFC3339) }))
                assert(db:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                    VALUES ($1,$2,1,$3,$4)]], { live_key, user_id, now_iso, now:add(2 * time.HOUR):format(time.RFC3339) }))

                -- Sleep 350ms to prove NO background cleaner touches the isolated table.
                time.sleep("350ms")
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=$1", { exp_key }), 1)

                local tz_fut = now:add(-2 * time.HOUR):format("2006-01-02 15:04:05") .. ".123456-05:00" -- +3h UTC
                local tz_past = now:add(2 * time.HOUR):format("2006-01-02 15:04:05") .. ".123456+05:00" -- -3h UTC
                local exp_int = math.floor(now:unix()) - 300
                local exp_real = math.floor(now:unix()) - 100.5
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':k-y2300-txt', X'01', '2300-01-01 00:00:00+00:00', 0)"))
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':k-y2300-int', X'01', 10413792000, 0)"))
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':k-low-int', X'01', -62135596801, 0)"))
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':k-exp-real', X'01', $1, 0)", { exp_real }))
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':k-bad-off', X'01', '2001-01-01T00:00:00+24:00', 0)"))
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':k-empty', X'01', '', 0)"))
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':k-not-ts', X'01', 'not-a-timestamp', 0)"))
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':k-exp-int', X'01', $1, 0)", { exp_int }))
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':k-tz-fut', X'01', $1, 0)", { tz_fut }))
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':k-tz-past', X'01', $1, 0)", { tz_past }))

                local now_ms = math.floor(time.now():utc():unix()) * 1000
                local _, sess_del, dl, malformed, _ = drain_retention(db)
                test.eq(sess_del, 3, "must prune real expired token + expired int + UTC-past +05:00 token")
                test.eq(malformed, 5, "must count low-int, exp-real, +24:00, empty, and not-a-timestamp once each")
                test.not_nil(dl)
                test.is_true((dl :: integer) > now_ms and (dl :: integer) <= now_ms + 7300 * 1000)

                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=$1", { exp_key }), 0)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=$1", { exp_key }), 0)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=$1", { live_key }), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=':k-y2300-txt'"), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=':k-y2300-int'"), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=':k-low-int'"), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=':k-exp-real'"), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=':k-bad-off'"), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=':k-empty'"), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=':k-not-ts'"), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=':k-tz-fut'"), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=':k-tz-past'"), 0)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=':k-exp-int'"), 0)

                local exp_actor, _, exp_err = store:validate(t_exp)
                test.is_nil(exp_actor)
                test.not_nil(exp_err)
                local live_actor, _, live_err = store:validate(t_live)
                test.is_nil(live_err, tostring(live_err))
                test.not_nil(live_actor)

                -- H2: Malformed REAL immediately before valid future integer must NOT suppress valid integer deadline.
                reset_isolated_db(db)
                local fut_sec = math.floor(now:unix()) + 7200
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':real-fut', X'01', $1, 0)", { fut_sec - 0.5 }))
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':int-fut', X'01', $1, 0)", { fut_sec }))
                local _, del_r, dl_r, mal_r, _ = drain_retention(db)
                test.eq(del_r, 0)
                test.eq(mal_r, 1)
                test.eq(dl_r, fut_sec * 1000, "malformed REAL must not suppress valid future integer deadline")

                -- H1 (v4): 505 infinite (+Inf = 1e999) and 5 negative-infinite (-Inf = -1e999) REALs
                -- must encode non-finite cursor bounds without JSON null loop and terminate cleanly.
                reset_isolated_db(db)
                local tx_inf = assert(db:begin())
                for i = 1, 5 do
                    assert(tx_inf:execute("INSERT INTO kickside_user_auth_tokens VALUES ($1, X'01', -1e999, 0)",
                        { string.format(":ninf-%04d", i) }))
                end
                for i = 1, 505 do
                    assert(tx_inf:execute("INSERT INTO kickside_user_auth_tokens VALUES ($1, X'01', 1e999, 0)",
                        { string.format(":pinf-%04d", i) }))
                end
                assert(tx_inf:commit())
                local _, del_inf, dl_inf, mal_inf, steps_inf = drain_retention(db, 10)
                test.eq(del_inf, 0)
                test.is_nil(dl_inf)
                test.eq(mal_inf, 510, "all 510 +/-Inf REAL rows must be counted and terminate cleanly")
                test.is_true(steps_inf >= 2)

                -- H2 (v4): Frozen numeric cutoff across continuation: 505 expired REALs + 1 integer
                -- expiring during continuation must never drop the integer deadline or leave it unscheduled.
                reset_isolated_db(db)
                local tx_mv = assert(db:begin())
                local mv_now = math.floor(time.now():utc():unix())
                local mv_real = mv_now - 500.5
                local mv_int = mv_now + 2
                for i = 1, 505 do
                    assert(tx_mv:execute("INSERT INTO kickside_user_auth_tokens VALUES ($1, X'01', $2, 0)",
                        { string.format(":mv-real-%04d", i), mv_real }))
                end
                assert(tx_mv:execute("INSERT INTO kickside_user_auth_tokens VALUES (':mv-int', X'01', $1, 0)", { mv_int }))
                assert(tx_mv:commit())
                local mv_p1 = retention_core.run_in(db, {})
                test.is_true(mv_p1.success and mv_p1.needs_continue)
                test.not_nil(mv_p1.cursor)
                local mv_cur = assert(json.decode(mv_p1.cursor :: string))
                test.is_true((mv_cur.ns :: integer) < mv_int,
                    "mv-int must be strictly after pass 1 frozen numeric cutoff")
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=':mv-int'"), 1,
                    "mv-int must still be live after pass 1")
                for _ = 1, 50 do
                    if math.floor(time.now():utc():unix()) >= mv_int then break end
                    time.sleep("100ms")
                end
                test.is_true(math.floor(time.now():utc():unix()) >= mv_int,
                    "wall clock must cross mv-int before pass 2")
                local before_p2_ms = math.floor(time.now():utc():unix_nano() / 1000000)
                local mv_p2 = retention_core.run_in(db, { cursor = mv_p1.cursor })
                local after_p2_ms = math.floor(time.now():utc():unix_nano() / 1000000)
                test.is_true(mv_p2.success)
                test.not_nil(mv_p2.deadline_ms, "integer crossing wall clock during numeric continuation must remain scheduled")
                test.is_true((mv_p2.deadline_ms :: integer) >= before_p2_ms + 1,
                    "rescheduled deadline must be strictly in the future (now_ms + 1)")
                test.is_true((mv_p2.deadline_ms :: integer) <= after_p2_ms + 1,
                    "rescheduled deadline must be exact now_ms + 1, not late")

                -- H2 (v8): Backward clock jump / future state.ns cursor must NEVER delete live integer tokens.
                reset_isolated_db(db)
                local bc_now = math.floor(time.now():utc():unix())
                local bc_live = bc_now + 1800
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':bc-live', X'01', $1, 0)", { bc_live }))
                local future_cursor = assert(json.encode({ p = "num", ns = bc_now + 3600 }))
                local bc_res = retention_core.run_in(db, { cursor = future_cursor })
                test.is_true(bc_res.success)
                test.eq(tonumber(bc_res.deleted), 0, "future cursor.ns must never delete live integer token")
                test.eq(bc_res.deadline_ms, bc_live * 1000, "live integer token deadline must be preserved")
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=':bc-live'"), 1)

                -- M2 + L4 (v10): Malformed TEXT, -Inf, expired fractional REAL, and future fractional REAL
                -- in SQLite app_user_handoff_nonces.expires_at must be preserved (never deleted or producing
                -- premature deadlines) on BOTH initial pass AND continuation (SQLITE_NONCE_EARLIEST_SQL).
                reset_isolated_db(db)
                local mn_now = math.floor(time.now():utc():unix())
                assert(db:execute("INSERT INTO app_user_handoff_nonces (nonce, expires_at) VALUES ('bad-text', 'broken')"))
                assert(db:execute("INSERT INTO app_user_handoff_nonces (nonce, expires_at) VALUES ('bad-blob', X'0102')"))
                assert(db:execute("INSERT INTO app_user_handoff_nonces (nonce, expires_at) VALUES ('bad-ninf', -1e999)"))
                assert(db:execute("INSERT INTO app_user_handoff_nonces (nonce, expires_at) VALUES ('bad-past-real', $1)", { mn_now - 60.5 }))
                assert(db:execute("INSERT INTO app_user_handoff_nonces (nonce, expires_at) VALUES ('bad-fut-real', $1)", { mn_now + 10.5 }))
                local mn_valid_fut = mn_now + 3600
                assert(db:execute("INSERT INTO app_user_handoff_nonces (nonce, expires_at) VALUES ('good-fut-int', $1)", { mn_valid_fut }))
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':mn-exp', X'01', $1, 0)", { mn_now - 60 }))
                local mn_res = retention_core.run_in(db, {})
                test.is_true(mn_res.success, "malformed nonces must not fail retention: " .. tostring(mn_res.error))
                test.eq(tonumber(mn_res.nonces_deleted), 0, "malformed -Inf, BLOB, and fractional REAL nonces must not be deleted")
                test.eq(tonumber(mn_res.sessions_deleted), 1, "expired auth token must still be pruned despite malformed nonces")
                test.eq(mn_res.deadline_ms, mn_valid_fut * 1000, "future fractional REAL must not produce premature nonce deadline")
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM app_user_handoff_nonces"), 6,
                    "all 5 malformed nonces + 1 valid future integer nonce must remain")
                -- Also exercise SQLITE_NONCE_EARLIEST_SQL via real continuation cursor.
                local mn_tx = assert(db:begin())
                for i = 1, 505 do
                    assert(mn_tx:execute("INSERT INTO kickside_user_auth_tokens VALUES ($1, X'01', $2, 0)",
                        { string.format(":mn-real-%04d", i), mn_now - 20.5 }))
                end
                assert(mn_tx:commit())
                local mn_p1 = retention_core.run_in(db, {})
                test.is_true(mn_p1.success and mn_p1.needs_continue)
                local mn_p2 = retention_core.run_in(db, { cursor = mn_p1.cursor })
                test.is_true(mn_p2.success, "continuation SQLITE_NONCE_EARLIEST_SQL must handle malformed nonces cleanly")
                test.eq(mn_p2.deadline_ms, mn_valid_fut * 1000,
                    "continuation SQLITE_NONCE_EARLIEST_SQL must skip malformed nonces and return valid integer deadline")

                -- M3 + M1 (v9): Real multi-page token & orphan pagination (no fabricated cursor!):
                -- (a) earlier nonce inserted during token pagination governs global deadline_ms;
                -- (b) during REAL orphan pagination, newly inserted earlier integer token behind 505
                --     malformed future REALs AND mixed-offset text token (+14:00 earlier than -12:00)
                --     are both discovered by the bounded one-shot final verification pass.
                reset_isolated_db(db)
                local m3_now_t = time.now():utc()
                local m3_now = math.floor(m3_now_t:unix())
                local m3_now_iso = m3_now_t:format(time.RFC3339)
                local m3_orph_fut = m3_now_t:add(5 * time.HOUR):format(time.RFC3339)
                assert(db:execute("PRAGMA foreign_keys = OFF"))
                local m3_tx = assert(db:begin())
                for i = 1, 505 do
                    assert(m3_tx:execute("INSERT INTO kickside_user_auth_tokens VALUES ($1, X'01', $2, 0)",
                        { string.format(":m3-real-%04d", i), m3_now - 100.5 }))
                end
                assert(m3_tx:execute("INSERT INTO kickside_user_auth_tokens VALUES (':m3-late', X'01', $1, 0)", { m3_now + 7200 }))
                for i = 1, 505 do
                    assert(m3_tx:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                        VALUES ($1, 'u1', 1, $2, $3)]], { string.format(":m3-orph-%04d", i), m3_now_iso, m3_orph_fut }))
                end
                assert(m3_tx:commit())
                assert(db:execute("PRAGMA foreign_keys = ON"))

                local m3_p1 = retention_core.run_in(db, {})
                test.is_true(m3_p1.success and m3_p1.needs_continue)
                -- Insert an earlier nonce AFTER pass 1 already finished the nonces phase.
                local m3_early_nonce = m3_now + 900
                assert(db:execute("INSERT INTO app_user_handoff_nonces (nonce, expires_at) VALUES ('m3-early-nonce', $1)", { m3_early_nonce }))
                -- Advance via REAL cursors until we are genuinely inside the orphans phase.
                local m3_cur: string? = m3_p1.cursor
                local entered_orphans = false
                local m3_step: any = nil
                for _ = 1, 10 do
                    m3_step = retention_core.run_in(db, { cursor = m3_cur })
                    test.is_true(m3_step.success)
                    test.eq(m3_step.deadline_ms, m3_early_nonce * 1000,
                        "earlier nonce inserted during continuation must govern deadline_ms")
                    m3_cur = m3_step.cursor
                    if m3_cur ~= nil then
                        local dec = assert(json.decode(m3_cur))
                        if dec.p == "orphans" then
                            entered_orphans = true
                            break
                        end
                    else
                        break
                    end
                end
                test.is_true(entered_orphans, "must enter real orphans continuation phase without fabricating cursor")

                -- While genuinely mid-orphan pagination, insert 505 malformed future REALs shadowing
                -- an earlier integer token (m3_now + 400) and drain real cursors to completion.
                local m3_tx2 = assert(db:begin())
                for i = 1, 505 do
                    assert(m3_tx2:execute("INSERT INTO kickside_user_auth_tokens VALUES ($1, X'01', $2, 0)",
                        { string.format(":m3-freal-%04d", i), m3_now + 100.5 }))
                end
                assert(m3_tx2:execute("INSERT INTO kickside_user_auth_tokens VALUES (':m3-early-int', X'01', $1, 0)", { m3_now + 400 }))
                assert(m3_tx2:commit())

                local final_m3a: any = nil
                local extra_steps_a = 0
                for _ = 1, 20 do
                    extra_steps_a = extra_steps_a + 1
                    final_m3a = retention_core.run_in(db, { cursor = m3_cur })
                    test.is_true(final_m3a.success)
                    if not final_m3a.needs_continue then break end
                    m3_cur = final_m3a.cursor
                end
                test.is_false(final_m3a.needs_continue, "real continuation + final verification pass must terminate cleanly")
                test.eq(final_m3a.deadline_ms, (m3_now + 400) * 1000,
                    "final verification pass must paginate past 505 malformed future REALs to discover earlier integer token")
                test.is_true(extra_steps_a >= 3, "bounded final verification pass must paginate past 505 malformed future REALs")

                -- Now start a second real continuation into orphans (505 future orphans still present)
                -- and insert mixed-offset future text tokens where +14:00 (m3_now + 200) sorts AFTER -12:00 (m3_now + 600).
                local m3b_cur: string? = nil
                local entered_orphans_b = false
                for _ = 1, 15 do
                    local st = retention_core.run_in(db, { cursor = m3b_cur })
                    test.is_true(st.success)
                    m3b_cur = st.cursor
                    if m3b_cur ~= nil then
                        local dec = assert(json.decode(m3b_cur))
                        if dec.p == "orphans" then
                            entered_orphans_b = true
                            break
                        end
                    else
                        break
                    end
                end
                test.is_true(entered_orphans_b, "must enter real orphans continuation phase for mixed-offset test")
                local m3_minus12 = m3_now_t:add(600 * time.SECOND):add(-12 * time.HOUR):format("2006-01-02T15:04:05") .. "-12:00"
                local m3_plus14_sec = m3_now + 200
                local m3_plus14 = m3_now_t:add(200 * time.SECOND):add(14 * time.HOUR):format("2006-01-02T15:04:05") .. "+14:00"
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':m3-minus12', X'01', $1, 0)", { m3_minus12 }))
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':m3-plus14', X'01', $1, 0)", { m3_plus14 }))

                local final_m3b: any = nil
                for _ = 1, 20 do
                    final_m3b = retention_core.run_in(db, { cursor = m3b_cur })
                    test.is_true(final_m3b.success)
                    if not final_m3b.needs_continue then break end
                    m3b_cur = final_m3b.cursor
                end
                test.is_false(final_m3b.needs_continue, "mixed-offset final verification pass must terminate cleanly")
                test.eq(final_m3b.deadline_ms, m3_plus14_sec * 1000,
                    "earlier mixed-offset (+14:00) token inserted during real orphan pagination must govern final global deadline_ms")

                -- M1 + L5 (v10): Earlier integer token inserted AFTER final verification pass (fp=true)
                -- has already advanced into paginated txt_horizon must be seen on the terminal call.
                reset_isolated_db(db)
                local fp_now_t = time.now():utc()
                local fp_now = math.floor(fp_now_t:unix())
                local fp_now_iso = fp_now_t:format(time.RFC3339)
                assert(db:execute("PRAGMA foreign_keys = OFF"))
                local fp_tx = assert(db:begin())
                for i = 1, 505 do
                    local ts = fp_now_t:add((7200 + i) * time.SECOND):format("2006-01-02 15:04:05+00:00")
                    assert(fp_tx:execute("INSERT INTO kickside_user_auth_tokens VALUES ($1, X'01', $2, 0)",
                        { string.format(":fp-txt-%04d", i), ts }))
                end
                for i = 1, 505 do
                    assert(fp_tx:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                        VALUES ($1, 'u1', 1, $2, $3)]], { string.format(":fp-orph-%04d", i), fp_now_iso, fp_now_t:add(5 * time.HOUR):format(time.RFC3339) }))
                end
                assert(fp_tx:commit())
                assert(db:execute("PRAGMA foreign_keys = ON"))
                local fp_cur: string? = nil
                local entered_fp_txt = false
                for _ = 1, 20 do
                    local st = retention_core.run_in(db, { cursor = fp_cur })
                    test.is_true(st.success)
                    fp_cur = st.cursor
                    if fp_cur ~= nil then
                        local dec = assert(json.decode(fp_cur))
                        if dec.fp == true and dec.p == "txt_horizon" then
                            entered_fp_txt = true
                            break
                        end
                    else
                        break
                    end
                end
                test.is_true(entered_fp_txt, "must genuinely enter paginated txt_horizon inside fp=true")
                local fp_early_int = fp_now + 120
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':fp-late-arriving-int', X'01', $1, 0)", { fp_early_int }))
                local fp_final: any = nil
                for _ = 1, 10 do
                    fp_final = retention_core.run_in(db, { cursor = fp_cur })
                    test.is_true(fp_final.success)
                    if not fp_final.needs_continue then break end
                    fp_cur = fp_final.cursor
                end
                test.is_false(fp_final.needs_continue)
                test.eq(fp_final.deadline_ms, fp_early_int * 1000,
                    "earlier integer token inserted mid-fp txt_horizon pagination must govern terminal deadline_ms")

                -- H1 (v7): Concurrent rewrite from expired TEXT to expired INTEGER during txt_horizon
                -- must restart at the numeric phase so the rewritten expired INTEGER token is pruned.
                reset_isolated_db(db)
                local exp_t1 = now:add(-7200 * time.SECOND):format("2006-01-02 15:04:05+00:00")
                local exp_t2 = now:add(-3600 * time.SECOND):format("2006-01-02 15:04:05+00:00")
                local exp_int_rewritten = math.floor(now:unix()) - 1800
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':txt-to-int-a', X'01', $1, 0)", { exp_t1 }))
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':txt-to-int-b', X'01', $1, 0)", { exp_t2 }))
                assert(db:execute(string.format([[CREATE TRIGGER trg_test_rewrite_token
                    AFTER DELETE ON kickside_user_auth_tokens
                    WHEN OLD.token_key = ':txt-to-int-a'
                    BEGIN
                        UPDATE kickside_user_auth_tokens SET expires_at = %d WHERE token_key = ':txt-to-int-b';
                    END]], exp_int_rewritten)))
                local _, del_ti, dl_ti, mal_ti, _ = drain_retention(db, 10)
                test.eq(del_ti, 2, "both original TEXT token and rewritten expired INTEGER token must be deleted")
                test.is_nil(dl_ti)
                test.eq(mal_ti, 0)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens"), 0,
                    "zero expired tokens may survive TEXT->INTEGER rewrite during txt_horizon")

                -- M1 + L6 (v10): Explain the actual exported production SQLite nonce SQL queries (prune + next + earliest)
                -- and verify every plan row uses the index with zero TEMP B-TREE.
                local nonce_queries = {
                    { sql = retention_core.SQLITE_NONCE_PRUNE_SELECT_SQL, params = { 123, 500 }, name = "SQLITE_NONCE_PRUNE_SELECT_SQL" },
                    { sql = retention_core.SQLITE_NONCE_NEXT_DEADLINE_SQL, params = { 123 }, name = "SQLITE_NONCE_NEXT_DEADLINE_SQL" },
                    { sql = retention_core.SQLITE_NONCE_EARLIEST_SQL, params = {}, name = "SQLITE_NONCE_EARLIEST_SQL" },
                }
                for _, nq in ipairs(nonce_queries) do
                    local nplan = assert(db:query("EXPLAIN QUERY PLAN " .. nq.sql, nq.params))
                    local used_idx = false
                    for _, pr in ipairs(nplan) do
                        local d = tostring(pr.detail)
                        test.is_true(d:find("TEMP B-TREE", 1, true) == nil, nq.name .. " must not use TEMP B-TREE: " .. d)
                        if d:find("app_user_handoff_nonces_expires_at_idx", 1, true) ~= nil then
                            used_idx = true
                        end
                    end
                    test.is_true(used_idx, nq.name .. " must use app_user_handoff_nonces_expires_at_idx")
                end

                -- H1 + M2 (v4): 505 BLOB expirations (X'61') + O(log N) BLOB index seek plan
                reset_isolated_db(db)
                local tx_b = assert(db:begin())
                for i = 1, 505 do
                    assert(tx_b:execute("INSERT INTO kickside_user_auth_tokens VALUES ($1, X'01', X'61', 0)",
                        { string.format(":blob-%04d", i) }))
                end
                assert(tx_b:commit())
                local _, del_b, dl_b, mal_b, steps_b = drain_retention(db, 10)
                test.eq(del_b, 0)
                test.is_nil(dl_b)
                test.eq(mal_b, 505, "all 505 BLOB expirations must be counted and terminate cleanly")
                test.is_true(steps_b >= 2)
                local blob_eq_plan = assert(db:query("EXPLAIN QUERY PLAN SELECT rowid, token_key FROM kickside_user_auth_tokens WHERE expires_at = X'61' AND rowid > 500 ORDER BY rowid LIMIT 500"))
                test.is_true(tostring(blob_eq_plan[1].detail):find("expires_at=? AND rowid>?", 1, true) ~= nil,
                    "blob equal-key tail must seek via index: " .. tostring(blob_eq_plan[1].detail))

                -- L1: Single malformed non-ISO row alone must report malformed_count == 1.
                reset_isolated_db(db)
                assert(db:execute("INSERT INTO kickside_user_auth_tokens VALUES (':only-bad', X'01', 'not-a-timestamp', 0)"))
                local _, del_alone, dl_alone, mal_alone, _ = drain_retention(db)
                test.eq(del_alone, 0)
                test.is_nil(dl_alone)
                test.eq(mal_alone, 1)
            end)

            pcall(function() store:close() end)
            db:release()
            if not ok then error(failure) end
        end)

        test.it("advances cursor across multi-page continuations, 550 malformed future rows, mixed-offset windows, full-page zero-delete races, and O(log N) seeks", function()
            local db = open_db("app:retention_isolated_db")
            local ok, failure = pcall(function()
                local now = time.now():utc()

                -- 1. H1: 600 future horizon rows followed by an expired UTC-past +05:00 token
                reset_isolated_db(db)
                local fut_horiz = now:add(1 * time.HOUR):format("2006-01-02 15:04:05") .. "+00:00"
                local past_plus5 = now:add(2 * time.HOUR):format("2006-01-02 15:04:05") .. "+05:00"
                local tx = assert(db:begin())
                for i = 1, 600 do
                    assert(tx:execute("INSERT INTO kickside_user_auth_tokens VALUES ($1, X'01', $2, 0)",
                        { string.format(":aa-fut-%04d", i), fut_horiz }))
                end
                assert(tx:execute("INSERT INTO kickside_user_auth_tokens VALUES (':zz-exp-plus5', X'01', $1, 0)", { past_plus5 }))
                assert(tx:commit())

                local _, del1, _, _, steps1 = drain_retention(db)
                test.is_true(steps1 >= 2)
                test.eq(del1, 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=':zz-exp-plus5'"), 0)

                -- 2. H2 + M1 + L1 (dynamic future dates, >500 malformed future rows + 505 mixed-offset rows)
                reset_isolated_db(db)
                local base_future = time.unix(math.floor(now:unix()) + 3 * 365 * 24 * 3600, 0):utc()
                local base_sec = math.floor(base_future:unix()) :: integer
                local base_year = tonumber(base_future:format("2006")) :: integer
                local mal_prefix = string.format("%04d-bad-", base_year - 1)
                local ts_00 = base_future:format("2006-01-02T15:04:05") .. "Z"
                local ts_01 = base_future:add(1 * time.HOUR):format("2006-01-02T15:04:05") .. "Z"
                -- Wall clock +2h with +05:00 offset => UTC instant = base_sec - 3h!
                local ts_early_tz = base_future:add(2 * time.HOUR):format("2006-01-02T15:04:05") .. "+05:00"
                local expected_early_ms = (base_sec - 3 * 3600) * 1000

                local tx2 = assert(db:begin())
                for i = 1, 550 do
                    assert(tx2:execute("INSERT INTO kickside_user_auth_tokens VALUES ($1, X'01', $2, 0)",
                        { string.format(":mal-fut-%04d", i), mal_prefix .. string.format("%04d", i) }))
                end
                assert(tx2:execute("INSERT INTO kickside_user_auth_tokens VALUES (':f-000', X'01', $1, 0)", { ts_00 }))
                for i = 1, 505 do
                    assert(tx2:execute("INSERT INTO kickside_user_auth_tokens VALUES ($1, X'01', $2, 0)",
                        { string.format(":f-%04d", i), ts_01 }))
                end
                assert(tx2:execute("INSERT INTO kickside_user_auth_tokens VALUES (':f-early-tz', X'01', $1, 0)", { ts_early_tz }))
                assert(tx2:commit())

                local _, del2, dl2, mal2, steps2 = drain_retention(db)
                test.eq(del2, 0)
                test.eq(mal2, 550, "all 550 malformed future rows across continuation boundary must be counted")
                test.is_true(steps2 >= 3)
                test.eq(dl2, expected_early_ms, "mixed-offset minimum UTC deadline must be exact")

                -- 3. M1 (full-page 500-row zero-delete reconciliation via trigger):
                --    Deleting row #1 rewrites row #10 to an earlier expired timestamp BEFORE row #10's
                --    guarded DELETE executes, causing row #10's guarded DELETE to return 0 rows on a full
                --    500-row page. Persisted state.rc must restart txt_horizon and delete row #10!
                reset_isolated_db(db)
                local exp_a = now:add(-2 * time.HOUR):format("2006-01-02 15:04:05") .. "+00:00"
                local exp_b = now:add(-3 * time.HOUR):format("2006-01-02 15:04:05") .. "+00:00"
                local tx_rc = assert(db:begin())
                for i = 1, 500 do
                    assert(tx_rc:execute("INSERT INTO kickside_user_auth_tokens VALUES ($1, X'01', $2, 0)",
                        { string.format(":rc-%04d", i), exp_a }))
                end
                assert(tx_rc:commit())
                assert(db:execute([[CREATE TRIGGER trg_test_rewrite_token
                    AFTER DELETE ON kickside_user_auth_tokens
                    WHEN OLD.token_key = ':rc-0001'
                    BEGIN
                        UPDATE kickside_user_auth_tokens SET expires_at = ']] .. exp_b .. [[' WHERE token_key = ':rc-0010';
                    END]]))

                local _, del_rc, _, _, steps_rc = drain_retention(db)
                assert(db:execute("DROP TRIGGER IF EXISTS trg_test_rewrite_token"))
                test.eq(del_rc, 500, "full-page zero-delete reconciliation must retry and prune all 500 expired rows")
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_auth_tokens"), 0)
                test.is_true(steps_rc >= 2)

                -- 4. M2 + L2: Bounded orphan candidate pagination across 505 linked sessions + strict RFC3339
                reset_isolated_db(db)
                local now_iso = now:format(time.RFC3339)
                local future_iso = now:add(2 * time.HOUR):format(time.RFC3339)
                local past_iso = now:add(-2 * time.HOUR):format(time.RFC3339)
                local space_past = now:add(-2 * time.HOUR):format("2006-01-02 15:04:05") .. "+00:00"
                assert(db:execute("PRAGMA foreign_keys = OFF"))
                local tx3 = assert(db:begin())
                assert(tx3:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                    VALUES (':00-space-orphan', 'u1', 1, $1, $2)]], { now_iso, space_past }))
                for i = 1, 505 do
                    local k = string.format(":aa-linked-%04d", i)
                    assert(tx3:execute("INSERT INTO kickside_user_auth_tokens VALUES ($1, X'01', $2, 0)", { k, fut_horiz }))
                    assert(tx3:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                        VALUES ($1, 'u1', 1, $2, $3)]], { k, now_iso, future_iso }))
                end
                assert(tx3:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                    VALUES (':zz-orph-exp', 'u1', 1, $1, $2)]], { now_iso, past_iso }))
                assert(tx3:commit())
                assert(db:execute("PRAGMA foreign_keys = ON"))

                local _, del3, dl3, mal3, steps3 = drain_retention(db)
                test.eq(del3, 1, "expired orphan behind 505 linked sessions must be pruned across bounded candidate pages")
                test.eq(mal3, 1, "space-separated orphan timestamp must be rejected under strict RFC3339")
                test.not_nil(dl3)
                test.is_true(steps3 >= 3)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=':00-space-orphan'"), 1)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=':zz-orph-exp'"), 0)

                -- 4b. M4 (v8): Pagination past 505 future-dated UNLINKED orphans + opposite RFC3339 timezone offsets
                reset_isolated_db(db)
                assert(db:execute("PRAGMA foreign_keys = OFF"))
                local tx3b = assert(db:begin())
                local orph_future_plus14 = now:add((3 + 14) * time.HOUR):format("2006-01-02T15:04:05") .. "+14:00"
                local orph_future_minus12_sec = math.floor(now:add(2 * time.HOUR):unix())
                local orph_future_minus12 = now:add((2 - 12) * time.HOUR):format("2006-01-02T15:04:05") .. "-12:00"
                local orph_exp_plus14 = now:add((-1 + 14) * time.HOUR):format("2006-01-02T15:04:05") .. "+14:00"
                for i = 1, 505 do
                    assert(tx3b:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                        VALUES ($1, 'u1', 1, $2, $3)]], { string.format(":aa-fut-orph-%04d", i), now_iso, orph_future_plus14 }))
                end
                assert(tx3b:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                    VALUES (':mm-fut-minus12', 'u1', 1, $1, $2)]], { now_iso, orph_future_minus12 }))
                assert(tx3b:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                    VALUES (':zz-exp-plus14', 'u1', 1, $1, $2)]], { now_iso, orph_exp_plus14 }))
                assert(tx3b:commit())
                assert(db:execute("PRAGMA foreign_keys = ON"))

                local _, del3b, dl3b, mal3b, steps3b = drain_retention(db)
                test.eq(del3b, 1, "expired +14:00 orphan behind 505 future-dated unlinked orphans must be pruned")
                test.eq(mal3b, 0)
                test.eq(dl3b, orph_future_minus12_sec * 1000, "earliest future orphan across opposite RFC3339 offsets must win")
                test.is_true(steps3b >= 2)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=':zz-exp-plus14'"), 0)
                test.eq(count_rows(db, "SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=':mm-fut-minus12'"), 1)

                -- 5. H3: Verify true O(log N) SQLite index seeks including equal-key (expires_at=? AND rowid>?) tail seek
                local eq_plan = assert(db:query("EXPLAIN QUERY PLAN SELECT rowid, token_key FROM kickside_user_auth_tokens WHERE expires_at = '2030-01-01 00:00:00+00:00' AND rowid > 500 ORDER BY rowid LIMIT 500"))
                local eq_detail = tostring(eq_plan[1].detail)
                test.is_true(eq_detail:find("expires_at=? AND rowid>?", 1, true) ~= nil,
                    "equal-key tail must seek directly on (expires_at=? AND rowid>?), got: " .. eq_detail)
                local gt_plan = assert(db:query("EXPLAIN QUERY PLAN SELECT rowid, token_key FROM kickside_user_auth_tokens WHERE expires_at > '2030-01-01 00:00:00+00:00' AND expires_at <= '9999-12-31T23:59:59Z' ORDER BY expires_at, rowid LIMIT 500"))
                local gt_detail = tostring(gt_plan[1].detail)
                test.is_true(gt_detail:find("USING INDEX idx_kickside_user_auth_tokens_expires_at", 1, true) ~= nil,
                    "range seek must use idx_kickside_user_auth_tokens_expires_at, got: " .. gt_detail)
                for _, p in ipairs({ eq_plan, gt_plan }) do
                    for _, pr in ipairs(p) do
                        local d = tostring(pr.detail)
                        test.is_nil(d:find("SCAN ", 1, true), "must not full-scan: " .. d)
                        test.is_nil(d:find("TEMP B-TREE", 1, true), "must not temp-sort: " .. d)
                    end
                end
            end)

            db:release()
            if not ok then error(failure) end
        end)
    end)
end

return { run = test.run_cases(define_tests) }
