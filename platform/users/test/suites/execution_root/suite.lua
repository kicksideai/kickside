local test = require("test")
local security = require("security")
local funcs = require("funcs")
local sql = require("sql")
local uuid = require("uuid")
local registry = require("registry")
local time = require("time")
local json = require("json")
local logger = require("logger"):named("execution_root_test")
local component = require("component")
local identity = require("execution_identity")
local users = require("users")
local groups = require("groups")
local reconcile = require("reconcile")
local provision = require("provision")

local NS = "app.execution_root:"
local OWNER = NS .. "component_execution_root_test"
local REGISTER = "kickside.component.binding:register_component_func"
local DELETE = "kickside.component.binding:delete_component_func"
local MANAGE = "kickside.automation.agent:automations_manage"

local function query(statement, args)
    local db = assert(sql.get("app:db"))
    local rows, err = db:query(statement, args)
    assert(db:release())
    assert(not err, tostring(err))
    return rows
end

local function execute(statement, args)
    local db = assert(sql.get("app:db"))
    local _, err = db:execute(statement, args)
    assert(db:release())
    assert(not err, tostring(err))
end

local function account()
    local id = uuid.v7()
    assert(users.create_passwordless({user_id = id, email = id .. "@example.test", status = "active"}))
    assert(groups.set_user_groups(id, {"app.security:user"}))
    local actor = assert(security.new_actor(id, {user_id = id}))
    local scope = assert(security.new_scope({assert(security.policy("app:test_runtime"))}))
    return id, funcs.new():with_actor(actor):with_scope(scope)
end

local function ok(value, err)
    assert(value, tostring(err))
    assert(value.success ~= false, tostring(value.error))
    return value
end

local function register(caller, impl)
    return ok(caller:call(REGISTER, {impl_id = impl or NS .. "plain"})).component_id
end

local function stored(id)
    return assert(assert(component.get_private_context(id))._execution_identity)
end

