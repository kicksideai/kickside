local test = require("test")
local uuid = require("uuid")
local uuid_v4 = uuid.v4
local json = require("json")
local funcs = require("funcs")
local sql = require("sql")
local errors = require("errors")
local security = require("security")
local registry = require("registry")
local time = require("time")
local workflow = require("workflow")
local version_publish = require("version_publish")
local runs = require("runs")
local types = require("types")
local client = require("client")
local consts = require("consts")
local data_reader = require("data_reader")
local node_reader = require("node_reader")
local commit_repo = require("commit_repo")
local engine_scaffold = require("engine_scaffold")
local execution_identity = require("execution_identity")
local trigger_reconcile = require("trigger_reconcile")

type Map = { [string]: any }

local sc = engine_scaffold.new({
    test = test,
    uuid = uuid,
    json = json,
    funcs = funcs,
    security = security,
    time = time,
    workflow = workflow,
    version_publish = version_publish,
    runs = runs,
    types = types,
    client = client,
    consts = consts,
    data_reader = data_reader,
    node_reader = node_reader,
    commit_repo = commit_repo,
})
local wid = sc.wid
local n = sc.n
local fixture = sc.fixture
local fn = sc.fn
local e = sc.e
local apply_and_publish = sc.apply_and_publish
local call_as = sc.call_as
local launch_as = sc.launch_as
local output_for = sc.output_for
local wait_terminal = sc.wait_terminal
local wait_nonterminal = sc.wait_nonterminal
local wait_for_data_type = sc.wait_for_data_type
local wait_await_signal = sc.wait_await_signal

local function create_component_workflow(actor_id: string, title: string): string
    local created, create_err = call_as(actor_id, { op = "workflow_component_create", title = title })
    test.is_nil(create_err)
    test.not_nil(created)
    test.eq((created :: Map).success, true)
    local id = tostring((created :: Map).workflow_id or "")
    test.is_true(id ~= "")
    return id
end

local function change_component_access(actor_id: string, workflow_id: string, op: string,
    subject_id: string, subject_type: string, access_mask: number?): ()
    local changed, change_err = call_as(actor_id, {
        op = op,
        workflow_id = workflow_id,
        subject_id = subject_id,
        subject_type = subject_type,
        access_mask = access_mask,
    })
    test.is_nil(change_err)
    test.not_nil(changed)
    test.eq((changed :: Map).success, true)
end

local function stored_identity(dataflow_id: string): Map
    local db, db_err = sql.get("app:db")
    test.is_nil(db_err)
    if not db then error("test database unavailable") end
    local rows, read_err = db:query(
        "SELECT execution_identity_json FROM workflow_runs WHERE dataflow_id=$1", { dataflow_id })
    db:release()
    test.is_nil(read_err)
    local decoded, decode_err = json.decode(tostring(rows[1].execution_identity_json))
    test.is_nil(decode_err)
    return decoded :: Map
end

-- Keep the workflow a real registered component while separating its durable
-- administrator from the principal that is allowed to run it.  The anchor
-- can change the runner's grant after the run has parked.
local function separate_workflow_access(actor_id: string, workflow_id: string): string
    local user_repo = require("user_repo")
    local user_groups_repo = require("user_groups_repo")
    local anchor_id = "await-access-anchor-" .. uuid_v4()
    local anchor, anchor_err = user_repo.create_passwordless({
        user_id = anchor_id, email = anchor_id .. "@test.local",
        full_name = "Await access anchor", status = "active",
    })
    test.is_nil(anchor_err)
    test.not_nil(anchor)
    test.not_nil(user_groups_repo.assign_user_to_group(anchor_id, "wippy.security:process"))
    change_component_access(actor_id, workflow_id, "workflow_component_grant", anchor_id, "user", 15)
    change_component_access(actor_id, workflow_id, "workflow_component_revoke", actor_id, "user")
    change_component_access(anchor_id, workflow_id, "workflow_component_grant", actor_id, "user", 1)
    return anchor_id
end

