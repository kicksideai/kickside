-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Regression suite for Component ACL Hardening (PR B):
--   Bug #1: Explicit deny (deny_mask), deny-overrides-allow across user/group/ancestor,
--           cascade & revoke restoration, realtime fanout exclusion, site-admin override
--           (component.access.admin), inherited_grants exposure on list_access / HTTP.
--   Bug #4: Share-bypass via move (set_placement requires ADMIN on reparent, WRITE on reorder).
--   Bug #8: Typed subject_type owner comparison (user-only) + missing subject_type 400 rejection.
--   Bug #9: component_query / component_reader propagate actor-seam errors (no silent swallow).
--   Bug #11: grant_subtree validates subject existence via directory:exists (rejects phantoms).

local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local json = require("json")
local http = require("http")
local contract = require("contract")
local security = require("security")
local component = require("component")
local ops = require("component_ops")
local access_subjects = require("access_subjects")
local component_query = require("component_query")
local component_reader = require("component_reader")
local meta_service = require("meta_service")
local share_api = require("share_component_api")
local list_api = require("list_component_access_api")

local COMPONENT_SERVICE = "kickside.component:component_service"
local ACCESS = { NONE = 0, READ = 1, WRITE = 2, DELETE = 4, ADMIN = 8, READ_WRITE = 3, FULL = 15 }

