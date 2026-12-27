local test = require("test")
local sql = require("sql")
local time = require("time")
local registry = require("registry")
local oauth_repo = require("mcp_oauth_repo")
local retention_policy = require("mcp_retention_policy")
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

        test.it("enforces strict retention policy validation and keeps client renewal and owner GC aligned with configured registry policy", function()
            -- Strict policy validation: reject nil meta, missing fields, unknown keys, batch < 2, and fractional durations.
            local nil_resolved, nil_err = retention_policy.resolve(nil)
            test.is_nil(nil_resolved)
            test.not_nil(nil_err)
            for _, bad_meta in ipairs({
                {},
                { retention = false },
                { retention = {} },
                { retention = { idle_client = "30d", retired_credential = "30d" } },
                { retention = { idle_client = "30d", retired_credential = "30d", batch = 1 } },
                { retention = { idle_client = "30d", retired_credential = "30d", batch = 50, unknown_key = true } },
                { retention = { idle_client = "1.5s", retired_credential = "30d", batch = 50 } },
                { retention = { idle_client = "500ms", retired_credential = "30d", batch = 50 } },
            }) do
                local resolved, err = retention_policy.resolve(bad_meta)
                test.is_nil(resolved)
                test.not_nil(err)
            end

            local baseline = assert(registry.current_version())
            local entry = assert(registry.get(retention_policy.ENTRY))
            local function apply_policy(idle_client: string, retired_credential: string, batch: integer)
                local snap = assert(registry.snapshot())
                local changes = snap:changes()
                changes:update({
                    id = entry.id,
                    kind = entry.kind,
                    meta = {
                        comment = entry.meta and entry.meta.comment or "",
                        retention = {
                            idle_client = idle_client,
                            retired_credential = retired_credential,
                            batch = batch,
                        },
                    },
                    data = entry.data,
                })
                local _, apply_err = changes:apply()
                test.is_nil(apply_err, tostring(apply_err))
            end

            local created_ids: { string } = {}
            local ok, failure = pcall(function()
                local now = time.now():unix()
                local mid, mid_err = oauth_repo.register_client({ redirect_uris = { "https://example.test/mid" } })
                local long_client, long_err = oauth_repo.register_client({ redirect_uris = { "https://example.test/long" } })
                test.is_nil(mid_err)
                test.is_nil(long_err)
                created_ids[#created_ids + 1] = mid.client_id
                created_ids[#created_ids + 1] = long_client.client_id

                local db, db_err = sql.get("app:db")
                test.is_nil(db_err)
                if db == nil then error("database unavailable") end
                -- mid is 45 days old; long_client is 120 days old
                assert(db:execute("UPDATE kickside_mcp_oauth_clients SET last_used_at=$1 WHERE client_id=$2",
                    { now - 45 * 86400, mid.client_id }))
                assert(db:execute("UPDATE kickside_mcp_oauth_clients SET last_used_at=$1 WHERE client_id=$2",
                    { now - 120 * 86400, long_client.client_id }))
                db:release()

                -- Longer 180-day registry policy: owner_hooks.run() preserves both and get_client() renews 120d client without window override.
                apply_policy("180d", "30d", 50)
                local long_report, long_run_err = owner_hooks.run()
                test.is_nil(long_run_err, tostring(long_run_err))
                test.eq(#long_report.failures, 0)
                local renewed_long, renew_long_err = oauth_repo.get_client(long_client.client_id)
                test.is_nil(renew_long_err, tostring(renew_long_err))
                test.not_nil(renewed_long)

                -- Shorter 30-day registry policy: 45d mid client is rejected by get_client() and pruned by owner_hooks.run() without window override.
                apply_policy("30d", "30d", 50)
                local denied_short, err_short = oauth_repo.get_client(mid.client_id)
                test.is_nil(denied_short)
                test.not_nil(err_short)
                local short_report, short_run_err = owner_hooks.run()
                test.is_nil(short_run_err, tostring(short_run_err))
                test.eq(#short_report.failures, 0)

                db, db_err = sql.get("app:db")
                test.is_nil(db_err)
                if db == nil then error("database unavailable") end
                local mid_rows = assert(db:query("SELECT COUNT(*) AS n FROM kickside_mcp_oauth_clients WHERE client_id=$1", { mid.client_id }))
                local long_rows = assert(db:query("SELECT COUNT(*) AS n FROM kickside_mcp_oauth_clients WHERE client_id=$1", { long_client.client_id }))
                db:release()
                test.eq(tonumber(mid_rows[1].n), 0, "45d client must be pruned under 30d registry policy")
                test.eq(tonumber(long_rows[1].n), 1, "renewed client must survive under 30d registry policy")
            end)

            assert(registry.apply_version(baseline))
            if #created_ids > 0 then
                local cdb = assert(sql.get("app:db"))
                for _, cid in ipairs(created_ids) do
                    cdb:execute("DELETE FROM kickside_mcp_oauth_clients WHERE client_id=$1", { cid })
                end
                cdb:release()
            end
            if not ok then error(failure) end
        end)
    end)
end

return test.run_cases(define_tests)
