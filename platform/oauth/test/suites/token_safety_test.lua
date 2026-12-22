-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local time = require("time")
local json = require("json")
local contract = require("contract")
local security = require("security")
local funcs = require("funcs")
local process = require("process")
local registry = require("registry")
local channel = require("channel")
local oauth_repo = require("oauth_repo")
local oauth_read_repo = require("oauth_read_repo")
local refresh_schedule = require("refresh_schedule")
local connection_manager = require("connection_manager")
local jobs_claim = require("jobs_claim")
local lifecycle = require("lifecycle")

local DAY = 24 * 3600
local IDLE_SECONDS = 30 * DAY

local function query(statement: string, params: { any }): any
    local db = assert(sql.get("app:db"))
    local rows, err = db:query(statement, params)
    db:release()
    if err then error(tostring(err)) end
    return rows
end

local function execute(statement: string, params: { any }): ()
    local db = assert(sql.get("app:db"))
    local _, err = db:execute(statement, params)
    db:release()
    if err then error(tostring(err)) end
end

local function calls(id: string): integer
    return #query("SELECT turn FROM oauth_vendor_calls WHERE grant_id=$1", { id })
end

local function await_calls(id: string, count: integer): ()
    local deadline = time.now():add(10 * time.SECOND)
    while calls(id) < count do
        if time.now():after(deadline) then error("the vendor received no request") end
        time.sleep("5ms")
    end
end

local function vendor_grant(id: string): any
    return query("SELECT turn,revoked FROM oauth_vendor_grants WHERE id=$1", { id })[1]
end

local function claim_slot(job_id: string): any
    local db = assert(sql.get("app:db"))
    local dbtype = tostring(db:type())
    local tx = assert(db:begin())
    local leased, err = jobs_claim.lease_row(tx, dbtype, job_id, uuid.v7(),
        lifecycle.future_string(dbtype, 60), lifecycle.now_string(dbtype))
    if err or not leased then tx:rollback(); db:release(); error(tostring(err or "fixture slot is not pending")) end
    assert(tx:commit())
    assert(db:release())
    return query("SELECT * FROM kickside_job WHERE id=$1", { job_id })[1]
end