local function define_tests()
    test.describe("Component ACL hardening", function()
        local suffix = uuid.v4():sub(1, 8)
        local impl = "kickside.test:acl_hardening"

        local function normal_scope()
            local pol = assert(security.policy("app:test_scope_policy"))
            return security.new_scope({ pol })
        end

        local function site_admin_scope()
            local base = assert(security.policy("app:test_scope_policy"))
            local admin_pol = assert(security.policy("app.component_suites.binding:component_access_admin_policy"))
            return security.new_scope({ base, admin_pol })
        end

        local function open_service(user_id: string, groups: { string }?, scope: any?, extra_meta: { [string]: any }?): any
            local meta: { [string]: any } = { security_groups = groups or {} }
            if extra_meta then
                for k, v in pairs(extra_meta) do meta[k] = v end
            end
            local actor = security.new_actor(user_id, meta)
            local svc, cerr = contract.get(COMPONENT_SERVICE)
            if cerr or not svc then error("component_service unavailable: " .. tostring(cerr)) end
            local inst, oerr = (svc :: any):with_actor(actor):with_scope(scope or normal_scope()):open()
            if oerr or not inst then error("open component_service failed: " .. tostring(oerr)) end
            return inst
        end

        local function register_as(user_id: string, parent_id: string?, label: string?): string
            local svc = open_service(user_id)
            local res, err = svc:register({
                impl_id = impl,
                meta = { class = "acl_hardening", label = label or ("item-" .. suffix) },
                parent_id = parent_id,
            })
            if err then error("register call failed: " .. tostring(err)) end
            test.is_true(res and res.success == true, "register failed: " .. tostring(res and res.error))
            return res.component_id
        end

        local function find_row(rows: { any }?, subject_id: string, subject_type: string?): any?
            for _, row in ipairs(rows or {}) do
                if row.subject_id == subject_id and (subject_type == nil or row.subject_type == subject_type) then
                    return row
                end
            end
            return nil
        end

        local function has_component_id(rows: { any }?, cid: string): boolean
            for _, row in ipairs(rows or {}) do
                if row.component_id == cid then return true end
            end
            return false
        end

        local function with_access_subjects_security(fake: any, body: () -> ())
            local original = rawget(access_subjects, "_security")
            rawset(access_subjects, "_security", fake)
            local ok, err = pcall(body)
            rawset(access_subjects, "_security", original)
            if not ok then error(err) end
        end

        -- ─── Bug #1: Explicit Deny ────────────────────────────────────────

        test.it("explicit full deny overrides direct user, direct group, and inherited folder grants across all surfaces", function()
            local owner = "deny-owner-" .. suffix
            local target = "deny-target-" .. suffix
            local grp = "deny-grp-" .. suffix

            local folder = register_as(owner, nil, "deny-folder")
            local child = register_as(owner, folder, "deny-child")

            local owner_svc = open_service(owner)
            -- Grant via parent folder (group FULL) + direct user READ on child + direct group WRITE on child.
            test.is_true(owner_svc:grant_subtree({
                root_component_id = folder,
                subject = { subject_id = grp, subject_type = "group" },
                access_mask = ACCESS.FULL,
            }).success)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = target, subject_type = "user" },
                access_mask = ACCESS.READ,
            }).success)

            -- Before deny: target holds FULL on child via folder group grant.
            local target_svc = open_service(target, { grp })
            local before = target_svc:get_access_context({ component_id = child, access_mask = ACCESS.READ })
            test.is_true(before.success == true)
            test.eq(before.access_level, ACCESS.FULL)
            test.is_true(target_svc:get({ component_id = child }).success == true)

            -- Apply explicit full deny on child for target user.
            local denied_res = owner_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = target, subject_type = "user" },
                access_mask = ACCESS.NONE,
                deny_mask = ACCESS.FULL,
            })
            test.is_true(denied_res.success == true, tostring(denied_res.error))

            -- Target is blocked on EVERY read/write/list/query/count surface for child,
            -- while still holding FULL on the parent folder.
            test.is_false(target_svc:get({ component_id = child }).success == true)
            test.is_false(target_svc:get_access_context({ component_id = child, access_mask = ACCESS.READ }).success == true)
            test.is_false(target_svc:set_meta({ component_id = child, fields = { label = "hijack" } }).success == true)
            test.is_false(target_svc:update({
                component_id = child,
                commands = { { type = "SET_META", payload = { fields = { label = "hijack2" } } } },
            }).success == true)
            test.is_false(target_svc:delete({ component_id = child }).success == true)

            local listed = target_svc:list({ filters = { impl_ids = { impl } } })
            test.is_true(listed.success == true)
            test.is_false(has_component_id(listed.components, child))
            test.is_true(has_component_id(listed.components, folder))

            local children = target_svc:list_children({ parent_id = folder })
            test.is_true(children.success == true)
            test.is_false(has_component_id(children.components, child))

            local queried = target_svc:query({ component_ids = { child } })
            test.is_true(queried.success == true)
            test.eq(#queried.components, 0)

            local counted = target_svc:count({ component_ids = { child } })
            test.is_true(counted.success == true)
            test.eq(counted.count, 0)

            -- Point check (ops.check_user_access) must also deny.
            local db = assert(sql.get("app:db"))
            local allowed, check_err = ops.check_user_access(db, target, child, ACCESS.READ,
                { { subject_type = "user", subject_id = target }, { subject_type = "group", subject_id = grp } }, nil, true)
            db:release()
            test.is_nil(check_err)
            test.is_false(allowed)

            -- principal_masks_system omits denied components completely.
            local masks, masks_err = component.principal_masks_system({ kind = "user", id = target }, { child })
            test.is_nil(masks_err)
            test.is_nil(masks[child])

            -- Parent folder access remains intact.
            local parent_ctx = target_svc:get_access_context({ component_id = folder, access_mask = ACCESS.READ })
            test.is_true(parent_ctx.success == true)
            test.eq(parent_ctx.access_level, ACCESS.FULL)
        end)

        test.it("partial explicit deny blocks only the denied capability bit while preserving allowed bits", function()
            local owner = "pdeny-owner-" .. suffix
            local target = "pdeny-target-" .. suffix
            local folder = register_as(owner, nil, "pdeny-folder")
            local child = register_as(owner, folder, "pdeny-child")

            local owner_svc = open_service(owner)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = folder,
                subject = { subject_id = target, subject_type = "user" },
                access_mask = ACCESS.READ_WRITE,
            }).success)

            -- Deny WRITE (bit 2) only on child; omit access_mask (defaults to 0 when deny_mask > 0).
            local res = owner_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = target, subject_type = "user" },
                deny_mask = ACCESS.WRITE,
            })
            test.is_true(res.success == true, tostring(res.error))

            local target_svc = open_service(target)
            local read_ctx = target_svc:get_access_context({ component_id = child, access_mask = ACCESS.READ })
            test.is_true(read_ctx.success == true)
            test.eq(read_ctx.access_level, ACCESS.READ)

            local write_ctx = target_svc:get_access_context({ component_id = child, access_mask = ACCESS.WRITE })
            test.is_false(write_ctx.success == true)
            test.eq(write_ctx.kind, errors.PERMISSION_DENIED)

            local meta_res = target_svc:set_meta({ component_id = child, fields = { label = "blocked" } })
            test.is_false(meta_res.success == true)
            test.eq(meta_res.kind, errors.PERMISSION_DENIED)
        end)

        test.it("explicit deny cascades to descendants and revoking it restores inherited access", function()
            local owner = "cdeny-owner-" .. suffix
            local target = "cdeny-target-" .. suffix
            local grp = "cdeny-grp-" .. suffix

            local root = register_as(owner, nil, "cdeny-root")
            local sub = register_as(owner, root, "cdeny-sub")
            local leaf = register_as(owner, sub, "cdeny-leaf")

            local owner_svc = open_service(owner)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = root,
                subject = { subject_id = grp, subject_type = "group" },
                access_mask = ACCESS.FULL,
            }).success)

            local target_svc = open_service(target, { grp })
            test.is_true(target_svc:get({ component_id = leaf }).success == true)

            -- Deny target on sub -> cascades to leaf.
            local deny_res = owner_svc:grant_subtree({
                root_component_id = sub,
                subject = { subject_id = target, subject_type = "user" },
                access_mask = ACCESS.NONE,
                deny_mask = ACCESS.FULL,
            })
            test.is_true(deny_res.success == true)
            test.eq(deny_res.affected, 2)

            test.is_true(target_svc:get({ component_id = root }).success == true)
            test.is_false(target_svc:get({ component_id = sub }).success == true)
            test.is_false(target_svc:get({ component_id = leaf }).success == true)

            -- Revoke the deny row on sub -> inherited access from root restores immediately.
            local rev = owner_svc:revoke_subtree({
                root_component_id = sub,
                subject = { subject_id = target, subject_type = "user" },
            })
            test.is_true(rev.success == true)
            local restored_sub = target_svc:get_access_context({ component_id = sub, access_mask = ACCESS.READ })
            local restored_leaf = target_svc:get_access_context({ component_id = leaf, access_mask = ACCESS.READ })
            test.is_true(restored_sub.success == true)
            test.eq(restored_sub.access_level, ACCESS.FULL)
            test.is_true(restored_leaf.success == true)
            test.eq(restored_leaf.access_level, ACCESS.FULL)
        end)

        test.it("group-level explicit deny overrides direct user allow and other group allows", function()
            local owner = "gdeny-owner-" .. suffix
            local member = "gdeny-member-" .. suffix
            local outsider = "gdeny-outsider-" .. suffix
            local grp_allow = "gdeny-allow-" .. suffix
            local grp_deny = "gdeny-block-" .. suffix

            local cid = register_as(owner, nil, "gdeny-item")
            local owner_svc = open_service(owner)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = grp_allow, subject_type = "group" },
                access_mask = ACCESS.FULL,
            }).success)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = member, subject_type = "user" },
                access_mask = ACCESS.READ,
            }).success)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = grp_deny, subject_type = "group" },
                access_mask = ACCESS.NONE,
                deny_mask = ACCESS.FULL,
            }).success)

            -- Member of grp_deny is blocked despite direct grant + grp_allow.
            local blocked = open_service(member, { grp_allow, grp_deny }):get({ component_id = cid })
            test.is_false(blocked.success == true)

            -- Member of grp_allow alone still has full access.
            local allowed = open_service(outsider, { grp_allow }):get_access_context({ component_id = cid, access_mask = ACCESS.READ })
            test.is_true(allowed.success == true)
            test.eq(allowed.access_level, ACCESS.FULL)
        end)

        test.it("notify_access resolve_recipients excludes explicitly denied users and group members", function()
            local svc = meta_service.new({
                contract = {
                    get = function(id)
                        if id == "kickside.contract:group_members" then
                            return {
                                open = function()
                                    return {
                                        members = function(_, req)
                                            if req.group_id == "g-all" then
                                                return { user_ids = { "u-ok", "u-user-denied", "u-group-denied" } }, nil
                                            end
                                            if req.group_id == "g-blocked" then
                                                return { user_ids = { "u-group-denied" } }, nil
                                            end
                                            return { user_ids = {} }, nil
                                        end,
                                    }, nil
                                end,
                            }, nil
                        end
                        return nil, nil
                    end,
                },
                ops = {
                    reaching_grants = function()
                        return {
                            { subject_type = "group", subject_id = "g-all", access_mask = ACCESS.READ_WRITE, deny_mask = 0 },
                            { subject_type = "user", subject_id = "u-user-denied", access_mask = 0, deny_mask = ACCESS.READ },
                            { subject_type = "group", subject_id = "g-blocked", access_mask = 0, deny_mask = ACCESS.FULL },
                        }, nil
                    end,
                },
            })
            local recipients, err = svc.resolve_recipients("cid", ACCESS.READ)
            test.is_nil(err)
            test.eq(#recipients, 1)
            test.eq(recipients[1], "u-ok")
        end)

        test.it("ordinary component admin cannot deny the sole admin (last-admin guard)", function()
            local owner = "lastadmin-owner-" .. suffix
            local cid = register_as(owner, nil, "lastadmin-item")
            local owner_svc = open_service(owner)
            local res = owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = owner, subject_type = "user" },
                access_mask = ACCESS.FULL,
                deny_mask = ACCESS.ADMIN,
            })
            test.is_false(res.success == true)
            test.eq(res.kind, errors.INVALID)
            test.contains(tostring(res.error or ""), "admin")
        end)

        -- ─── Bug #1: Site-Admin Override & Inherited Grants Exposure ─────

        test.it("list_access exposes deny_mask and inherited_grants from strict ancestors", function()
            local owner = "inh-owner-" .. suffix
            local viewer = "inh-viewer-" .. suffix
            local grp = "inh-grp-" .. suffix
            local parent = register_as(owner, nil, "inh-parent")
            local child = register_as(owner, parent, "inh-child")

            local owner_svc = open_service(owner)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = parent,
                subject = { subject_id = grp, subject_type = "group" },
                access_mask = ACCESS.READ_WRITE,
            }).success)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = viewer, subject_type = "user" },
                access_mask = ACCESS.NONE,
                deny_mask = ACCESS.FULL,
            }).success)

            local listed = owner_svc:list_access({ component_id = child })
            test.is_true(listed.success == true, tostring(listed.error))
            local direct_deny = find_row(listed.access, viewer, "user")
            test.not_nil(direct_deny)
            test.eq(direct_deny.access_mask, 0)
            test.eq(direct_deny.deny_mask, ACCESS.FULL)

            test.eq(type(listed.inherited_grants), "table")
            local inh_grp = find_row(listed.inherited_grants, grp, "group")
            test.not_nil(inh_grp)
            test.eq(inh_grp.source_component_id, parent)
            test.eq(inh_grp.access_mask, ACCESS.READ_WRITE)
            test.eq(inh_grp.deny_mask, 0)
        end)

        test.it("site admin (component.access.admin) can inspect, deny, close for owner, and reopen any component without a direct ADMIN row", function()
            local owner = "sa-owner-" .. suffix
            local site_admin = "sa-operator-" .. suffix
            local bystander = "sa-bystander-" .. suffix
            local parent = register_as(owner, nil, "sa-parent")
            local child = register_as(owner, parent, "sa-child")

            local sa_svc = open_service(site_admin, {}, site_admin_scope())

            -- Site admin has NO direct grant on child, yet can list_access (seeing owner + inherited grants).
            local listed = sa_svc:list_access({ component_id = child })
            test.is_true(listed.success == true, tostring(listed.error))
            test.eq(listed.owner, owner)
            test.not_nil(find_row(listed.access, owner, "user"))
            test.not_nil(find_row(listed.inherited_grants, owner, "user"))

            -- Site admin can grant a bystander and then revoke them.
            test.is_true(sa_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = bystander, subject_type = "user" },
                access_mask = ACCESS.READ,
            }).success)
            test.is_true(open_service(bystander):get({ component_id = child }).success == true)
            test.is_true(sa_svc:revoke_subtree({
                root_component_id = child,
                subject = { subject_id = bystander, subject_type = "user" },
            }).success)
            test.is_false(open_service(bystander):get({ component_id = child }).success == true)

            -- Site admin can close the component even from its own owner via explicit deny.
            local closed = sa_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = owner, subject_type = "user" },
                access_mask = ACCESS.NONE,
                deny_mask = ACCESS.FULL,
            })
            test.is_true(closed.success == true, tostring(closed.error))
            test.is_false(open_service(owner):get({ component_id = child }).success == true)
            test.is_false(open_service(owner):list_access({ component_id = child }).success == true)

            -- Site admin still retains full governance and can reopen it for the owner.
            local reopened = sa_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = owner, subject_type = "user" },
                access_mask = ACCESS.FULL,
                deny_mask = ACCESS.NONE,
            })
            test.is_true(reopened.success == true, tostring(reopened.error))
            local restored = open_service(owner):get_access_context({ component_id = child, access_mask = ACCESS.READ })
            test.is_true(restored.success == true)
            test.eq(restored.access_level, ACCESS.FULL)
        end)

        test.it("confined identity (access_filter) and maintenance actor cannot exercise component.access.admin override", function()
            local owner = "conf-owner-" .. suffix
            local cid = register_as(owner, nil, "conf-item")

            local confined_svc = open_service("conf-operator-" .. suffix, {}, site_admin_scope(), {
                access_filter = { prefixes = { "/nonexistent/" } },
            })
            test.is_false(confined_svc:list_access({ component_id = cid }).success == true)
            test.is_false(confined_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = "conf-other-" .. suffix, subject_type = "user" },
                access_mask = ACCESS.READ,
            }).success == true)
            test.is_false(confined_svc:revoke_subtree({
                root_component_id = cid,
                subject = { subject_id = owner, subject_type = "user" },
            }).success == true)

            local maint_svc = open_service("system:test.maintenance", {}, site_admin_scope())
            test.is_false(maint_svc:list_access({ component_id = cid }).success == true)
            test.is_false(maint_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = "conf-other-" .. suffix, subject_type = "user" },
                access_mask = ACCESS.READ,
            }).success == true)
        end)

        -- ─── Bug #4: Share-Bypass via Move (set_placement) ───────────────

        test.it("non-admin writer cannot move private component into shared folder (share-bypass blocked)", function()
            local alice = "mv-alice-" .. suffix
            local bob = "mv-bob-" .. suffix
            local leaked_member = "mv-leaked-" .. suffix
            local shared_grp = "mv-shared-grp-" .. suffix

            -- Alice owns private component C and grants Bob WRITE (no ADMIN).
            local private_c = register_as(alice, nil, "private-c")
            test.is_true(open_service(alice):grant_subtree({
                root_component_id = private_c,
                subject = { subject_id = bob, subject_type = "user" },
                access_mask = ACCESS.READ_WRITE,
            }).success)

            -- Bob owns shared folder S shared with shared_grp (FULL).
            local shared_s = register_as(bob, nil, "shared-s")
            test.is_true(open_service(bob):grant_subtree({
                root_component_id = shared_s,
                subject = { subject_id = shared_grp, subject_type = "group" },
                access_mask = ACCESS.FULL,
            }).success)

            -- Bob attempts to move Alice's private C into Bob's shared folder S -> MUST BE DENIED.
            local bob_svc = open_service(bob)
            local moved = bob_svc:set_placement({ component_id = private_c, parent_id = shared_s })
            test.is_false(moved.success == true)
            test.eq(moved.kind, errors.PERMISSION_DENIED)

            -- shared_grp member must have ZERO access to private C.
            local leak_check = open_service(leaked_member, { shared_grp }):get({ component_id = private_c })
            test.is_false(leak_check.success == true)
        end)

        test.it("non-admin writer cannot reparent to root or another folder, but can reorder within the same parent", function()
            local alice = "ord-alice-" .. suffix
            local bob = "ord-bob-" .. suffix
            local folder_a = register_as(alice, nil, "ord-folder-a")
            local folder_b = register_as(alice, nil, "ord-folder-b")
            local child = register_as(alice, folder_a, "ord-child")

            local alice_svc = open_service(alice)
            for _, cid in ipairs({ folder_a, folder_b, child }) do
                test.is_true(alice_svc:grant_subtree({
                    root_component_id = cid,
                    subject = { subject_id = bob, subject_type = "user" },
                    access_mask = ACCESS.READ_WRITE,
                }).success)
            end

            local bob_svc = open_service(bob)
            -- Reparent to folder_b -> rejected.
            local to_b = bob_svc:set_placement({ component_id = child, parent_id = folder_b })
            test.is_false(to_b.success == true)
            test.eq(to_b.kind, errors.PERMISSION_DENIED)

            -- Reparent to root (false) -> rejected.
            local to_root = bob_svc:set_placement({ component_id = child, parent_id = false })
            test.is_false(to_root.success == true)
            test.eq(to_root.kind, errors.PERMISSION_DENIED)

            -- Reorder without parent_id -> allowed.
            local reorder1 = bob_svc:set_placement({ component_id = child, position = "a" })
            test.is_true(reorder1.success == true, tostring(reorder1.error))
            test.eq(reorder1.position, "a")

            -- Reorder with explicit same parent_id -> allowed.
            local reorder2 = bob_svc:set_placement({ component_id = child, parent_id = folder_a, position = "b" })
            test.is_true(reorder2.success == true, tostring(reorder2.error))
            test.eq(reorder2.position, "b")

            -- Owner (holds ADMIN) can still reparent cleanly.
            local owner_move = alice_svc:set_placement({ component_id = child, parent_id = folder_b })
            test.is_true(owner_move.success == true, tostring(owner_move.error))
            test.eq(owner_move.parent_id, folder_b)
        end)

        -- ─── Bug #8: Typed Owner Check + Missing subject_type ────────────

        test.it("list_access and HTTP share_component compare owner with subject_type == user and reject missing subject_type", function()
            local owner = "own-user-" .. suffix
            local co_admin = "own-coadmin-" .. suffix
            local cid = register_as(owner, nil, "own-item")

            local owner_svc = open_service(owner)
            -- Grant co_admin ADMIN and also grant a GROUP whose id matches owner's id.
            test.is_true(owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = co_admin, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = owner, subject_type = "group" },
                access_mask = ACCESS.READ,
            }).success)

            local listed = owner_svc:list_access({ component_id = cid })
            test.is_true(listed.success == true)
            local user_owner_row = find_row(listed.access, owner, "user")
            local group_same_id_row = find_row(listed.access, owner, "group")
            test.not_nil(user_owner_row)
            test.not_nil(group_same_id_row)
            test.is_true(user_owner_row.owner == true)
            test.is_false(group_same_id_row.owner == true)

            -- Helper to invoke share_component / list_component_access HTTP adapters with a mocked HTTP frame.
            local function call_share_http(actor_id: string, body_table: any, is_site_admin_flag: boolean?): any
                local captured: { status: integer?, body: any } = {}
                local encoded_body = assert(json.encode(body_table))
                local runtime = {
                    CONTENT = http.CONTENT,
                    STATUS = http.STATUS,
                    request = function()
                        return {
                            param = function(_, key) return key == "id" and cid or nil end,
                            body = function() return encoded_body, nil end,
                        }
                    end,
                    response = function()
                        return {
                            set_content_type = function() end,
                            set_status = function(_, s) captured.status = s end,
                            write_json = function(_, v) captured.body = v end,
                        }
                    end,
                }
                local svc = open_service(actor_id, {}, is_site_admin_flag and site_admin_scope() or normal_scope())
                local comp_dep = {
                    ACCESS = ACCESS,
                    validate_access = function(target_id, req_mask)
                        local res = svc:get_access_context({ component_id = target_id, access_mask = req_mask })
                        if res and res.success then return res.access_level, nil end
                        return 0, errors.new({ kind = errors.PERMISSION_DENIED, message = tostring(res and res.error) })
                    end,
                    list_access = function(target_id)
                        local res = svc:list_access({ component_id = target_id })
                        if res and res.success then return res.access, res.owner, nil, res.inherited_grants end
                        return nil, nil, errors.new({ kind = errors.PERMISSION_DENIED, message = tostring(res and res.error) }), nil
                    end,
                    get_service = function() return svc, nil end,
                }
                local sec_dep = {
                    actor = function()
                        return {
                            id = function() return actor_id end,
                            meta = function() return {} end,
                        }
                    end,
                    can = function(action, resource)
                        return is_site_admin_flag == true
                            and action == "component.access.admin"
                            and resource == "kickside.component:components"
                    end,
                }
                share_api.new({ http = runtime, component = comp_dep, security = sec_dep }).handler()
                return captured
            end

            -- Missing subject_type -> 400 INVALID.
            local missing_type = call_share_http(co_admin, { subject_id = "some-user", access_mask = ACCESS.READ })
            test.eq(missing_type.status, 400)
            test.is_false(missing_type.body.success)

            -- Invalid action -> 400 INVALID.
            local bad_action = call_share_http(co_admin, { subject_id = "some-user", subject_type = "user", action = "bogus" })
            test.eq(bad_action.status, 400)
            test.is_false(bad_action.body.success)

            -- Ordinary co-admin CANNOT modify (user, owner) -> 400.
            local block_user_owner = call_share_http(co_admin, { subject_id = owner, subject_type = "user", access_mask = ACCESS.READ })
            test.eq(block_user_owner.status, 400)
            test.contains(tostring(block_user_owner.body.error or ""), "owner")

            -- Ordinary co-admin CAN modify (group, owner) because subject_type is "group", not "user"!
            local allow_group_same_id = call_share_http(co_admin, { subject_id = owner, subject_type = "group", access_mask = ACCESS.READ_WRITE })
            test.eq(allow_group_same_id.status, 200)
            test.is_true(allow_group_same_id.body.success)

            -- HTTP action="deny" by site admin (without direct ADMIN row) closes component from owner!
            local sa_id = "http-sa-" .. suffix
            local deny_http = call_share_http(sa_id, { subject_id = owner, subject_type = "user", action = "deny" }, true)
            test.eq(deny_http.status, 200)
            test.is_true(deny_http.body.success)
            test.eq(deny_http.body.result.action, "deny")
            test.eq(deny_http.body.result.deny_mask, ACCESS.FULL)
            test.is_false(open_service(owner):get({ component_id = cid }).success == true)

            -- HTTP list_component_access returns inherited_grants and deny_mask!
            local list_captured: { status: integer?, body: any } = {}
            local list_runtime = {
                CONTENT = http.CONTENT,
                STATUS = http.STATUS,
                request = function() return { param = function(_, key) return key == "id" and cid or nil end } end,
                response = function()
                    return {
                        set_content_type = function() end,
                        set_status = function(_, s) list_captured.status = s end,
                        write_json = function(_, v) list_captured.body = v end,
                    }
                end,
            }
            local sa_svc = open_service(sa_id, {}, site_admin_scope())
            list_api.new({
                http = list_runtime,
                security = { actor = function() return { id = function() return sa_id end } end },
                component = {
                    list_access = function(target_id)
                        local res = sa_svc:list_access({ component_id = target_id })
                        return res.access, res.owner, nil, res.inherited_grants
                    end,
                },
            }).handler()
            test.eq(list_captured.status, 200)
            test.is_true(list_captured.body.success)
            test.eq(type(list_captured.body.inherited_grants), "table")
            local owner_grant = find_row(list_captured.body.access, owner, "user")
            test.not_nil(owner_grant)
            test.eq(owner_grant.deny_mask, ACCESS.FULL)
        end)

        -- ─── Bug #9: No Silent Error Swallowing in component_query ───────

        test.it("component_query and component_reader propagate actor-seam errors instead of silently returning empty results", function()
            local owner = "qerr-owner-" .. suffix
            local cid = register_as(owner, nil, "qerr-item")
            local fault = errors.new({ kind = errors.UNAVAILABLE, message = "actor seam down", retryable = true })

            with_access_subjects_security({
                actor = function() return nil, fault end,
            }, function()
                local reader = component_reader.new():with_user(owner):with_components(cid)

                local q_sel, sel_err = component_query.select(reader)
                test.is_nil(q_sel)
                test.not_nil(sel_err)
                test.is_true(errors.is(sel_err, errors.UNAVAILABLE))

                local q_cnt, cnt_err = component_query.count(reader)
                test.is_nil(q_cnt)
                test.not_nil(cnt_err)
                test.is_true(errors.is(cnt_err, errors.UNAVAILABLE))

                local q_cand, cand_err = component_query.implementation_candidates(reader)
                test.is_nil(q_cand)
                test.not_nil(cand_err)
                test.is_true(errors.is(cand_err, errors.UNAVAILABLE))

                local rows, all_err = reader:all()
                test.is_nil(rows)
                test.not_nil(all_err)
                test.is_true(errors.is(all_err, errors.UNAVAILABLE))

                local one, one_err = reader:one()
                test.is_nil(one)
                test.not_nil(one_err)
                test.is_true(errors.is(one_err, errors.UNAVAILABLE))

                local n, count_err = reader:count()
                test.is_nil(n)
                test.not_nil(count_err)
                test.is_true(errors.is(count_err, errors.UNAVAILABLE))

                local ex, exists_err = reader:exists()
                test.is_false(ex)
                test.not_nil(exists_err)
                test.is_true(errors.is(exists_err, errors.UNAVAILABLE))
            end)
        end)

        -- ─── Bug #11: Phantom Subject Validation in grant_subtree ────────

        test.it("grant_subtree rejects phantom users and phantom groups via directory:exists while revoke_subtree stays allowed", function()
            local owner = "phantom-owner-" .. suffix
            local cid = register_as(owner, nil, "phantom-item")
            local owner_svc = open_service(owner)

            local bad_user = owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = "phantom-user-" .. suffix, subject_type = "user" },
                access_mask = ACCESS.READ,
            })
            test.is_false(bad_user.success == true)
            test.eq(bad_user.kind, errors.INVALID)
            test.contains(tostring(bad_user.error or ""), "does not exist")

            local bad_group = owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = "phantom-group-" .. suffix, subject_type = "group" },
                access_mask = ACCESS.READ,
            })
            test.is_false(bad_group.success == true)
            test.eq(bad_group.kind, errors.INVALID)
            test.contains(tostring(bad_group.error or ""), "does not exist")

            -- revoke_subtree must NOT fail on a deleted/phantom principal so stale rows can always be cleaned up.
            local rev_phantom = owner_svc:revoke_subtree({
                root_component_id = cid,
                subject = { subject_id = "phantom-user-" .. suffix, subject_type = "user" },
            })
            test.is_true(rev_phantom.success == true, tostring(rev_phantom.error))
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

return { run = function(options) return run_cases(options) end }
