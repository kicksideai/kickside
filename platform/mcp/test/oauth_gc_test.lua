local test = require("test")
local sql = require("sql")
local time = require("time")
local oauth_repo = require("mcp_oauth_repo")
local owner_hooks = require("owner_hooks")

local function count(db, hash)
    if db == nil then error("database unavailable") end
    local rows, err = db:query("SELECT COUNT(*) AS n FROM kickside_mcp_oauth_codes WHERE code_hash=$1", { hash })
    test.is_nil(err)
    return tonumber(rows[1].n)
end

local function define_tests()
    test.describe("MCP OAuth code GC", function()
        test.it("existing retention tick removes expired codes and preserves live grants", function()
            local suffix = tostring(time.now():unix())
            local expired, live = "gc-expired-" .. suffix, "gc-live-" .. suffix
            local args = {
                client_id = "gc-client", actor_id = "gc-actor", redirect_uri = "https://example.test/cb",
                code_challenge = "gc-challenge", grant = { actor = "gc-actor" },
            }
            args.ttl = 3
            test.is_nil(oauth_repo.put_code(expired, args))
            args.ttl = 3600
            test.is_nil(oauth_repo.put_code(live, args))
            local db, db_err = sql.get("app:db")
            test.is_nil(db_err)
            if db == nil then error("database unavailable") end
            local expired_hash, live_hash = oauth_repo.code_hash(expired), oauth_repo.code_hash(live)
            test.eq(count(db, expired_hash), 1)
            test.eq(count(db, live_hash), 1)
            db:release()

            local scheduled, schedule_err = owner_hooks.run()
            test.is_nil(schedule_err, tostring(schedule_err))
            test.eq(#scheduled.failures, 0)
            test.not_nil(scheduled.deadline_ms)
            local delay = assert(scheduled.deadline_ms) - math.floor(time.now():unix_nano()/1000000)
            test.is_true(delay > 0)
            time.sleep(tostring(delay + 50) .. "ms")
            local report, prune_err = owner_hooks.run()
            test.is_nil(prune_err)
            test.eq(#report.failures, 0, "no retention owner fails")
            test.not_nil(report.deadline_ms,"the live grant retains its expiry deadline")
            db, db_err = sql.get("app:db")
            test.is_nil(db_err)
            if db == nil then error("database unavailable") end
            test.eq(count(db, expired_hash), 0)
            test.eq(count(db, live_hash), 1)
            local _, cleanup_err = db:execute("DELETE FROM kickside_mcp_oauth_codes WHERE code_hash=$1", { live_hash })
            test.is_nil(cleanup_err)
            db:release()
        end)

        test.it("retires idle client registrations but renews clients used for consent", function()
            local stale, stale_err = oauth_repo.register_client({ redirect_uris = { "https://example.test/old" } })
            local live, live_err = oauth_repo.register_client({ redirect_uris = { "https://example.test/live" } })
            test.is_nil(stale_err)
            test.is_nil(live_err)
            local db, db_err = sql.get("app:db")
            test.is_nil(db_err)
            if db == nil then error("database unavailable") end
            local old = time.now():unix() - 91 * 86400
            local _, age_err = db:execute([[UPDATE kickside_mcp_oauth_clients
                SET last_used_at=$1 WHERE client_id=$2]], { old, stale.client_id })
            test.is_nil(age_err)
            db:release()

            local stale_lookup, lookup_err = oauth_repo.get_client(stale.client_id)
            test.is_nil(stale_lookup)
            test.not_nil(lookup_err)
            local active, active_err = oauth_repo.get_client(live.client_id)
            test.is_nil(active_err)
            test.not_nil(active)
            local report, prune_err = owner_hooks.run()
            test.is_nil(prune_err)
            test.eq(#report.failures, 0, "no retention owner fails")
            test.not_nil(report.deadline_ms,"the active client retains its idle deadline")

            db, db_err = sql.get("app:db")
            test.is_nil(db_err)
            if db == nil then error("database unavailable") end
            local rows, query_err = db:query([[SELECT client_id FROM kickside_mcp_oauth_clients
                WHERE client_id IN ($1,$2) ORDER BY client_id]], { stale.client_id, live.client_id })
            test.is_nil(query_err)
            test.eq(#rows, 1)
            test.eq(rows[1].client_id, live.client_id)
            local _, cleanup_err = db:execute("DELETE FROM kickside_mcp_oauth_clients WHERE client_id=$1", { live.client_id })
            test.is_nil(cleanup_err)
            db:release()
        end)

        test.it("keeps client renewal and idle-client GC aligned across shorter and longer retention windows", function()
            local mid, mid_err = oauth_repo.register_client({ redirect_uris = { "https://example.test/mid" } })
            local older, older_err = oauth_repo.register_client({ redirect_uris = { "https://example.test/older" } })
            test.is_nil(mid_err)
            test.is_nil(older_err)
            local now = time.now():unix()
            local db, db_err = sql.get("app:db")
            test.is_nil(db_err)
            if db == nil then error("database unavailable") end
            -- mid is 45 days old; older is 120 days old
            assert(db:execute("UPDATE kickside_mcp_oauth_clients SET last_used_at=$1 WHERE client_id=$2",
                { now - 45 * 86400, mid.client_id }))
            assert(db:execute("UPDATE kickside_mcp_oauth_clients SET last_used_at=$1 WHERE client_id=$2",
                { now - 120 * 86400, older.client_id }))
            db:release()

            -- Under a shorter 30-day window, 45-day-old client cannot renew and is pruned by GC.
            local denied_short, err_short = oauth_repo.get_client(mid.client_id, 30 * 86400)
            test.is_nil(denied_short)
            test.not_nil(err_short)
            local pruned_short, prune_short_err = oauth_repo.prune_idle_clients(50, 30 * 86400)
            test.is_nil(prune_short_err, tostring(prune_short_err))
            test.is_true((pruned_short :: integer) >= 1)

            -- Re-insert 120-day-old client and test longer 180-day window: GC preserves it and renewal succeeds.
            local long_client, long_err = oauth_repo.register_client({ redirect_uris = { "https://example.test/long" } })
            test.is_nil(long_err)
            db, db_err = sql.get("app:db")
            test.is_nil(db_err)
            if db == nil then error("database unavailable") end
            assert(db:execute("UPDATE kickside_mcp_oauth_clients SET last_used_at=$1 WHERE client_id=$2",
                { now - 120 * 86400, long_client.client_id }))
            db:release()

            local pruned_long, prune_long_err = oauth_repo.prune_idle_clients(50, 180 * 86400)
            test.is_nil(prune_long_err, tostring(prune_long_err))
            test.eq(pruned_long, 0)
            local renewed_long, renew_long_err = oauth_repo.get_client(long_client.client_id, 180 * 86400)
            test.is_nil(renew_long_err, tostring(renew_long_err))
            test.not_nil(renewed_long)

            db, db_err = sql.get("app:db")
            test.is_nil(db_err)
            if db == nil then error("database unavailable") end
            assert(db:execute("DELETE FROM kickside_mcp_oauth_clients WHERE client_id IN ($1,$2,$3)",
                { mid.client_id, older.client_id, long_client.client_id }))
            db:release()
        end)
    end)
end

return test.run_cases(define_tests)