local function delete(caller, id)
    ok(caller:call(DELETE, {component_id = id}))
    local result = ok(funcs.call("kickside.component:delete_worker", {payload = {component_id = id}}))
    assert(result.deleted, "component teardown did not finish")
    assert(#query("SELECT component_id FROM kickside_components WHERE component_id=$1", {id}) == 0)
end

local function framed(frame, target, args, root)
    return identity.run_as(frame, target, args, {deferred_owner = OWNER, execution_root = root})
end

local function deferred(id)
    return framed(stored(id), NS .. "work", {component_id = id}, id)
end

local function assert_runs(id, result, err)
    test.is_nil(err, tostring(err))
    test.eq(result, id)
end

local function with_restrictions(frame)
    local link = uuid.v7()
    execute("INSERT INTO kickside_external_links (link_id,provider,external_id,user_id,created_at) VALUES ($1,$2,$3,$4,$5)",
        {link, "fixture", link, frame.principal.id, identity.utc_now()})
    frame.link_id = link
    frame.version = identity.WORKLOAD_VERSION
    frame.workload_scope = {kind = "mcp"}
    return frame
end

local function assert_authority(saved, frame)
    test.eq(saved.principal.kind, frame.principal.kind)
    test.eq(saved.principal.id, frame.principal.id)
    test.eq(saved.authorized_by.kind, frame.authorized_by.kind)
    test.eq(saved.authorized_by.id, frame.authorized_by.id)
    test.eq(saved.link_id, frame.link_id)
    if frame.workload_scope then
        test.eq(saved.workload_scope.kind, frame.workload_scope.kind)
        test.eq(saved.workload_scope.prefixes, frame.workload_scope.prefixes)
    else
        test.is_nil(saved.workload_scope)
    end
end

local function grant(authorizer, principal, anchor)
    local group = NS .. "delegation"
    assert(groups.set_user_groups(authorizer, {"app.security:user", group}))
    assert(reconcile.trigger())
    local changes = assert(registry.snapshot()):changes()
    local policy = identity.delegation_policy_id("user", principal, anchor)
    changes:create({
        id = policy,
        kind = "security.policy",
        meta = {managed_by = "kickside.security", intent = "execution_delegation"},
        data = {groups = {group}, policy = {
            actions = identity.DELEGATE_ACTION, resources = "*", effect = "allow",
            conditions = {{field = "resource", operator = "eq",
                value = identity.delegation_bytes("user", principal, anchor)}},
        }},
    })
    assert(changes:apply())
    return policy
end

local function round(caller, id, occurrence)
    ok(caller:call(MANAGE, {action = "run", id = id}))
    local until_at = time.now():add(15 * time.SECOND)
    repeat
        local drive = assert(query([[SELECT last_committed_occurrence_seq, last_error_json
            FROM kickside_automation_drive WHERE automation_id=$1 AND drive_key='main']], {id})[1])
        if drive.last_error_json then
            local failure = assert(json.decode(drive.last_error_json))
            if failure.message then return nil, failure.message end
        end
        if tonumber(drive.last_committed_occurrence_seq) >= occurrence then return true end
        time.sleep(25 * time.MILLISECOND)
    until time.now():unix_nano() >= until_at:unix_nano()
    return nil, "round did not finish"
end

local function run(options)
    return test.run_cases(function()
        test.describe("component execution root", function()
            for _, path in ipairs({"register", "owned child", "root attachment", "declared create", "import"}) do
                test.it(path .. " runs its own deferred work before and after creator teardown", function()
                    local _, caller = account()
                    local a = register(caller)
                    local frame = with_restrictions(stored(a))
                    local args = {path = path}
                    if path == "owned child" or path == "root attachment" then
                        args.custodian = register(caller, NS .. "custodian")
                    end
                    local b = ok(framed(frame, NS .. "create", args)).component_id
                    local saved = stored(b)
                    assert_authority(saved, frame)
                    local before, before_err = deferred(b)
                    delete(caller, a)
                    local after, after_err = deferred(b)
                    delete(caller, b)
                    if args.custodian then delete(caller, args.custodian) end
                    test.is_nil(before_err or after_err, "before teardown: " .. tostring(before_err)
                        .. " | after teardown: " .. tostring(after_err))
                    assert_runs(b, before, before_err)
                    assert_runs(b, after, after_err)
                    test.eq(saved.component_id, b)
                end)
            end

            test.it("converges the framed component's declared thread and projection", function()
                local _, caller = account()
                local a = register(caller)
                local b = ok(framed(stored(a), NS .. "create", {impl_id = NS .. "projected"})).component_id
                local function converge()
                    local summary = assert(provision.converge(security.actor(), security.scope()))
                    local failures = {}
                    for _, skipped in ipairs(summary.skipped) do
                        if skipped.component_id == b then failures[#failures + 1] = skipped.reason end
                    end
                    return table.concat(failures, " | "),
                        #query("SELECT id FROM kickside_thread WHERE id=$1", {b}),
                        #query("SELECT id FROM kickside_projection WHERE thread_id=$1", {b})
                end
                local before, before_threads, before_projections = converge()
                delete(caller, a)
                local after, after_threads, after_projections = converge()
                delete(caller, b)
                test.eq(before ~= "" and before or after, "", "before teardown: " .. before .. " | after teardown: " .. after)
                test.eq(before_threads, 1)
                test.eq(before_projections, 1)
                test.eq(after_threads, 1)
                test.eq(after_projections, 1)
            end)

            test.it("runs an automation installed by a round sink before and after the sink's automation is torn down", function()
                local _, caller = account()
                local a = ok(caller:call(MANAGE, {action = "install", type = NS .. "automation",
                    input = {timer = true, spawn = true}})).id
                local ran, round_err = round(caller, a, 1)
                assert(ran, tostring(round_err))
                local receipt = assert(query("SELECT dest_ref_json FROM kickside_automation_receipt WHERE owner_id=$1", {a})[1])
                local b = assert(json.decode(receipt.dest_ref_json)).id
                assert(b ~= a, "sink did not install the second automation")
                local saved = stored(b)
                local before, before_err = round(caller, b, 1)
                local first_receipts = query("SELECT dest_ref_json FROM kickside_automation_receipt WHERE owner_id=$1", {b})
                delete(caller, a)
                local after, after_err = round(caller, b, 2)
                local final_receipts = query("SELECT dest_ref_json FROM kickside_automation_receipt WHERE owner_id=$1", {b})
                delete(caller, b)
                if before then
                    test.eq(#first_receipts, 1)
                    test.eq(assert(json.decode(first_receipts[1].dest_ref_json)).id, b)
                end
                test.is_nil(before_err or after_err, "before teardown: " .. tostring(before_err)
                    .. " | after teardown: " .. tostring(after_err))
                test.is_true(before)
                test.is_true(after)
                test.eq(#final_receipts, 2)
                test.eq(saved.component_id, b)
            end)

            for _, scope in ipairs({"A only", "*"}) do
                test.it("reports deferred outcomes for delegation on " .. scope, function()
                    local authorizer, caller = account()
                    local principal, recipient = account()
                    local a = register(caller)
                    execute("INSERT INTO app_user_bot_accounts (user_id,created_by,created_at) VALUES ($1,$2,$3)",
                        {principal, authorizer, identity.utc_now()})
                    local policy = grant(authorizer, principal, scope == "*" and "*" or a)
                    local frame = stored(a)
                    frame.principal = {kind = "user", id = principal}
                    local b = ok(framed(frame, NS .. "create", {})).component_id
                    local saved = stored(b)
                    local before, before_err = deferred(b)
                    delete(caller, a)
                    local after, after_err = deferred(b)
                    logger:warn("delegation " .. scope .. " c=" .. tostring(before_err or before)
                        .. " e=" .. tostring(after_err or after))
                    assert_authority(saved, frame)
                    delete(recipient, b)
                    local changes = assert(registry.snapshot()):changes()
                    changes:delete(policy)
                    assert(changes:apply())
                end)
            end
        end)
    end)(options)
end

return {run = run}