local function define_tests()
    test.describe("Workflow compiler live dataflow execution: branches, Awaits and items", function()


        test.it("routes an opaque Await payload through its provider-declared output ports", function()
            local id = wid()
            local actor_id = "await-route-" .. uuid_v4()
            apply_and_publish(id, {
                fixture("t"),
                n("h", "block", { ref = "app:block.test_external_wait", config = {} }),
                fn("a", { ref = "app:engine_arm_a" }),
                fn("b", { ref = "app:engine_arm_b" }),
            }, {
                e("e0", "t", "h"),
                e("continue", "h", "a", { source_port = "then" }),
                e("stop", "h", "b", { source_port = "else" }),
            })

            local launched, c = launch_as(actor_id, id, { amount = 3 }, "sync")
            local dataflow_id = tostring((launched :: Map).dataflow_id)
            wait_nonterminal(c, dataflow_id)
            local signal = wait_await_signal(dataflow_id)
            local resumed, resume_err = c:signal(dataflow_id, tostring(signal.signal_id), {
                outcome = "stop",
                provider_value = { arbitrary = true },
            })
            test.is_nil(resume_err)
            test.not_nil(resumed)
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)
            local output = output_for(c, dataflow_id).result :: Map
            test.eq(output.arm, "B")
            test.eq((output.source :: Map).outcome, "stop")
            test.eq((((output.source :: Map).provider_value :: Map).arbitrary), true)
        end)

        test.it("keeps a direct Await pending when the registered workflow loses live READ", function()
            local user_repo = require("user_repo")
            local user_groups_repo = require("user_groups_repo")
            local actor_id = "await-workflow-read-" .. uuid_v4()
            local user, user_err = user_repo.create_passwordless({
                user_id = actor_id, email = actor_id .. "@test.local",
                full_name = "Await workflow READ test", status = "active",
            })
            test.is_nil(user_err)
            test.not_nil(user)
            test.not_nil(user_groups_repo.assign_user_to_group(actor_id, "wippy.security:process"))

            local id = create_component_workflow(actor_id, "Await current workflow access")
            apply_and_publish(id, {
                fixture("t"), n("h", "block", { ref = "app:block.test_external_wait", config = {} }),
                fn("a", { ref = "app:engine_arm_a" }),
            }, { e("e0", "t", "h"), e("continue", "h", "a", { source_port = "then" }) })
            local anchor_id = separate_workflow_access(actor_id, id)

            local launched, c = launch_as(actor_id, id, { amount = 55 }, "sync")
            local dataflow_id = tostring((launched :: Map).dataflow_id)
            wait_nonterminal(c, dataflow_id)
            local signal = wait_await_signal(dataflow_id)
            test.is_nil((stored_identity(dataflow_id)).component_id)

            local payload = { outcome = "continue", retained = true }
            change_component_access(anchor_id, id, "workflow_component_revoke", actor_id, "user")
            local denied, deny_err = funcs.call("kickside.blocks:resume", {
                dataflow_id = dataflow_id, signal_id = tostring(signal.signal_id), payload = payload,
            })
            test.is_nil(denied)
            test.not_nil(deny_err)
            test.is_true(errors.is(deny_err, errors.PERMISSION_DENIED), tostring(deny_err))
            test.contains(tostring(deny_err), "workflow READ")
            wait_nonterminal(c, dataflow_id)

            change_component_access(anchor_id, id, "workflow_component_grant", actor_id, "user", 1)
            local resumed, resume_err = funcs.call("kickside.blocks:resume", {
                dataflow_id = dataflow_id, signal_id = tostring(signal.signal_id), payload = payload,
            })
            test.is_nil(resume_err)
            test.eq((resumed :: Map).ok, true)
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)
            test.eq(((output_for(c, dataflow_id).result :: Map).source :: Map).retained, true)
        end)

        test.it("checks the workflow rather than a distinct component execution root", function()
            local user_repo = require("user_repo")
            local user_groups_repo = require("user_groups_repo")
            local actor_id = "await-component-root-" .. uuid_v4()
            local user, user_err = user_repo.create_passwordless({
                user_id = actor_id, email = actor_id .. "@test.local",
                full_name = "Await component root test", status = "active",
            })
            test.is_nil(user_err)
            test.not_nil(user)
            test.not_nil(user_groups_repo.assign_user_to_group(actor_id, "wippy.security:process"))

            local id = create_component_workflow(actor_id, "Await admitted workflow")
            local component_root = create_component_workflow(actor_id, "Await component root")
            apply_and_publish(id, {
                fixture("t"), n("h", "block", { ref = "app:block.test_external_wait", config = {} }),
                fn("a", { ref = "app:engine_arm_a" }),
            }, { e("e0", "t", "h"), e("continue", "h", "a", { source_port = "then" }) })
            local anchor_id = separate_workflow_access(actor_id, id)

            local identity = {
                version = 2,
                principal = { kind = "user", id = actor_id },
                authorized_by = { kind = "user", id = actor_id },
                component_id = component_root,
                captured_at = "2026-10-24T00:00:00Z",
            }
            local launched, c = launch_as(actor_id, id, { amount = 89 }, "sync", {
                execution_identity = identity,
            })
            local dataflow_id = tostring((launched :: Map).dataflow_id)
            wait_nonterminal(c, dataflow_id)
            local signal = wait_await_signal(dataflow_id)
            test.eq((stored_identity(dataflow_id)).component_id, component_root)

            local payload = { outcome = "continue", component_root = true }
            change_component_access(anchor_id, id, "workflow_component_revoke", actor_id, "user")
            local denied, deny_err = funcs.call("kickside.blocks:resume", {
                dataflow_id = dataflow_id, signal_id = tostring(signal.signal_id), payload = payload,
            })
            test.is_nil(denied)
            test.not_nil(deny_err)
            test.is_true(errors.is(deny_err, errors.PERMISSION_DENIED), tostring(deny_err))
            test.contains(tostring(deny_err), "workflow READ")
            wait_nonterminal(c, dataflow_id)

            change_component_access(anchor_id, id, "workflow_component_grant", actor_id, "user", 1)
            local resumed, resume_err = funcs.call("kickside.blocks:resume", {
                dataflow_id = dataflow_id, signal_id = tostring(signal.signal_id), payload = payload,
            })
            test.is_nil(resume_err)
            test.eq((resumed :: Map).ok, true)
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)
            test.eq(((output_for(c, dataflow_id).result :: Map).source :: Map).component_root, true)
        end)

        test.it("keeps a delegated bot Await pending when delegation is revoked and resumes on restore", function()
            local user_repo = require("user_repo")
            local user_groups_repo = require("user_groups_repo")
            local bot_id = "await-delegated-bot-" .. uuid_v4()
            local authorizer_id = "await-authorizer-" .. uuid_v4()
            local authorizer_group = "app:await_delegator_" .. uuid_v4():gsub("-", "")
            local base_policy_id = "app:await_delegator_base_" .. uuid_v4():gsub("-", "")
            local delegation_policy_id = execution_identity.delegation_policy_id("user", bot_id, "*")
            local delegation_bytes = execution_identity.delegation_bytes("user", bot_id, "*")
            local delegation_entry: Map = {
                id = delegation_policy_id,
                kind = "security.policy",
                meta = { managed_by = "kickside.security", intent = "execution_delegation" },
                data = {
                    groups = { authorizer_group },
                    policy = {
                        actions = execution_identity.DELEGATE_ACTION,
                        resources = "*",
                        effect = "allow",
                        conditions = { { field = "resource", operator = "eq", value = delegation_bytes } },
                    },
                },
            }

            local function apply_policies(fn_edit: (any) -> ()): ()
                local before, before_err = trigger_reconcile.trigger()
                test.is_nil(before_err, tostring(before_err))
                test.not_nil(before)
                local changes = (registry.snapshot() :: any):changes()
                fn_edit(changes)
                local _, apply_err = changes:apply()
                test.is_nil(apply_err, tostring(apply_err))
                local after, after_err = trigger_reconcile.trigger()
                test.is_nil(after_err, tostring(after_err))
                test.not_nil(after)
            end

            local bot, bot_err = user_repo.create_passwordless({
                user_id = bot_id, email = bot_id .. "@test.local",
                full_name = "Await delegated bot", status = "active",
            })
            test.is_nil(bot_err)
            test.not_nil(bot)
            test.not_nil(user_groups_repo.assign_user_to_group(bot_id, "wippy.security:process"))

            local authorizer, auth_err = user_repo.create_passwordless({
                user_id = authorizer_id, email = authorizer_id .. "@test.local",
                full_name = "Await delegating authorizer", status = "active",
            })
            test.is_nil(auth_err)
            test.not_nil(authorizer)
            apply_policies(function(changes: any)
                changes:create({
                    id = base_policy_id,
                    kind = "security.policy",
                    data = {
                        groups = { authorizer_group },
                        policy = { actions = "component.read", resources = "app:none", effect = "allow" },
                    },
                })
                changes:create(delegation_entry)
            end)
            test.not_nil(user_groups_repo.assign_user_to_group(authorizer_id, authorizer_group))

            local id = create_component_workflow(bot_id, "Await delegated workflow")
            apply_and_publish(id, {
                fixture("t"),
                n("h", "block", { ref = "app:block.test_external_wait", config = {} }),
                fn("a", { ref = "app:engine_arm_a" }),
            }, { e("e0", "t", "h"), e("continue", "h", "a", { source_port = "then" }) })

            local identity: Map = {
                version = 2,
                principal = { kind = "user", id = bot_id },
                authorized_by = { kind = "user", id = authorizer_id },
                captured_at = "2026-10-24T00:00:00Z",
            }
            local launched, c = launch_as(bot_id, id, { amount = 73 }, "sync", {
                execution_identity = identity,
            })
            local dataflow_id = tostring((launched :: Map).dataflow_id)
            wait_nonterminal(c, dataflow_id)
            local signal = wait_await_signal(dataflow_id)
            local before_identity = stored_identity(dataflow_id)
            test.eq((before_identity.principal :: Map).id, bot_id)
            test.eq((before_identity.authorized_by :: Map).id, authorizer_id)
            local before_json = json.encode(before_identity)

            local reader_id = "await-reader-" .. uuid_v4()
            for _, person in ipairs({ authorizer_id, reader_id }) do
                change_component_access(bot_id, id, "workflow_component_grant", person, "user")
            end
            local answered_at = "/answers/" .. dataflow_id .. "/" .. tostring(signal.signal_id)
            for person, link in pairs({ [authorizer_id] = answered_at, [bot_id] = answered_at, [reader_id] = "" }) do
                local in_state, in_detail = sc.answer_links(person, launched :: Map, id)
                test.eq(in_state or "", link, person)
                test.eq(in_detail or "", link, person)
            end

            local payload: Map = { outcome = "continue", delegated = true }
            apply_policies(function(changes: any)
                changes:delete(delegation_policy_id)
            end)
            local denied, deny_err = funcs.call("kickside.blocks:resume", {
                dataflow_id = dataflow_id, signal_id = tostring(signal.signal_id), payload = payload,
            })
            test.is_nil(denied)
            test.not_nil(deny_err)
            test.is_true(errors.is(deny_err, errors.PERMISSION_DENIED), tostring(deny_err))
            test.contains(tostring(deny_err), "delegation")
            wait_nonterminal(c, dataflow_id)
            test.eq(wait_await_signal(dataflow_id).signal_id, signal.signal_id)
            test.eq(json.encode(stored_identity(dataflow_id)), before_json)

            apply_policies(function(changes: any)
                changes:create(delegation_entry)
            end)
            local resumed, resume_err = funcs.call("kickside.blocks:resume", {
                dataflow_id = dataflow_id, signal_id = tostring(signal.signal_id), payload = payload,
            })
            test.is_nil(resume_err, tostring(resume_err))
            test.eq((resumed :: Map).ok, true)
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)
            test.eq(((output_for(c, dataflow_id).result :: Map).source :: Map).delegated, true)
            test.eq(json.encode(stored_identity(dataflow_id)), before_json)

            apply_policies(function(changes: any)
                changes:delete(delegation_policy_id)
                changes:delete(base_policy_id)
            end)
        end)

        test.it("executes a post-Await effect under the delegated bot identity from a member caller frame", function()
            local user_repo = require("user_repo")
            local user_groups_repo = require("user_groups_repo")
            local bot_id = "await-effect-bot-" .. uuid_v4()
            local member_id = "await-effect-member-" .. uuid_v4()
            local member_deny_group = "app:await_member_deny_" .. uuid_v4():gsub("-", "")
            local deny_policy_id = "app:await_member_deny_" .. uuid_v4():gsub("-", "")
            local delegation_policy_id = execution_identity.delegation_policy_id("user", bot_id, "*")
            local delegation_bytes = execution_identity.delegation_bytes("user", bot_id, "*")

            local bot, bot_err = user_repo.create_passwordless({
                user_id = bot_id, email = bot_id .. "@test.local",
                full_name = "Await effect bot", status = "active",
            })
            test.is_nil(bot_err)
            test.not_nil(bot)
            test.not_nil(user_groups_repo.assign_user_to_group(bot_id, "wippy.security:process"))

            local member, member_err = user_repo.create_passwordless({
                user_id = member_id, email = member_id .. "@test.local",
                full_name = "Await effect member", status = "active",
            })
            test.is_nil(member_err)
            test.not_nil(member)
            local setup_before, setup_before_err = trigger_reconcile.trigger()
            test.is_nil(setup_before_err, tostring(setup_before_err))
            test.not_nil(setup_before)
            local setup_changes = (registry.snapshot() :: any):changes()
            setup_changes:create({
                id = deny_policy_id,
                kind = "security.policy",
                data = {
                    groups = { member_deny_group },
                    policy = { actions = "manual.effect", resources = "app:await_bot_effect", effect = "deny" },
                },
            })
            setup_changes:create({
                id = delegation_policy_id,
                kind = "security.policy",
                meta = { managed_by = "kickside.security", intent = "execution_delegation" },
                data = {
                    groups = { member_deny_group },
                    policy = {
                        actions = execution_identity.DELEGATE_ACTION,
                        resources = "*",
                        effect = "allow",
                        conditions = { { field = "resource", operator = "eq", value = delegation_bytes } },
                    },
                },
            })
            test.is_nil(select(2, setup_changes:apply()))
            local setup_after, setup_after_err = trigger_reconcile.trigger()
            test.is_nil(setup_after_err, tostring(setup_after_err))
            test.not_nil(setup_after)
            test.not_nil(user_groups_repo.assign_user_to_group(member_id, "wippy.security:process"))
            test.not_nil(user_groups_repo.assign_user_to_group(member_id, member_deny_group))

            local control_wf = create_component_workflow(member_id, "Member denied effect workflow")
            apply_and_publish(control_wf, {
                fixture("t"),
                n("effect", "block", { ref = "app:block.engine_delegated_effect", config = {} }),
            }, { e("e0", "t", "effect") })
            local control_launch, control_client = launch_as(member_id, control_wf, { text = "human control" }, "sync")
            local control_df = tostring((control_launch :: Map).dataflow_id)
            test.eq(wait_terminal(control_client, control_df), consts.STATUS.COMPLETED_FAILURE)
            local control_identity = stored_identity(control_df)
            test.eq((control_identity.principal :: Map).id, member_id)
            test.eq((control_identity.authorized_by :: Map).id, member_id)

            local bot_wf = create_component_workflow(bot_id, "Delegated bot Await effect workflow")
            apply_and_publish(bot_wf, {
                fixture("t"),
                n("h", "block", { ref = "app:block.test_external_wait", config = {} }),
                n("effect", "block", { ref = "app:block.engine_delegated_effect", config = {} }),
            }, { e("e0", "t", "h"), e("continue", "h", "effect", { source_port = "then" }) })
            local delegated: Map = {
                version = 2,
                principal = { kind = "user", id = bot_id },
                authorized_by = { kind = "user", id = member_id },
                captured_at = "2026-10-24T00:00:00Z",
            }
            local bot_launch, bot_client = launch_as(bot_id, bot_wf, { text = "published input" }, "sync", {
                execution_identity = delegated,
            })
            local bot_df = tostring((bot_launch :: Map).dataflow_id)
            wait_nonterminal(bot_client, bot_df)
            local signal = wait_await_signal(bot_df)
            local before_identity = stored_identity(bot_df)
            local before_json = json.encode(before_identity)
            test.eq((before_identity.principal :: Map).id, bot_id)
            test.eq((before_identity.authorized_by :: Map).id, member_id)

            local member_actor, member_actor_err = security.new_actor(member_id, { user_id = member_id })
            test.is_nil(member_actor_err)
            local member_scope, member_scope_err = security.named_scope("wippy.security:process")
            test.is_nil(member_scope_err)
            local resumed, resume_err = funcs.new()
                :with_actor(member_actor)
                :with_scope(member_scope)
                :call("kickside.blocks:resume", {
                    dataflow_id = bot_df,
                    signal_id = tostring(signal.signal_id),
                    payload = { outcome = "continue", reason = "human decision" },
                })
            test.is_nil(resume_err, tostring(resume_err))
            test.eq((resumed :: Map).ok, true)
            test.eq(wait_terminal(bot_client, bot_df), consts.STATUS.COMPLETED_SUCCESS)
            local output = output_for(bot_client, bot_df).result :: Map
            test.eq(output.actor_id, bot_id)
            test.eq(((output.identity :: Map).principal :: Map).id, bot_id)
            test.eq(((output.identity :: Map).authorized_by :: Map).id, member_id)
            test.eq((output.source :: Map).reason, "human decision")
            test.eq(json.encode(stored_identity(bot_df)), before_json)

            local cleanup_changes = (registry.snapshot() :: any):changes()
            cleanup_changes:delete(delegation_policy_id)
            cleanup_changes:delete(deny_policy_id)
            test.is_nil(select(2, cleanup_changes:apply()))
            local cleanup_after, cleanup_after_err = trigger_reconcile.trigger()
            test.is_nil(cleanup_after_err, tostring(cleanup_after_err))
            test.not_nil(cleanup_after)
        end)

        test.it("resumes a parked Await under stored identity without an ambient caller", function()
            local user_repo = require("user_repo")
            local user_lifecycle_repo = require("user_lifecycle_repo")
            local user_groups_repo = require("user_groups_repo")
            local id = wid()
            local actor_id = "await-callback-" .. uuid_v4()
            local user, user_err = user_repo.create_passwordless({
                user_id = actor_id,
                email = actor_id .. "@test.local",
                full_name = "Await Resume Test",
                status = "active",
            })
            test.is_nil(user_err)
            test.not_nil(user)
            local assigned, group_err = user_groups_repo.assign_user_to_group(
                actor_id, "wippy.security:process")
            test.is_nil(group_err)
            test.not_nil(assigned)
            apply_and_publish(id, {
                fixture("t"),
                n("h", "block", { ref = "app:block.test_external_wait", config = {} }),
                fn("a", { ref = "app:engine_arm_a" }),
                fn("b", { ref = "app:engine_arm_b" }),
            }, {
                e("e0", "t", "h"),
                e("continue", "h", "a", { source_port = "then" }),
                e("stop", "h", "b", { source_port = "else" }),
            })

            local launched, c = launch_as(actor_id, id, { amount = 21 }, "sync")
            local dataflow_id = tostring((launched :: Map).dataflow_id)
            wait_nonterminal(c, dataflow_id)
            local signal = wait_await_signal(dataflow_id)

            -- Deletion admission must preserve the live wait and saved run identity.
            local refused, refusal_err = call_as(actor_id, {op="agent_tool_delete", workflow_id=id})
            test.is_nil(refusal_err, tostring(refusal_err))
            test.is_false(refused.success)
            test.eq(refused.error:kind(), errors.CONFLICT)
            test.eq(refused.error:details().code, "workflow_runs_active")
            test.eq(wait_await_signal(dataflow_id).signal_id, signal.signal_id)

            local db, db_err = sql.get("app:db")
            test.is_nil(db_err)
            if not db then error("test database unavailable") end
            local rows, read_err = db:query(
                "SELECT execution_identity_json FROM workflow_runs WHERE dataflow_id=$1", { dataflow_id })
            db:release()
            test.is_nil(read_err)
            local stored, decode_err = json.decode(tostring(rows[1].execution_identity_json))
            test.is_nil(decode_err)
            test.eq((stored :: Map).version, 2)
            test.eq(((stored :: Map).principal :: Map).id, actor_id)

            local suspended, suspend_err = user_lifecycle_repo.update(actor_id, { status = "suspended" })
            test.is_nil(suspend_err)
            test.not_nil(suspended)
            local denied, deny_err = funcs.call("kickside.blocks:resume", {
                dataflow_id = dataflow_id,
                signal_id = tostring(signal.signal_id),
                payload = { outcome = "continue", recovered = true },
            })
            test.is_nil(denied)
            test.not_nil(deny_err)
            test.contains(tostring(deny_err), "inactive")
            wait_nonterminal(c, dataflow_id)
            local restored, restore_err = user_lifecycle_repo.update(actor_id, { status = "active" })
            test.is_nil(restore_err)
            test.not_nil(restored)

            -- Component callbacks have no ambient HTTP actor. The resume entry
            -- resolves the run's immutable v2 identity, even when the callback
            -- happens to carry a different ambient test actor.
            local resumed, resume_err = funcs.call("kickside.blocks:resume", {
                dataflow_id = dataflow_id,
                signal_id = tostring(signal.signal_id),
                payload = { outcome = "continue", recovered = true },
            })
            test.is_nil(resume_err)
            test.eq((resumed :: Map).ok, true)
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)
            local output = output_for(c, dataflow_id).result :: Map
            test.eq(output.arm, "A")
            test.eq((output.source :: Map).recovered, true)
            test.not_nil(wait_for_data_type(dataflow_id, "node.yield"))
        end)





    end)
end


local run_cases = test.run_cases(define_tests)
local function run_flow_control(options)
    return run_cases(options)
end

return { run_flow_control = run_flow_control }
