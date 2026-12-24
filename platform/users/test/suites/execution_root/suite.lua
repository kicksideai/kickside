-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local security = require("security")
local funcs = require("funcs")
local sql = require("sql")
local uuid = require("uuid")
local registry = require("registry")
local time = require("time")
local json = require("json")
local component = require("component")
local identity = require("execution_identity")
local users = require("users")
local lifecycle = require("lifecycle")
local groups = require("groups")
local reconcile = require("reconcile")
local provision = require("provision")
local command = require("component_command")
local identity_ops = require("identity_ops")
local autoinit = require("autoinit")
local natural_key = require("natural_key")

local NS = "app.execution_root:"
local OWNER = NS .. "component_execution_root_test"
local REGISTER = "kickside.component.binding:register_component_func"
local DELETE = "kickside.component.binding:delete_component_func"
local MANAGE = "kickside.automation.agent:automations_manage"
local DELEGATION_BASELINE = "app.security:run_as_membership_baseline"
local DELEGATION_GROUP = NS .. "delegation"
local accounts = {}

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
    accounts[#accounts + 1] = id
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

local function is_lease_release_pending(err)
    if type(err) ~= "userdata" or not err.details then return false end
    local details = err:details()
    return type(details) == "table" and details.cleanup_pending == true and details.wait_for == "lease_release"
end

local function delete(caller, id)
    ok(caller:call(DELETE, {component_id = id}))
    local deadline = time.now():add(10 * time.SECOND)
    local result, err = funcs.call("kickside.component:delete_worker", {payload = {component_id = id}})
    while not result and is_lease_release_pending(err) and time.now():unix_nano() < deadline:unix_nano() do
        if #query("SELECT component_id FROM kickside_components WHERE component_id=$1", {id}) == 0 then return end
        time.sleep(25 * time.MILLISECOND)
        result, err = funcs.call("kickside.component:delete_worker", {payload = {component_id = id}})
    end
    ok(result, err)
    repeat
        if #query("SELECT component_id FROM kickside_components WHERE component_id=$1", {id}) == 0 then return end
        time.sleep(25 * time.MILLISECOND)
    until time.now():unix_nano() >= deadline:unix_nano()
    error("component teardown did not finish for " .. id)
end

local function framed(frame, target, args, root)
    return identity.run_as(frame, target, args, {deferred_owner = OWNER, execution_root = root})
end

local function deferred(id, root)
    return framed(stored(id), NS .. "work", {component_id = id}, root)
end

local function add_link(frame)
    local link = uuid.v7()
    execute("INSERT INTO kickside_external_links (link_id,provider,external_id,user_id,created_at) VALUES ($1,$2,$3,$4,$5)",
        {link, "fixture", link, frame.principal.id, identity.utc_now()})
    frame.link_id = link
end

local function assert_authority(saved, frame, root)
    test.eq(saved.version, frame.version)
    test.eq(saved.principal.kind, frame.principal.kind)
    test.eq(saved.principal.id, frame.principal.id)
    test.eq(saved.authorized_by.kind, frame.authorized_by.kind)
    test.eq(saved.authorized_by.id, frame.authorized_by.id)
    test.eq(saved.component_id, root)
    test.eq(saved.link_id, frame.link_id)
    test.is_nil(saved.credential_id)
    test.is_true(identity.same_workload_scope(saved.workload_scope, frame.workload_scope))
end

local function assert_creation(id, frame, root)
    local saved = stored(id)
    assert_authority(saved, frame, root)
    local hash = identity_ops.canonical_identity(saved.principal, saved.authorized_by,
        saved.component_id, saved.captured_at, saved.link_id, saved.workload_scope)
    local row = assert(query("SELECT identity_generation, identity_hash FROM kickside_components WHERE component_id=$1", {id})[1])
    test.eq(tonumber(row.identity_generation), 0)
    test.eq(row.identity_hash, hash)
    local audits = query([[SELECT identity_generation,request_id,record_json
        FROM kickside_execution_identity_audit WHERE component_id=$1]], {id})
    test.eq(#audits, 1)
    test.eq(tonumber(audits[1].identity_generation), 0)
    test.eq(audits[1].request_id, "initial:" .. id)
    local audit = assert(json.decode(audits[1].record_json))
    test.eq(audit.identity_hash, hash)
    test.eq(audit.authorizer, frame.authorized_by.kind .. ":" .. frame.authorized_by.id)
    test.eq(audit.new_principal, frame.principal.kind .. ":" .. frame.principal.id)
    test.eq(audit.outcome, "initial")
end

local function assert_deferred(id, frame, root, readable)
    local result = ok(deferred(id, root))
    test.eq(result.readable, readable)
    assert_authority(result.frame, frame, root)
end

local function revoke_admin(id, user)
    execute("UPDATE kickside_component_access SET access_mask=7 WHERE component_id=$1 AND subject_id=$2", {id, user})
end

local function assert_denied(id, reason, root)
    local result, err = deferred(id, root)
    test.is_nil(result)
    assert(err, "deferred work returned no error")
    test.contains(tostring(err), reason)
end

local function declared(args, frame)
    local id = args.component_id
    local input = {component_id = id, automation_id = id, impl_id = NS .. "plain",
        command_id = "create:" .. id, generation = 1, declaration_hash = id, rollback = {}}
    local function verify(request)
        return {valid = true, operator_valid = true, subject_valid = true, pins_lowered = true,
            component_id = id, automation_id = id, command_id = request.command_id,
            generation = 1, declaration_hash = id, declaration = {},
            operator_id = frame.principal.id, execution_subject_id = frame.principal.id,
            affected_drive_keys = {"main"}, captured_identity = frame}
    end
    local created = ok(command.create_declared(input, verify))
    test.is_true(created.changes_made)
    if args.path == "declared replay" then
        local select_context = "SELECT private_context FROM kickside_components WHERE component_id=$1"
        local before = query(select_context, {id})[1].private_context
        local replay = ok(command.create_declared(input, verify))
        test.eq(replay.component_id, id)
        test.is_false(replay.changes_made)
        test.eq(query(select_context, {id})[1].private_context, before)
    end
    return created
end

local function grant(authorizer, principal, anchor)
    assert(groups.set_user_groups(authorizer, {DELEGATION_BASELINE, DELEGATION_GROUP}))
    assert(reconcile.trigger())
    local changes = assert(registry.snapshot()):changes()
    local policy = identity.delegation_policy_id("user", principal, anchor)
    changes:create({
        id = policy,
        kind = "security.policy",
        meta = {managed_by = "kickside.security", intent = "execution_delegation"},
        data = {groups = {DELEGATION_GROUP}, policy = {
            actions = identity.DELEGATE_ACTION, resources = "*", effect = "allow",
            conditions = {{field = "resource", operator = "eq",
                value = identity.delegation_bytes("user", principal, anchor)}},
        }},
    })
    assert(changes:apply())
    return policy
end

local function revoke_grant(policy)
    local changes = assert(registry.snapshot()):changes()
    changes:delete(policy)
    assert(changes:apply())
end

local function delegate(authorizer, principal)
    execute("INSERT INTO app_user_bot_accounts (user_id,created_by,created_at) VALUES ($1,$2,$3)",
        {principal, authorizer, identity.utc_now()})
end

local function component_path(id)
    local db = assert(sql.get("app:db"))
    local postgres = db:type() == sql.type.POSTGRES
    assert(db:release())
    return postgres and (id:gsub("%-", "")) or "/" .. id .. "/"
end

local empty_scope_errors = {
    ["owned child"] = "access", ["root attachment"] = "owned child registration is not authorized",
    ["thread create"] = "access", ["thread upsert"] = "access",
    ["thread natural upsert"] = "access", ["thread ensure"] = "access",
    ["thread emit"] = "access", ["singleton first touch"] = "access",
}

local function creation_case(path, variant)
    local authorizer, creator = account()
    local principal, caller = authorizer, creator
    local source = register(creator)
    local frame = stored(source)
    local policy, anchor
    if variant == "root grant" or variant == "wildcard grant" then
        principal, caller = account()
        delegate(authorizer, principal)
        anchor = variant == "root grant" and source or "*"
        policy = grant(authorizer, principal, anchor)
        frame.principal = {kind = "user", id = principal}
    elseif variant == "link" then
        add_link(frame)
    end

    local args = {path = path, component_id = uuid.v7()}
    if path == "owned child" or path == "root attachment" then
        args.custodian = register(caller, NS .. "custodian")
    elseif path == "singleton first touch" then
        args.impl_id = NS .. "singleton"
        args.component_id = autoinit.component_id(principal, "execution-root-singleton")
    elseif path == "thread natural upsert" then
        args.external_ref = args.component_id
        args.component_id = natural_key.legacy_id(natural_key.key("execution.root.thread", args.external_ref))
    end
    if variant == "prefixes" or variant == "empty prefixes" then
        frame.version = identity.WORKLOAD_VERSION
        frame.workload_scope = {kind = "mcp", prefixes = {}}
        if variant == "prefixes" then
            frame.workload_scope.prefixes = {component_path(args.component_id), component_path(args.custodian or source)}
        end
    end
    local created, err
    if path == "declared create" or path == "declared replay" then
        created = declared(args, frame)
    else
        created, err = framed(frame, NS .. "create", args)
    end
    local id
    local scope_error = variant == "empty prefixes" and empty_scope_errors[path]
    if scope_error then
        test.is_true(not created or created.success == false)
        test.contains(tostring(err or created.error), scope_error, tostring(err or created.error))
        if #query("SELECT component_id FROM kickside_components WHERE component_id=$1", {args.component_id}) == 0 then
            delete(creator, source)
            if args.custodian then delete(caller, args.custodian) end
            return
        end
        id = args.component_id
    else
        id = ok(created, err).component_id
    end
    local root = policy and source or id
    assert_creation(id, frame, root)
    test.eq(frame.component_id, source)
    local readable = variant ~= "empty prefixes" and (variant ~= "prefixes" or path ~= "import")
    assert_deferred(id, frame, root, readable)
    if policy then
        assert_denied(id, "execution root cannot replace the stored component", id)
        assert(groups.set_user_groups(authorizer, {DELEGATION_BASELINE}))
        assert_denied(id, "delegation is not live")
        assert(groups.set_user_groups(authorizer, {DELEGATION_BASELINE, DELEGATION_GROUP}))
        revoke_admin(source, authorizer)
        assert_denied(id, "recorded authorizer no longer has root ADMIN")
        revoke_grant(policy)
    end
    delete(creator, source)
    if policy then
        assert_denied(id, "recorded authorizer no longer has root ADMIN")
    else
        assert_deferred(id, frame, id, readable)
        if frame.link_id then
            execute("DELETE FROM kickside_external_links WHERE link_id=$1", {frame.link_id})
            assert_denied(id, "link")
        else
            revoke_admin(id, principal)
            if path == "owned child" then revoke_admin(args.custodian, principal) end
            assert_denied(id, "recorded authorizer no longer has root ADMIN")
        end
    end
    delete(caller, id)
    if args.custodian then delete(caller, args.custodian) end
end

local function converge(id)
    local summary = assert(provision.converge(security.actor(), security.scope()))
    local failures = {}
    for _, skipped in ipairs(summary.skipped) do
        if skipped.component_id == id then failures[#failures + 1] = skipped.reason end
    end
    return table.concat(failures, " | "),
        #query("SELECT id FROM kickside_thread WHERE id=$1", {id}),
        #query("SELECT id FROM kickside_projection WHERE thread_id=$1", {id})
end

local function assert_contract_methods(contract_id, expected)
    local methods = {}
    for _, method in ipairs(assert(registry.get(contract_id)).data.methods) do
        methods[#methods + 1] = method.name
    end
    table.sort(methods)
    table.sort(expected)
    test.eq(table.concat(methods, ","), table.concat(expected, ","),
        "classify each public method and exercise each creation path")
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
            test.after_each(function()
                for _, id in ipairs(accounts) do
                    execute("DELETE FROM kickside_external_links WHERE user_id=$1", {id})
                    execute("DELETE FROM app_user_bot_accounts WHERE user_id=$1", {id})
                    assert(lifecycle.delete_if_exists(id))
                end
                accounts = {}
            end)

            test.it("accounts for the published component and thread contract methods", function()
                assert_contract_methods("kickside.component:component_service", {
                    "register", "import", "adopt", "count", "delete", "export", "get", "get_access_context",
                    "get_access_context_by_meta", "get_secrets", "grant_subtree", "list", "list_access",
                    "list_children", "query", "revoke_subtree", "set_meta", "set_placement", "update",
                })
                assert_contract_methods("kickside.core:threads", {
                    "create", "emit", "ensure_thread", "upsert", "append_event", "append_events", "await_projection",
                    "delete", "find", "find_event_by_external", "get_projection_cursor", "list", "list_children",
                    "list_classes", "list_edges", "list_events", "list_projections", "observe_projection",
                    "pause_projection", "prune_boundary", "purge", "register_projection", "remove_projection",
                    "resume_projection", "retire_subjects", "update",
                })
            end)
            local paths = {"register", "owned child", "root attachment", "declared create", "declared replay",
                "import", "thread create", "thread upsert", "thread natural upsert", "thread ensure", "thread emit",
                "singleton first touch"}
            for _, path in ipairs(paths) do
                for _, variant in ipairs({"plain", "link", "prefixes", "empty prefixes", "root grant", "wildcard grant"}) do
                    test.it(path .. " preserves " .. variant .. " authority through deferred execution", function()
                        creation_case(path, variant)
                    end)
                end
            end

            test.it("converges the framed component's declared thread and projection", function()
                local _, caller = account()
                local a = register(caller)
                local b = ok(framed(stored(a), NS .. "create", {impl_id = NS .. "projected"})).component_id
                local before, before_threads, before_projections = converge(b)
                delete(caller, a)
                local after, after_threads, after_projections = converge(b)
                delete(caller, b)
                test.eq(before ~= "" and before or after, "", "before teardown: " .. before .. " | after teardown: " .. after)
                test.eq(before_threads, 1)
                test.eq(before_projections, 1)
                test.eq(after_threads, 1)
                test.eq(after_projections, 1)
            end)

            test.it("converges a delegated component while its authorizer holds ADMIN on the stored root", function()
                local authorizer, creator = account()
                local principal, caller = account()
                local a = register(creator)
                delegate(authorizer, principal)
                local policy = grant(authorizer, principal, a)
                local frame = stored(a)
                frame.principal = {kind = "user", id = principal}
                local b = ok(framed(frame, NS .. "create", {impl_id = NS .. "projected"})).component_id
                assert_creation(b, frame, a)
                local failure, threads, projections = converge(b)
                test.eq(failure, "")
                test.eq(threads, 1)
                test.eq(projections, 1)
                revoke_admin(a, authorizer)
                assert_denied(b, "recorded authorizer no longer has root ADMIN")
                delete(caller, b)
                delete(creator, a)
                revoke_grant(policy)
            end)

            test.it("keeps a writer's access to a shared component independent of the component they create", function()
                local _, owner = account()
                local member = account()
                local a, sibling = register(owner), register(owner)
                execute([[INSERT INTO kickside_component_access
                    (access_id,component_id,source_component_id,subject_type,subject_id,access_mask)
                    VALUES ($1,$2,$3,'user',$4,2)]], {uuid.v7(), a, a, member})
                local principal = {kind = "user", id = member}
                local frame = {version = 2, principal = principal, authorized_by = principal, component_id = a,
                    captured_at = identity.utc_now()}
                local actor = assert(security.new_actor(member, {execution_identity = frame}))
                local scope = assert(security.new_scope({assert(security.policy("app:test_runtime"))}))
                local caller = funcs.new():with_actor(actor):with_scope(scope)
                local b = register(caller)
                assert_creation(b, frame, b)
                test.is_false(ok(framed(stored(b), NS .. "work", {component_id = a})).readable)
                test.is_false(ok(framed(stored(b), NS .. "work", {component_id = sibling})).readable)
                local admin, admin_err = component.validate_identity_authorizer_admin(a, principal, {})
                test.is_nil(admin_err)
                test.is_false(admin)
                ok(framed(stored(b), NS .. "write_meta", {component_id = a, value = "before"}))
                local refused = assert(framed(stored(b), NS .. "write_meta", {component_id = sibling, value = "denied"}))
                test.is_false(refused.success)
                execute("DELETE FROM kickside_component_access WHERE component_id=$1 AND subject_id=$2", {a, member})
                refused = assert(framed(stored(b), NS .. "write_meta", {component_id = a, value = "after"}))
                test.is_false(refused.success)
                test.eq(query("SELECT value FROM kickside_component_meta WHERE component_id=$1 AND key='probe'", {a})[1].value,
                    "before")
                assert_deferred(b, frame, b, true)
                delete(caller, b)
                delete(owner, a)
                delete(owner, sibling)
            end)

            test.it("refuses private execution identity supplied to public registration", function()
                local _, caller = account()
                local source = register(caller)
                local id = uuid.v7()
                local denied = assert(caller:call(REGISTER, {impl_id = NS .. "plain", component_id = id,
                    private_context = {_execution_identity = stored(source)}}))
                test.is_false(denied.success)
                test.eq(#query("SELECT component_id FROM kickside_components WHERE component_id=$1", {id}), 0)
                delete(caller, source)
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

        end)
    end)(options)
end

return {run = run}
