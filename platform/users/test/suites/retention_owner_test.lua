-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local time = require("time")
local uuid = require("uuid")
local funcs = require("funcs")

local function open_db(): sql.DB
    local db, err = sql.get("app:db")
    if err or not db then error("users test database unavailable: " .. tostring(err)) end
    return db :: sql.DB
end

local function define_tests()
    test.describe("Users retention owner", function()
        test.it("prunes expired handoff nonces and expired sessions while preserving active sessions, users, and bot audit", function()
            local db = open_db()
            local now = time.now():utc()
            local now_unix = math.floor(now:unix())
            local past_iso = now:add(-3600 * time.SECOND):format(time.RFC3339)
            local future_iso = now:add(3600 * time.SECOND):format(time.RFC3339)
            local now_iso = now:format(time.RFC3339)

            local user_id = "ret-user-" .. uuid.v4()
            local email = user_id .. "@example.test"
            local exp_nonce = "nonce-exp-" .. uuid.v4()
            local live_nonce = "nonce-live-" .. uuid.v4()
            local exp_tok = ":tok-exp-" .. uuid.v4()
            local live_tok = ":tok-live-" .. uuid.v4()
            local null_tok = ":tok-null-" .. uuid.v4()
            local empty_tok = ":tok-empty-" .. uuid.v4()
            local mismatched_live_tok = ":tok-mismatch-" .. uuid.v4()
            local audit_id = "audit-" .. uuid.v4()

            assert(db:execute([[INSERT INTO app_users (user_id, email, full_name, password_hash, status, auth_generation, created_at, updated_at)
                VALUES ($1,$2,'Retention User','hash-placeholder','active',1,$3,$3)]], { user_id, email, now_iso }))
            assert(db:execute([[INSERT INTO app_user_bot_audit (audit_id, user_id, actor_id, operation, payload, created_at)
                VALUES ($1,$2,$2,'created','{}',$3)]], { audit_id, user_id, past_iso }))
            assert(db:execute("INSERT INTO app_user_handoff_nonces (nonce, expires_at) VALUES ($1,$2)", { exp_nonce, now_unix - 120 }))
            assert(db:execute("INSERT INTO app_user_handoff_nonces (nonce, expires_at) VALUES ($1,$2)", { live_nonce, now_unix + 3600 }))

            local dialect = tostring(db:type())
            if dialect == sql.type.POSTGRES then
                assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                    VALUES ($1, decode('746f6b', 'hex'), (NOW() AT TIME ZONE 'UTC') - INTERVAL '1 hour')]], { exp_tok }))
                assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                    VALUES ($1, decode('746f6b', 'hex'), (NOW() AT TIME ZONE 'UTC') + INTERVAL '1 hour')]], { live_tok }))
                assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                    VALUES ($1, decode('746f6b', 'hex'), NULL)]], { null_tok }))
                assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                    VALUES ($1, decode('746f6b', 'hex'), (NOW() AT TIME ZONE 'UTC') + INTERVAL '1 hour')]], { empty_tok }))
                assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                    VALUES ($1, decode('746f6b', 'hex'), (NOW() AT TIME ZONE 'UTC') + INTERVAL '1 hour')]], { mismatched_live_tok }))
            else
                assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                    VALUES ($1, X'746f6b', $2)]], { exp_tok, now_unix - 3600 }))
                assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                    VALUES ($1, X'746f6b', $2)]], { live_tok, now_unix + 3600 }))
                assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                    VALUES ($1, X'746f6b', NULL)]], { null_tok }))
                assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                    VALUES ($1, X'746f6b', $2)]], { empty_tok, now_unix + 3600 }))
                assert(db:execute([[INSERT INTO kickside_user_auth_tokens (token_key, token_value, expires_at)
                    VALUES ($1, X'746f6b', $2)]], { mismatched_live_tok, now_unix + 3600 }))
            end
            assert(db:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                VALUES ($1,$2,1,$3,$4)]], { exp_tok, user_id, past_iso, past_iso }))
            assert(db:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                VALUES ($1,$2,1,$3,$4)]], { live_tok, user_id, now_iso, future_iso }))
            assert(db:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                VALUES ($1,$2,1,$3,NULL)]], { null_tok, user_id, past_iso }))
            assert(db:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                VALUES ($1,$2,1,$3,'')]], { empty_tok, user_id, past_iso }))
            -- Token is still live in kickside_user_auth_tokens even though session.expires_at is past:
            -- must NOT detach the session row from revocation tracking!
            assert(db:execute([[INSERT INTO kickside_user_sessions (token_key, user_id, auth_generation, created_at, expires_at)
                VALUES ($1,$2,1,$3,$4)]], { mismatched_live_tok, user_id, past_iso, past_iso }))
            db:release()

            -- lease_released is a no-op
            local lr, lr_err = funcs.new():call("kickside.users:retention", { change = { kind = "lease_released" } })
            test.is_nil(lr_err, tostring(lr_err))
            test.is_true(lr.success)
            test.eq(lr.deleted, 0)

            local res, call_err = funcs.new():call("kickside.users:retention", {})
            test.is_nil(call_err, tostring(call_err))
            test.is_true(res.success, tostring(res.error))
            test.eq(tonumber(res.nonces_deleted), 1, "exact expired handoff nonce count")
            test.eq(tonumber(res.sessions_deleted), 1, "exact expired auth token count")
            test.not_nil(res.deadline_ms, "deadline_ms scheduled for remaining live nonce/token")
            -- Deadline must reflect the remaining +1h nonce/token expiry (strictly in the future, never elapsed)
            test.is_true((res.deadline_ms :: integer) > now_unix * 1000, "deadline_ms must be strictly in the future")
            test.is_true((res.deadline_ms :: integer) <= (now_unix + 3700) * 1000, "deadline_ms must align with +1h remaining expiry")

            -- Repeat pass is idempotent
            local res2, call_err2 = funcs.new():call("kickside.users:retention", {})
            test.is_nil(call_err2, tostring(call_err2))
            test.is_true(res2.success, tostring(res2.error))
            test.eq(res2.deleted, 0, "repeat pass is idempotent")

            -- Verify preservation of durable/active/audit records
            local check_db = open_db()
            local function row_count(query: string, params: { any }): integer
                local rows = assert(check_db:query(query, params))
                return math.floor(tonumber(rows[1].n) :: number) :: integer
            end
            test.eq(row_count("SELECT COUNT(*) AS n FROM app_user_handoff_nonces WHERE nonce=$1", { exp_nonce }), 0)
            test.eq(row_count("SELECT COUNT(*) AS n FROM app_user_handoff_nonces WHERE nonce=$1", { live_nonce }), 1)
            test.eq(row_count("SELECT COUNT(*) AS n FROM kickside_user_auth_tokens WHERE token_key=$1", { exp_tok }), 0, "expired token pruned")
            test.eq(row_count("SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=$1", { exp_tok }), 0, "expired session cascaded")
            test.eq(row_count("SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=$1", { live_tok }), 1)
            test.eq(row_count("SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=$1", { null_tok }), 1, "NULL expires_at session preserved")
            test.eq(row_count("SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=$1", { empty_tok }), 1, "empty expires_at string preserved")
            test.eq(row_count("SELECT COUNT(*) AS n FROM kickside_user_sessions WHERE token_key=$1", { mismatched_live_tok }), 1, "live token session not detached")
            test.eq(row_count("SELECT COUNT(*) AS n FROM app_users WHERE user_id=$1", { user_id }), 1, "user account preserved")
            test.eq(row_count("SELECT COUNT(*) AS n FROM app_user_bot_audit WHERE audit_id=$1", { audit_id }), 1, "bot audit record preserved")

            -- Clean up synthetic rows
            assert(check_db:execute("DELETE FROM app_user_handoff_nonces WHERE nonce=$1", { live_nonce }))
            assert(check_db:execute("DELETE FROM kickside_user_sessions WHERE token_key IN ($1,$2,$3,$4)", { live_tok, null_tok, empty_tok, mismatched_live_tok }))
            assert(check_db:execute("DELETE FROM kickside_user_auth_tokens WHERE token_key IN ($1,$2,$3,$4,$5)", { exp_tok, live_tok, null_tok, empty_tok, mismatched_live_tok }))
            assert(check_db:execute("DELETE FROM app_user_bot_audit WHERE audit_id=$1", { audit_id }))
            assert(check_db:execute("DELETE FROM app_users WHERE user_id=$1", { user_id }))
            check_db:release()
        end)
    end)
end

return { run = test.run_cases(define_tests) }
