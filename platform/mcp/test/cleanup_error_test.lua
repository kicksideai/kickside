local test = require("test")
local oauth_repo = require("mcp_oauth_repo")
local retention = require("mcp_retention")
local repo = require("mcp_repo")
local sql = require("sql")
local uuid = require("uuid")
local funcs = require("funcs")
local security = require("security")
local contract = require("contract")
local lifecycle = require("lifecycle_consts")

local function seed_actor_credentials(db: sql.DB, actor_id: string)
    for i = 1, 102 do
        local id = actor_id .. ":" .. tostring(i)
        local _, insert_err = db:execute([[INSERT INTO kickside_mcp_credentials
            (credential_id,token_hash,token_prefix,actor_id,whitelist_json,label,status,
             policy_json,context_json,created_at,updated_at)
            VALUES ($1,$2,'ksmcp_page',$3,'[]','page','active','{}','{}',1,1)]],
            { id, "hash:" .. id, i == 102 and "unrelated:" .. actor_id or actor_id })
        test.is_nil(insert_err, tostring(insert_err))
    end
end

return test.run_cases(function()
    test.describe("MCP cleanup errors", function()
        test.it("preserves the typed failure from each retention owner", function()
            for _, stage in ipairs({ "codes", "clients", "credentials" }) do
                local code, client, credential = oauth_repo.prune_expired_codes,
                    oauth_repo.prune_idle_clients, repo.prune_retired
                local injected = errors.new({ message = "injected " .. stage,
                    kind = errors.UNAVAILABLE, retryable = true })
                oauth_repo.prune_expired_codes = function()
                    if stage == "codes" then return nil, injected end
                    return 0, nil
                end
                oauth_repo.prune_idle_clients = function()
                    if stage == "clients" then return nil, injected end
                    return 0, nil
                end
                repo.prune_retired = function()
                    if stage == "credentials" then return nil, injected end
                    return 0, nil
                end
                local result = retention.run()
                oauth_repo.prune_expired_codes, oauth_repo.prune_idle_clients, repo.prune_retired =
                    code, client, credential
                test.is_false(result.success)
                test.eq(result.error, injected)
                test.is_true(errors.is(result.error, errors.UNAVAILABLE), tostring(result.error))
                test.is_true((result.error :: any):retryable())
            end
        end)

        test.it("leaves an expired code to the regular pass when a job is released", function()
            local original, calls = oauth_repo.prune_expired_codes, 0
            oauth_repo.prune_expired_codes = function(limit: integer): (any, any, any)
                calls = calls + 1
                return original(limit)
            end
            local released = retention.run({ change = { kind = "lease_released", job_id = "job",
                owner_locator = { kind = "automation", id = "slot" } } })
            local calls_on_release = calls
            local regular = retention.run()
            oauth_repo.prune_expired_codes = original
            test.is_true(released.success, tostring(released.error))
            test.eq(released.deleted, 0)
            test.eq(calls_on_release, 0)
            test.is_true(regular.success, tostring(regular.error))
            test.eq(calls, 1)
        end)

        test.it("returns a typed principal cleanup failure", function()
            local result = repo.cleanup_principal({})
            test.is_false(result.success)
            test.is_true(errors.is(result.error, errors.INVALID), tostring(result.error))
        end)

        test.it("drains actor credentials one bounded page per principal retry", function()
            local actor_id = "mcp-page-" .. uuid.v4()
            local db = assert(sql.get("app:db"))
            seed_actor_credentials(db, actor_id)
            db:release()
            local first = repo.cleanup_principal({ principal_id = actor_id })
            db = assert(sql.get("app:db"))
            local rows, read_err = db:query(
                "SELECT COUNT(*) AS n FROM kickside_mcp_credentials WHERE actor_id=$1", { actor_id })
            db:release()
            local remaining = rows and rows[1] and tonumber(rows[1].n)
            local second = repo.cleanup_principal({ principal_id = actor_id })
            db = assert(sql.get("app:db"))
            local survivors = assert(db:query("SELECT actor_id FROM kickside_mcp_credentials WHERE actor_id IN ($1,$2)",
                {actor_id, "unrelated:" .. actor_id}))
            assert(db:release())
            test.eq(#survivors, 1)
            test.eq(survivors[1].actor_id, "unrelated:" .. actor_id)
            test.is_nil(read_err)
            test.is_false(first.success)
            test.is_true(errors.is(first.error, errors.CONFLICT), tostring(first.error))
            test.is_true(first.error:details().cleanup_pending)
            test.is_true(first.error:details().needs_continue)
            test.eq(remaining, 1)
            test.is_true(second.success, tostring(second.error))
        end)

        test.it("settles both credential pages on the lifecycle slot without failed runs", function()
            local owner = "mcp-lifecycle-" .. uuid.v4()
            local thread_id = lifecycle.thread_id()
            local db = assert(sql.get("app:db"))
            seed_actor_credentials(db, owner)
            local slot: any = assert(db:query([[SELECT j.id,j.execution_seq FROM kickside_job j
                JOIN kickside_projection_cursor c ON c.job_id=j.id
                JOIN kickside_projection p ON p.id=c.projection_id
                WHERE p.thread_id=$1 AND p.kind='lifecycle.reap']], {thread_id}))[1]
            test.not_nil(slot, "the lifecycle projection slot exists")
            assert(db:release())
            local actor = assert(security.new_actor(lifecycle.SYSTEM_ACTOR, {system = true}))
            local scope = assert(security.new_scope({assert(security.policy("app:mcp_suite_policy"))}))
            local reported, report_err = funcs.new():with_actor(actor):with_scope(scope):call(
                "kickside.core.lifecycle:publish_report", {event_type = lifecycle.EVENT.PRINCIPAL_DELETED, subject_id = owner})
            test.is_nil(report_err, tostring(report_err)); test.is_true(reported)
            local threads = assert(assert(contract.get("kickside.core:threads")):with_actor(actor):with_scope(scope):open())
            local observation = assert(threads:observe_projection({
                thread_id = thread_id, kind = "lifecycle.reap", through = "head",
            }))
            local result, wait_err = threads:await_projection({thread_id = thread_id, token = observation.token})
            test.is_nil(wait_err, tostring(wait_err))
            test.is_true(result.covered)
            db = assert(sql.get("app:db"))
            local failed = assert(db:query([[SELECT id FROM kickside_job_run
                WHERE job_id=$1 AND execution_seq>$2 AND status='failed']], {slot.id, slot.execution_seq}))
            local survivors = assert(db:query("SELECT actor_id FROM kickside_mcp_credentials WHERE actor_id IN ($1,$2)",
                {owner, "unrelated:" .. owner}))
            assert(db:release())
            test.eq(#failed, 0)
            test.eq(#survivors, 1)
            test.eq(survivors[1].actor_id, "unrelated:" .. owner)
        end)
    end)
end)