-- Starts every task at once and returns their answers in task order.
local function parallel(tasks: { () -> any }): { any }
    local done = channel.new(#tasks)
    for index, task in ipairs(tasks) do
        coroutine.spawn(function()
            done:send({ index = index, answer = task() })
        end)
    end
    local answers: { any } = {}
    for _ = 1, #tasks do
        local item = done:receive()
        answers[item.index] = item.answer
    end
    return answers
end

local function define_tests()
    test.describe("OAuth token safety", function()
        local ids: { string } = {}
        local owner = "oauth-safety-" .. uuid.v7()

        local function create(spec: any): (string, any)
            local id = uuid.v7()
            ids[#ids + 1] = id
            execute("INSERT INTO oauth_vendor_grants (id,turn,mode,expires,revoked) VALUES ($1,0,$2,$3,0)",
                { id, spec.mode or "rotate", spec.no_expiry and 0 or 1 })
            local _, err = oauth_repo.create_connection(id, {
                provider = spec.provider or "rotating-vendor-test",
                connection_name = "Rotating vendor", connection_state = "connected",
                expires_at = (not spec.no_expiry) and time.now():unix() + (spec.expires_in or -60) or nil,
                refresh_expires_at = spec.refresh_expires_at,
                tokens = { access_token = "access-" .. id .. "-0", refresh_token = id .. ".0" },
            })
            test.is_nil(err, tostring(err))
            local identity = { version = 2, component_id = id, principal = { kind = "user", id = owner },
                authorized_by = { kind = "user", id = owner }, captured_at = time.now():utc():format(time.RFC3339) }
            execute("INSERT INTO kickside_components (component_id,impl_id,private_context,created_at,updated_at) VALUES ($1,$2,$3,CURRENT_TIMESTAMP,CURRENT_TIMESTAMP)",
                { id, "kickside.oauth:oauth_connection", json.encode({ component_id = id, _execution_identity = identity }) })
            execute("INSERT INTO kickside_component_access (access_id,subject_id,subject_type,component_id,source_component_id,access_mask,created_at) VALUES ($1,$2,'user',$3,$4,15,CURRENT_TIMESTAMP)",
                { uuid.v7(), owner, id, id })
            local scope = assert(security.new_scope({ assert(security.policy("app:user")) }))
            local def = assert(contract.get("kickside.oauth:oauth_connection_contract"))
            local inst, open_err = def:with_actor(assert(security.new_actor(owner, {}))):with_scope(scope)
                :open("kickside.oauth:oauth_connection", { component_id = id })
            test.is_nil(open_err, tostring(open_err))
            return id, inst
        end

        local function read_token(inst: any, rejected: string?): () -> any
            return function()
                local result, err = inst:get_access_token(rejected and { rejected_access_token = rejected } or nil)
                return result or { success = false, error = tostring(err) }
            end
        end

        -- Claims the connection's due job; the returned function runs it.
        local function due_job(id: string): () -> any
            local job_id, arm_err = refresh_schedule.arm(id)
            test.is_nil(arm_err, tostring(arm_err))
            local job = claim_slot(assert(job_id))
            return function()
                local result, err = funcs.call("kickside.oauth:refresh_connection",
                    { job = job, payload = { component_id = id } })
                return result or { error = tostring(err) }
            end
        end

        local function assert_one_refresh(id: string, answers: { any }): ()
            for index, result in ipairs(answers) do
                test.is_true(result.success, "caller " .. index .. ": " .. tostring(result.error))
                test.eq(result.access_token, "access-" .. id .. "-1")
            end
            test.eq(calls(id), 1)
            test.eq(tonumber(vendor_grant(id).revoked), 0)
            local row = assert(oauth_read_repo.get_connection(id))
            test.eq(row.connection_state, "connected")
            test.eq(row.tokens.refresh_token, id .. ".1")
        end

        test.before_all(function()
            execute("CREATE TABLE IF NOT EXISTS oauth_vendor_grants (id TEXT PRIMARY KEY,turn INTEGER,mode TEXT,expires INTEGER,revoked INTEGER)", {})
            execute("CREATE TABLE IF NOT EXISTS oauth_vendor_calls (grant_id TEXT,turn INTEGER)", {})
        end)

        test.after_all(function()
            for _, id in ipairs(ids) do
                test.is_nil(select(2, refresh_schedule.cancel(id)))
                test.is_nil(select(2, oauth_repo.delete_connection(id)))
                execute("DELETE FROM kickside_component_access WHERE component_id=$1", { id })
                execute("DELETE FROM kickside_component_meta WHERE component_id=$1", { id })
                execute("DELETE FROM kickside_components WHERE component_id=$1", { id })
            end
            execute("DROP TABLE oauth_vendor_grants", {})
            execute("DROP TABLE oauth_vendor_calls", {})
        end)

        test.it("refreshes once for parallel callers of an expired token", function()
            local id, inst = create({})
            local tasks: { () -> any } = {}
            for index = 1, 8 do tasks[index] = read_token(inst) end
            assert_one_refresh(id, parallel(tasks))
        end)

        test.it("refreshes once for parallel callers whose token the vendor rejected", function()
            local id, inst = create({ expires_in = 3600 })
            local rejected = "access-" .. id .. "-0"
            assert_one_refresh(id, parallel({ read_token(inst, rejected), read_token(inst, rejected) }))
        end)

        test.it("refreshes once when the scheduled refresh meets a caller", function()
            local id, inst = create({})
            local answers = parallel({ due_job(id), read_token(inst) })
            test.is_true(answers[1].self_completed, tostring(answers[1].error))
            assert_one_refresh(id, { answers[2] })
        end)

        test.it("lets a waiting caller refresh when the refreshing process dies", function()
            local id, inst = create({ mode = "lost" })
            local answers = parallel({
                read_token(inst),
                function()
                    await_calls(id, 1)
                    return read_token(inst)()
                end,
                function()
                    await_calls(id, 1)
                    time.sleep("300ms")
                    local pid = assert(process.registry.lookup("kickside.oauth.service:token_refresh:" .. id,
                        process.registry.CONSISTENT))
                    assert(process.terminate(tostring(pid)))
                    return true
                end,
            })
            test.is_false(answers[1].success)
            test.is_true(answers[2].success, tostring(answers[2].error))
            test.eq(answers[2].access_token, "access-" .. id .. "-1")
            test.eq(calls(id), 2)
            test.eq(assert(oauth_read_repo.get_connection(id)).connection_state, "connected")
        end)

        test.it("answers waiting callers with the failure of the refresh they waited for", function()
            local id, inst = create({ mode = "down" })
            local answers = parallel({
                read_token(inst),
                function()
                    await_calls(id, 1)
                    return read_token(inst)()
                end,
            })
            for _, result in ipairs(answers) do
                test.is_false(result.success)
                test.contains(result.error, "HTTP 503")
            end
            test.eq(calls(id), 1)
        end)

        test.it("stores the rotated token when the connection is renamed during the refresh", function()
            local id, inst = create({})
            local answers = parallel({
                read_token(inst),
                function()
                    await_calls(id, 1)
                    local _, err = oauth_repo.update_connection(id, { connection_name = "Renamed" })
                    return err == nil
                end,
            })
            test.is_true(answers[1].success, tostring(answers[1].error))
            test.is_true(answers[2])
            local row = assert(oauth_read_repo.get_connection(id))
            test.eq(row.connection_name, "Renamed")
            test.eq(row.tokens.refresh_token, id .. ".1")
            test.is_true(refresh_schedule.read(id).refresh_enabled)
        end)

        local function authorize(id: string, provider: string): ()
            local entry = assert(registry.get("app:" .. provider))
            local result, err = funcs.new():with_context(entry.data.connector_contract.context_values)
                :call("app:protocol_callback", { state = "state", code = id,
                    stored_data = { redirect_uri = "https://app.example/callback" } })
            test.is_nil(err, tostring(err))
            test.is_true(result.success, tostring(result.error))
            local scope = assert(security.new_scope({ assert(security.policy("app:user")) }))
            local registered, register_err = funcs.new():with_actor(assert(security.new_actor(owner, {}))):with_scope(scope)
                :call("app:token_safety_authorize", {
                    component_id = id, oauth_connection = result.oauth_connection, user_context = result.user_context,
                    provider_name = assert(entry.meta.oauth_provider), connection_name = "Rotating vendor",
                })
            test.is_nil(register_err, tostring(register_err))
            test.eq(registered, id)
        end

        local function only_instance_url(fields: any, expected: string): ()
            test.eq(fields.instance_url, expected)
            for name in pairs(fields) do test.eq(name, "instance_url") end
        end

        test.it("keeps the declared token answer fields and renews them on refresh", function()
            local id, inst = create({ provider = "idle-vendor-test", no_expiry = true })
            authorize(id, "idle_vendor_provider")
            only_instance_url(oauth_read_repo.get_connection(id).provider_specific, "https://tenant-0.example")
            for turn = 0, 2 do
                local result = read_token(inst, "access-" .. id .. "-" .. turn)()
                test.is_true(result.success, tostring(result.error))
            end
            test.eq(calls(id), 3)
            -- The third answer carries no instance_url; the last known one stays.
            local config = assert(oauth_read_repo.get_provider_config(id))
            only_instance_url(config.config, "https://tenant-2.example")
        end)

        test.it("drops every token answer field of a provider that declares none", function()
            local id, inst = create({})
            authorize(id, "rotating_vendor_provider")
            test.is_nil(next(oauth_read_repo.get_connection(id).provider_specific))
            test.is_true(read_token(inst, "access-" .. id .. "-0")().success)
            test.is_nil(next(oauth_read_repo.get_connection(id).provider_specific))
        end)

        test.it("schedules a connection without token expiry well before its declared idle end", function()
            local id = create({ provider = "idle-vendor-test", no_expiry = true })
            local before = time.now():unix()
            authorize(id, "idle_vendor_provider")
            local row = assert(refresh_schedule.read(id))
            test.is_nil(row.expires_at)
            test.is_true(tonumber(row.refresh_expires_at) >= before + IDLE_SECONDS)
            local due_at = assert(refresh_schedule.connection_deadline(row))
            local deadline = assert(time.parse(time.RFC3339, due_at)):unix()
            test.is_true(deadline >= before + IDLE_SECONDS * 0.75 - 1)
            test.is_true(deadline <= before + IDLE_SECONDS * 0.75 + 60)
            test.eq(calls(id), 0)
        end)

        test.it("refreshes an idle connection when its deadline arrives and moves the idle end", function()
            local id = create({ provider = "idle-vendor-test", no_expiry = true, refresh_expires_at = time.now():unix() - 1 })
            test.is_true(due_job(id)().self_completed)
            test.eq(calls(id), 1)
            local row = assert(refresh_schedule.read(id))
            test.is_true(tonumber(row.refresh_expires_at) > time.now():unix() + IDLE_SECONDS - 60)
            test.is_true(row.refresh_enabled)
            test.eq(oauth_read_repo.get_connection(id).tokens.refresh_token, id .. ".1")
        end)

        test.it("schedules nothing for a connection without expiry whose provider declares no idle end", function()
            local id = create({ no_expiry = true })
            local job_id, arm_err = refresh_schedule.arm(id)
            test.is_nil(arm_err, tostring(arm_err))
            test.is_nil(refresh_schedule.connection_deadline(assert(refresh_schedule.read(id))))
            test.eq(query("SELECT status FROM kickside_job WHERE id=$1", { job_id })[1].status, "cancelled")
        end)
    end)
end

return {
    run = test.run_cases(define_tests),
    authorize = function(args: any): (string?, string?) return connection_manager.register_authorized_connection(args) end,
}
