-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local security = require("security")
local admin = require("admin_repo")
local groups = require("user_groups_repo")
local sources = require("user_group_sources_repo")
local lifecycle = require("user_lifecycle_repo")
local consts = require("user_consts")
local session = require("session")
local directory = require("directory")
local lookup = require("subject_lookup")
local sql = require("sql")
local uuid = require("uuid")
local funcs = require("funcs")
local users = require("user_repo")
local scope_store = require("scope_store")
local trigger_reconcile = require("trigger_reconcile")

local OLD, MEMBER, CUSTOM = "test:former_members", "test:member", "test:restricted_role"
local BASE = "app.security:user"
local NARROW_BASE = "app.security:run_as_membership_baseline"
local SLUG = "membership_upgrade_role"
local STORED = "kickside.security.scopes:" .. SLUG
local ROLE, INHERITED = "test:module_role", "test:inherited_role"
local EXTRA, DECLARED = "app:member_upgrade_extra", "app:member_upgrade_declaration"

local function fixture(run)
    local membership = assert(registry.get("kickside.users:membership_config"))
    local baseline = assert(registry.get("kickside.users.env:baseline_group_id"))
    local changed_baseline = {}
    for k, v in pairs(baseline.data) do changed_baseline[k] = v end
    changed_baseline.default = BASE
    local changes = assert(registry.snapshot()):changes()
    changes:update({id = membership.id, kind = membership.kind,
        meta = {aliases = {[OLD] = MEMBER}}, data = membership.data})
    changes:update({id = baseline.id, kind = baseline.kind, meta = baseline.meta, data = changed_baseline})
    changes:create({id = "app:member_upgrade_access", kind = "security.policy", data = {
        groups = {OLD, MEMBER}, policy = {actions = "access", resources = "app:member_upgrade", effect = "allow"}}})
    changes:create({id = "app:member_upgrade_custom", kind = "security.policy", data = {
        groups = {CUSTOM}, policy = {actions = "access", resources = "app:restricted_upgrade", effect = "allow"}}})
    test.is_nil(select(2, changes:apply()))
    local created = {}
    local function account(suffix, roles)
        local id = "membership_upgrade_" .. suffix
        local user, err = admin.create({user_id = id, email = id .. "@test.local", password = "testpass123", status = "active"}, roles)
        test.is_nil(err)
        test.not_nil(user)
        created[#created + 1] = id
        return id
    end
    local ok, failure = pcall(run, account, created)
    for _, id in ipairs(created) do test.not_nil((lifecycle.delete(id))) end
    changes = assert(registry.snapshot()):changes()
    changes:update(membership)
    changes:update(baseline)
    changes:delete("app:member_upgrade_access")
    changes:delete("app:member_upgrade_custom")
    for _, id in ipairs({"app:member_upgrade_extra", "app:member_upgrade_declaration", "test:module_role"}) do
        if registry.get(id) then changes:delete(id) end
    end
    test.is_nil(select(2, changes:apply()))
    if not ok then error(failure) end
end

local function set_aliases(aliases)
    local membership = assert(registry.get("kickside.users:membership_config"))
    local changes = assert(registry.snapshot()):changes()
    changes:update({id = membership.id, kind = membership.kind, meta = {aliases = aliases}, data = membership.data})
    test.is_nil(select(2, changes:apply()))
end

local function set_baseline(group: string)
    local baseline = assert(registry.get("kickside.users.env:baseline_group_id"))
    local data = {}
    for key, value in pairs(baseline.data) do data[key] = value end
    data.default = group
    local changes = assert(registry.snapshot()):changes()
    changes:update({id = baseline.id, kind = baseline.kind, meta = baseline.meta, data = data})
    test.is_nil(select(2, changes:apply()))
end

local function save_stored_role(enabled: boolean)
    test.is_nil(select(2, scope_store.upsert({slug = SLUG, policies = {}, enabled = enabled}, "tester")))
    test.is_nil(select(2, trigger_reconcile.trigger()))
end

-- name_role adds the policy that names a role; remove_role takes it out, as removing its module does.
local function name_role(role: string)
    local changes = assert(registry.snapshot()):changes()
    changes:create({id = EXTRA, kind = "security.policy", data = {
        groups = {role}, policy = {actions = "access", resources = "app:module_role", effect = "allow"}}})
    test.is_nil(select(2, changes:apply()))
end

local function remove_role()
    local changes = assert(registry.snapshot()):changes()
    changes:delete(EXTRA)
    test.is_nil(select(2, changes:apply()))
end

local function declare(entry: any)
    local changes = assert(registry.snapshot()):changes()
    changes:create(entry)
    test.is_nil(select(2, changes:apply()))
end

-- holds checks the sharing groups and rights of a person in the live lookup and in a new sign-in.
local function holds(id, expected, rights, step)
    local live = lookup.lookup({subject_id = id, authority_only = true})
    test.is_nil(live.error, step)
    local policies = {}
    for _, policy in ipairs(live.scope_policy_ids) do policies[#policies + 1] = assert(security.policy(policy)) end
    local minted, mint_err = session.mint(assert(groups.get_user_with_groups(id)))
    test.is_nil(mint_err, step)
    for _, seen in ipairs({
        {actor = assert(security.new_actor(id, live.meta)), scope = assert(security.new_scope(policies)), groups = live.groups},
        {actor = minted.actor, scope = minted.scope, groups = minted.actor:meta().security_groups},
    }) do
        local member = {}
        for _, group in ipairs(seen.groups) do member[group] = true end
        for group, held in pairs(expected) do test.eq(member[group] == true, held, step .. ": " .. group) end
        for resource, decision in pairs(rights) do
            test.eq(seen.scope:evaluate(seen.actor, "access", resource), decision, step .. ": " .. resource)
        end
    end
end

return test.run_cases(function()
    test.describe("default role consolidation", function()
        test.after_each(function()
            test.is_nil(select(2, scope_store.delete(SLUG)))
            test.is_nil(select(2, trigger_reconcile.trigger()))
        end)
        test.it("keeps a deferred credential's access to signed-in shares after consolidation", function()
            fixture(function(account)
                local id = account("deferred", {OLD, MEMBER, BASE})
                local cid = uuid.v4()
                local db = assert(sql.get("app:db"))
                assert(db:execute("INSERT INTO kickside_components (component_id,impl_id,private_context) VALUES ($1,$2,$3)", {cid, "app:bot_test_root", "{}"}))
                assert(db:execute("INSERT INTO kickside_component_ancestor (component_id,ancestor_id,depth) VALUES ($1,$2,0)", {cid, cid}))
                assert(db:execute("INSERT INTO kickside_component_access (access_id,component_id,source_component_id,subject_id,subject_type,access_mask) VALUES ($1,$2,$3,$4,'group',1)", {uuid.v4(), cid, cid, BASE}))
                db:release()
                local function read_shared(subject_id)
                    local selected = subject_id or id
                    local live = lookup.lookup({subject_id = selected, authority_only = true})
                    test.is_nil(live.error)
                    local actor = assert(security.new_actor(selected, live.meta))
                    local scope = assert(security.new_scope({assert(security.policy("app:test_runtime"))}))
                    return funcs.new():with_actor(actor):with_scope(scope):call("kickside.users:membership_upgrade_acl_probe", {id = cid})
                end
                local access, before_err = read_shared()
                test.is_nil(before_err)
                test.eq(access, true, "shared record is readable before consolidation")
                test.not_nil((sources.upgrade_memberships(OLD, MEMBER)))
                local after, after_err = read_shared()
                local bot = account("deferred_bot", {MEMBER})
                db = assert(sql.get("app:db"))
                assert(db:execute("INSERT INTO app_user_bot_accounts (user_id,created_by,created_at) VALUES ($1,$2,$3)", {bot, id, "2026-01-01T00:00:00Z"}))
                db:release()
                local bot_access, bot_err = read_shared(bot)
                db = assert(sql.get("app:db"))
                assert(db:execute("DELETE FROM kickside_components WHERE component_id=$1", {cid}))
                db:release()
                test.is_nil(after_err)
                test.eq(after, true, "deferred identity retains the signed-in sharing subject after consolidation")
                test.is_nil(bot_err)
                test.eq(bot_access, false, "an authority-only bot does not gain signed-in sharing access")
            end)
        end)
        test.it("stores only the selected role on a new account and supplies signed-in access at login", function()
            fixture(function(account)
                local id = account("new", {MEMBER, BASE})
                local user = assert(groups.get_user_with_groups(id))
                local minted, mint_err = session.mint(user)
                test.is_nil(mint_err)
                test.not_nil(minted)
                test.eq(table.concat(assert(groups.get_user_groups(id)).groups, ","), MEMBER)
                test.eq(minted.scope:evaluate(minted.actor, "access", "app:member_upgrade"), "allow")
                local subjects = {}
                for _, group in ipairs(minted.actor:meta().security_groups) do subjects[group] = true end
                test.eq(subjects[OLD], true, "retired role ACLs remain usable")
                test.eq(subjects[BASE], true, "signed-in ACLs remain usable")
            end)
        end)

        test.it("replaces the former default and keeps custom roles and live sessions", function()
            fixture(function(account)
                local id = account("existing", {OLD, MEMBER, BASE, CUSTOM})
                local current = assert(groups.get_user_with_groups(id))
                local minted = assert(session.mint(current))
                local upgraded, err = sources.upgrade_memberships(OLD, MEMBER)
                test.is_nil(err)
                test.not_nil(upgraded)
                local assigned = assert(groups.get_user_groups(id)).groups
                table.sort(assigned)
                test.eq(table.concat(assigned, ","), MEMBER .. "," .. CUSTOM)
                local tokens = assert(security.token_store("kickside.users.security:tokens"))
                local actor, _, token_err = tokens:validate(minted.token)
                tokens:close()
                test.is_nil(token_err)
                test.eq(actor:id(), id)
                local validated_groups = {}
                for _, group in ipairs(actor:meta().security_groups) do validated_groups[group] = true end
                test.eq(validated_groups[OLD], true, "live credential validation retains retired-role ACLs")
                test.eq(validated_groups[BASE], true)
                local live, live_err = directory.groups({id = id})
                test.is_nil(live_err)
                test.eq(live.active, true)
                local acl_groups = {}
                for _, group in ipairs(live.groups) do acl_groups[group] = true end
                test.eq(acl_groups[OLD], true, "live record ACL lookup retains the former role id")
                test.eq(acl_groups[BASE], true)
                test.eq(assert(sources.upgrade_memberships(OLD, MEMBER)).upgraded, 0)
            end)
        end)

        test.it("does not enroll a restricted account into Member", function()
            fixture(function(account)
                local id = account("restricted", {BASE, CUSTOM})
                test.not_nil((sources.upgrade_memberships(OLD, MEMBER)))
                test.eq(table.concat(assert(groups.get_user_groups(id)).groups, ","), CUSTOM)
            end)
        end)

        test.it("never materializes the inherited scope through manual or provider membership writers", function()
            fixture(function(account, created)
                local id = account("writers", {CUSTOM})
                test.eq(assert(groups.assign_user_to_group(id, BASE)).assigned, false)
                test.not_nil((admin.update(id, {}, {CUSTOM, BASE})))
                local synced = assert(sources.write_sourced_plan(id, "sso:fixture", {BASE, MEMBER}, {}))
                test.eq(synced.groups_added, 1)
                local assigned = assert(groups.get_user_groups(id)).groups
                table.sort(assigned)
                test.eq(table.concat(assigned, ","), MEMBER .. "," .. CUSTOM)
                test.eq(assert(sources.initialize_default_group(BASE, "fixture:implicit-baseline")).groups_added, 0)

                local pending = assert(users.create_passwordless({email = "membership_upgrade_sso@test.local",
                    full_name = "Synthetic SSO account", status = consts.USER_STATUS.PENDING}))
                created[#created + 1] = pending.user_id
                local completed = assert(sources.complete_passwordless_provisioning(
                    pending.user_id, BASE, "sso:fixture", {BASE, MEMBER}))
                test.eq(completed.status, consts.USER_STATUS.ACTIVE)
                test.eq(table.concat(assert(groups.get_user_groups(pending.user_id)).groups, ","), MEMBER)

                local bot = assert(admin.create_bot("Synthetic explicit baseline bot", {BASE}))
                created[#created + 1] = bot.user_id
                test.eq(table.concat(assert(groups.get_user_groups(bot.user_id)).groups, ","), BASE)
            end)
        end)

        test.it("removes historical human copies once and preserves explicit bot memberships", function()
            fixture(function()
                local db = assert(sql.get("app:db"))
                local tx = assert(db:begin())
                local ok, failure = pcall(function()
                    assert(tx:execute("CREATE TEMP TABLE app_user_groups (user_id TEXT, group_id TEXT)"))
                    assert(tx:execute("CREATE TEMP TABLE app_user_bot_accounts (user_id TEXT PRIMARY KEY)"))
                    assert(tx:execute("INSERT INTO app_user_bot_accounts (user_id) VALUES ('test-bot')"))
                    assert(tx:execute([[INSERT INTO app_user_groups (user_id,group_id)
                        VALUES ('test-human',$1), ('test-human',$2), ('test-bot',$1)]], {BASE, MEMBER}))
                    test.eq(assert(sources.remove_implicit_baseline_in(tx)), 1)
                    test.eq(assert(sources.remove_implicit_baseline_in(tx)), 0)
                    local rows = assert(tx:query("SELECT user_id,group_id FROM app_user_groups ORDER BY user_id"))
                    test.eq(#rows, 2)
                    test.eq(rows[1].user_id, "test-bot")
                    test.eq(rows[1].group_id, BASE)
                    test.eq(rows[2].user_id, "test-human")
                    test.eq(rows[2].group_id, MEMBER)
                end)
                tx:rollback()
                db:release()
                if not ok then error(failure) end
            end)
        end)

        test.it("refuses a replacement that would drop an old role's extra authority", function()
            fixture(function(account)
                local id = account("extended", {OLD})
                local changes = assert(registry.snapshot()):changes()
                changes:create({id = "app:member_upgrade_extra", kind = "security.policy", data = {
                    groups = {OLD}, policy = {actions = "access", resources = "app:old_role_extension", effect = "allow"}}})
                test.is_nil(select(2, changes:apply()))
                local membership = assert(registry.get("kickside.users:membership_config"))
                changes = assert(registry.snapshot()):changes()
                changes:update({id = membership.id, kind = membership.kind, meta = {aliases = {}}, data = membership.data})
                test.is_nil(select(2, changes:apply()))
                local result, err = sources.upgrade_memberships(OLD, MEMBER)
                test.is_nil(result)
                test.not_nil(err)
                test.eq(table.concat(assert(groups.get_user_groups(id)).groups, ","), OLD)
            end)
        end)

        for _, case in ipairs({
            {title = "gives neither the rights nor the sharing of a former role through a removed replacement",
                stored = ROLE, removed = {[ROLE] = false, [OLD] = false}, access = "undefined"},
            {title = "keeps the rights of a stored role whose replacement is removed",
                stored = OLD, removed = {[ROLE] = false, [OLD] = true}, access = "allow"},
        }) do
            test.it(case.title, function()
                fixture(function(account)
                    set_baseline(NARROW_BASE)
                    set_aliases({[OLD] = ROLE})
                    name_role(ROLE)
                    local id = account("replacement", {case.stored, CUSTOM})
                    local present = {[ROLE] = true, [OLD] = true, [CUSTOM] = true, [NARROW_BASE] = true}
                    local granted = {["app:member_upgrade"] = "allow", ["app:restricted_upgrade"] = "allow",
                        ["app:module_role"] = "allow"}
                    holds(id, present, granted, "while the replacement exists")
                    remove_role()
                    local groups_left = {[CUSTOM] = true, [NARROW_BASE] = true}
                    for group, held in pairs(case.removed) do groups_left[group] = held end
                    holds(id, groups_left, {["app:member_upgrade"] = case.access, ["app:restricted_upgrade"] = "allow",
                        ["app:module_role"] = "undefined"}, "while the replacement is removed")
                    name_role(ROLE)
                    holds(id, present, granted, "after the replacement returns")
                end)
            end)
        end

        test.it("keeps only the baseline role of a person whose every stored role is removed", function()
            fixture(function(account)
                set_baseline(NARROW_BASE)
                name_role(ROLE)
                local id = account("every_role", {ROLE})
                remove_role()
                holds(id, {[ROLE] = false, [NARROW_BASE] = true, [consts.get_config().default_group_id] = false},
                    {["app:module_role"] = "undefined"}, "while every stored role is removed")
                test.eq(#lookup.lookup({subject_id = id, authority_only = true}).groups, 1)
            end)
        end)

        test.it("keeps everyone signed in when a former id of the baseline role is removed", function()
            fixture(function(account)
                set_baseline(NARROW_BASE)
                set_aliases({[ROLE] = NARROW_BASE})
                name_role(ROLE)
                local id = account("baseline_alias", {CUSTOM})
                remove_role()
                holds(id, {[NARROW_BASE] = true, [CUSTOM] = true, [ROLE] = false}, {["app:restricted_upgrade"] = "allow"},
                    "while the former id is removed")
            end)
        end)

        for _, case in ipairs({
            {title = "a disabled role", role = STORED,
                arrange = function() save_stored_role(true) end, change = function() save_stored_role(false) end},
            {title = "a declared role without policies", role = ROLE,
                arrange = function()
                    declare({id = ROLE, kind = "security.scope", data = {policies = {}}})
                    name_role(ROLE)
                end, change = remove_role},
            {title = "a role that inherits a removed one", role = ROLE,
                arrange = function()
                    name_role(INHERITED)
                    declare({id = DECLARED, kind = "registry.entry", meta = {type = "kickside.security.group_composition"},
                        data = {group_id = ROLE, policies = {}, groups = {INHERITED}}})
                end, change = remove_role},
        }) do
            test.it("refuses a person who holds " .. case.title, function()
                fixture(function(account)
                    set_baseline(NARROW_BASE)
                    case.arrange()
                    local id = account("refused", {case.role, CUSTOM})
                    holds(id, {[case.role] = true, [CUSTOM] = true}, {["app:restricted_upgrade"] = "allow"}, "before")
                    case.change()
                    local live = lookup.lookup({subject_id = id, authority_only = true})
                    test.eq(live.error and live.error.kind, errors.NOT_FOUND)
                    local minted, mint_err = session.mint(assert(groups.get_user_with_groups(id)))
                    test.is_nil(minted)
                    test.is_true(errors.is(mint_err, errors.NOT_FOUND), tostring(mint_err))
                end)
            end)
        end

        test.it("answers a retryable error for an active person while the baseline role is missing", function()
            fixture(function(account)
                local id = account("missing_baseline", {CUSTOM})
                set_baseline("test:missing_baseline")
                local live, live_err = directory.groups({id = id})
                local minted, mint_err = session.mint(assert(groups.get_user_with_groups(id)))
                test.is_nil(live)
                test.is_nil(minted)
                test.is_true(errors.is(live_err, errors.UNAVAILABLE), tostring(live_err))
                test.is_true(live_err:retryable())
                test.is_true(errors.is(mint_err, errors.UNAVAILABLE), tostring(mint_err))
                test.is_true(mint_err:retryable())
            end)
        end)
    end)
end)
