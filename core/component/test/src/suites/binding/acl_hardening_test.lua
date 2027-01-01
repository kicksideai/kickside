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
local registry = require("registry")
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

            -- Even a site admin CANNOT revoke the owner's grant row or downgrade the owner's access_mask.
            local bad_revoke = sa_svc:revoke_subtree({
                root_component_id = child,
                subject = { subject_id = owner, subject_type = "user" },
            })
            test.is_false(bad_revoke.success == true)
            local bad_downgrade = sa_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = owner, subject_type = "user" },
                access_mask = ACCESS.NONE,
                deny_mask = ACCESS.FULL,
            })
            test.is_false(bad_downgrade.success == true)
            local bad_downgrade2 = sa_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = owner, subject_type = "user" },
                access_mask = ACCESS.READ,
            })
            test.is_false(bad_downgrade2.success == true)

            -- Site admin CAN close the component for its owner via deny_mask (omitting access_mask preserves FULL 15).
            local closed = sa_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = owner, subject_type = "user" },
                deny_mask = ACCESS.FULL,
            })
            test.is_true(closed.success == true, tostring(closed.error))
            test.is_false(open_service(owner):get({ component_id = child }).success == true)
            test.is_false(open_service(owner):list_access({ component_id = child }).success == true)
            local while_closed = sa_svc:list_access({ component_id = child })
            local owner_closed_row = find_row(while_closed.access, owner, "user")
            test.not_nil(owner_closed_row)
            test.eq(owner_closed_row.access_mask, ACCESS.FULL)
            test.eq(owner_closed_row.deny_mask, ACCESS.FULL)

            -- Site admin clears deny_mask (omitting access_mask) -> owner immediately regains preserved FULL access!
            local reopened = sa_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = owner, subject_type = "user" },
                deny_mask = ACCESS.NONE,
            })
            test.is_true(reopened.success == true, tostring(reopened.error))
            local restored = open_service(owner):get_access_context({ component_id = child, access_mask = ACCESS.READ })
            test.is_true(restored.success == true)
            test.eq(restored.access_level, ACCESS.FULL)
        end)

        test.it("site admin cannot bypass last-admin guard by wiping a sole non-owner admin's access_mask while setting partial deny_mask", function()
            local owner = "la-sa-owner-" .. suffix
            local sole_non_owner = "la-sa-admin-" .. suffix
            local site_admin = "la-sa-op-" .. suffix
            local cid = register_as(owner, nil, "la-sa-item")

            -- Make sole_non_owner the sole direct admin (delete owner's access row in DB to model an adopted/transferred non-owner sole admin).
            local owner_svc = open_service(owner)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = sole_non_owner, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)
            local db = assert(sql.get("app:db"))
            local _, del_err = sql.builder.delete("kickside_component_access")
                :where("component_id = ?", cid)
                :where("subject_type = ?", "user")
                :where("subject_id = ?", owner)
                :run_with(db):exec()
            db:release()
            test.is_nil(del_err)

            local sa_svc = open_service(site_admin, {}, site_admin_scope())
            -- Wiping sole non-owner admin's access_mask to 0 with deny_mask = 1 MUST be rejected by check_last_admin!
            local wipe_attempt = sa_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = sole_non_owner, subject_type = "user" },
                access_mask = ACCESS.NONE,
                deny_mask = ACCESS.READ,
            })
            test.is_false(wipe_attempt.success == true)
            test.eq(wipe_attempt.kind, errors.INVALID)
            test.contains(tostring(wipe_attempt.error or ""), "admin")

            -- Preserving access_mask while setting deny_mask = FULL (15) succeeds cleanly!
            local proper_deny = sa_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = sole_non_owner, subject_type = "user" },
                deny_mask = ACCESS.FULL,
            })
            test.is_true(proper_deny.success == true, tostring(proper_deny.error))
            test.is_false(open_service(sole_non_owner):get({ component_id = cid }).success == true)
        end)

        test.it("site admin who also holds direct ADMIN can reopen a closed owner via explicit access_mask=15, deny_mask=0 on service and HTTP", function()
            local owner = "dual-owner-" .. suffix
            local dual_sa = "dual-sa-" .. suffix
            local cid = register_as(owner, nil, "dual-item")

            -- Grant dual_sa direct FULL (ADMIN) access on cid as well as site_admin_scope.
            test.is_true(open_service(owner):grant_subtree({
                root_component_id = cid,
                subject = { subject_id = dual_sa, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)

            local dual_svc = open_service(dual_sa, {}, site_admin_scope())

            -- Close cid for owner via deny_mask = FULL.
            test.is_true(dual_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = owner, subject_type = "user" },
                deny_mask = ACCESS.FULL,
            }).success)
            test.is_false(open_service(owner):get({ component_id = cid }).success == true)

            -- Reopen via direct grant_subtree with EXPLICIT { access_mask = 15, deny_mask = 0 } (dual_sa holds direct ADMIN).
            local reopened = dual_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = owner, subject_type = "user" },
                access_mask = ACCESS.FULL,
                deny_mask = ACCESS.NONE,
            })
            test.is_true(reopened.success == true, tostring(reopened.error))
            test.is_true(open_service(owner):get({ component_id = cid }).success == true)

            -- Close again, then reopen via HTTP share_component with EXPLICIT { access_mask = 15, deny_mask = 0 }.
            test.is_true(dual_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = owner, subject_type = "user" },
                deny_mask = ACCESS.FULL,
            }).success)
            test.is_false(open_service(owner):get({ component_id = cid }).success == true)

            local captured: { status: integer?, body: any } = {}
            local encoded_body = assert(json.encode({
                subject_id = owner,
                subject_type = "user",
                access_mask = ACCESS.FULL,
                deny_mask = ACCESS.NONE,
            }))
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
            local comp_dep = {
                ACCESS = ACCESS,
                validate_access = function(target_id, req_mask)
                    local res = dual_svc:get_access_context({ component_id = target_id, access_mask = req_mask })
                    if res and res.success then return res.access_level, nil end
                    return 0, errors.new({ kind = errors.PERMISSION_DENIED, message = tostring(res and res.error) })
                end,
                list_access = function(target_id)
                    local res = dual_svc:list_access({ component_id = target_id })
                    return res.access, res.owner, nil, res.inherited_grants
                end,
                get_service = function() return dual_svc, nil end,
            }
            share_api.new({
                http = runtime,
                component = comp_dep,
                security = {
                    actor = function() return { id = function() return dual_sa end, meta = function() return {} end } end,
                    can = function(action, resource)
                        return action == "component.access.admin" and resource == "kickside.component:components"
                    end,
                },
            }).handler()
            test.eq(captured.status, 200)
            test.is_true(captured.body.success)
            test.eq(captured.body.result.deny_mask, 0)
            test.eq(captured.body.result.access_mask, ACCESS.FULL)
            test.is_true(open_service(owner):get({ component_id = cid }).success == true)

            -- Close again, then verify omitted deny_mask preserves existing deny_mask & deny_by_admin
            -- (explicit deny_mask = 0 is required to clear a deny, preventing accidental un-deny).
            test.is_true(dual_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = owner, subject_type = "user" },
                deny_mask = ACCESS.FULL,
            }).success)
            test.is_false(open_service(owner):get({ component_id = cid }).success == true)

            local preserved_omitted = dual_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = owner, subject_type = "user" },
                access_mask = ACCESS.FULL,
            })
            test.is_true(preserved_omitted.success == true, tostring(preserved_omitted.error))
            test.is_false(open_service(owner):get({ component_id = cid }).success == true)
            local listed_kept = dual_svc:list_access({ component_id = cid })
            local owner_kept = find_row(listed_kept.access, owner, "user")
            test.not_nil(owner_kept)
            test.eq(owner_kept.deny_mask, ACCESS.FULL)
            test.is_true(owner_kept.deny_by_admin == true)

            -- HTTP share_component with { access_mask = 15 } (deny_mask omitted) also preserves the deny,
            -- while explicit { access_mask = 15, deny_mask = 0 } clears it cleanly.
            local captured2: { status: integer?, body: any } = {}
            local encoded_body2 = assert(json.encode({
                subject_id = owner,
                subject_type = "user",
                access_mask = ACCESS.FULL,
            }))
            local runtime2 = {
                CONTENT = http.CONTENT,
                STATUS = http.STATUS,
                request = function()
                    return {
                        param = function(_, key) return key == "id" and cid or nil end,
                        body = function() return encoded_body2, nil end,
                    }
                end,
                response = function()
                    return {
                        set_content_type = function() end,
                        set_status = function(_, s) captured2.status = s end,
                        write_json = function(_, v) captured2.body = v end,
                    }
                end,
            }
            share_api.new({
                http = runtime2,
                component = comp_dep,
                security = {
                    actor = function() return { id = function() return dual_sa end, meta = function() return {} end } end,
                    can = function(action, resource)
                        return action == "component.access.admin" and resource == "kickside.component:components"
                    end,
                },
            }).handler()
            test.eq(captured2.status, 200)
            test.is_true(captured2.body.success)
            test.is_false(open_service(owner):get({ component_id = cid }).success == true)

            -- Explicit deny_mask = 0 reopens cleanly and clears deny_by_admin.
            local reopened_explicit = dual_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = owner, subject_type = "user" },
                access_mask = ACCESS.FULL,
                deny_mask = ACCESS.NONE,
            })
            test.is_true(reopened_explicit.success == true, tostring(reopened_explicit.error))
            test.is_true(open_service(owner):get({ component_id = cid }).success == true)
            local listed_open = dual_svc:list_access({ component_id = cid })
            local owner_open = find_row(listed_open.access, owner, "user")
            test.not_nil(owner_open)
            test.eq(owner_open.deny_mask, ACCESS.NONE)
            test.is_false(owner_open.deny_by_admin == true)
        end)

        test.it("site_admin cannot revoke a site-admin-denied sole non-owner admin (last-admin guard)", function()
            local sole = "r4-sole-" .. suffix
            local sa = "r4-sa-sole-" .. suffix
            local cid = register_as(sole, nil, "r4-sole-item")

            -- Make cid have no recorded owner so sole is a sole non-owner direct admin.
            local db = assert(sql.get("app:db"))
            local _, del_err = db:execute("DELETE FROM kickside_component_meta WHERE component_id = $1 AND key = 'owner'", { cid })
            db:release()
            test.is_nil(del_err)

            local sa_svc = open_service(sa, {}, site_admin_scope())
            -- Site admin explicitly denies sole (preserving access_mask = 15) -> allowed.
            local denied = sa_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = sole, subject_type = "user" },
                deny_mask = ACCESS.FULL,
            })
            test.is_true(denied.success == true, tostring(denied.error))
            test.is_false(open_service(sole):get({ component_id = cid }).success == true)

            -- Now site admin tries to revoke_subtree(cid, sole) -> MUST be rejected with LAST_ADMIN!
            local revoked = sa_svc:revoke_subtree({
                root_component_id = cid,
                subject = { subject_id = sole, subject_type = "user" },
            })
            test.is_false(revoked.success == true)
            test.eq(revoked.kind, errors.INVALID)
            test.contains(tostring(revoked.error or ""), "admin")

            -- Verify the grant row was preserved so site admin can reopen it cleanly.
            local listed = sa_svc:list_access({ component_id = cid })
            local row = find_row(listed.access, sole, "user")
            test.not_nil(row)
            test.eq(row.access_mask, ACCESS.FULL)
            test.eq(row.deny_mask, ACCESS.FULL)
            test.is_true(row.deny_by_admin == true)
        end)

        test.it("ordinary component co-admin cannot clear, weaken, or revoke a site-admin explicit deny", function()
            local owner = "r4-own-" .. suffix
            local carol = "r4-carol-" .. suffix
            local bob = "r4-bob-" .. suffix
            local sa = "r4-sa-" .. suffix
            local cid = register_as(owner, nil, "r4-deny-protect")

            local owner_svc = open_service(owner)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = carol, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = bob, subject_type = "user" },
                access_mask = ACCESS.READ_WRITE,
            }).success)

            local sa_svc = open_service(sa, {}, site_admin_scope())
            local carol_svc = open_service(carol)

            -- Site admin denies bob with deny_mask = 15 (sets deny_by_admin = 1).
            test.is_true(sa_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = bob, subject_type = "user" },
                deny_mask = ACCESS.FULL,
            }).success)
            test.is_false(open_service(bob):get({ component_id = cid }).success == true)

            -- Co-admin carol calling grant_subtree with omitted deny_mask preserves deny_mask = 15 & deny_by_admin = true.
            local carol_omitted = carol_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = bob, subject_type = "user" },
                access_mask = ACCESS.READ_WRITE,
            })
            test.is_true(carol_omitted.success == true, tostring(carol_omitted.error))
            test.is_false(open_service(bob):get({ component_id = cid }).success == true)
            local row_after_omitted = find_row(carol_svc:list_access({ component_id = cid }).access, bob, "user")
            test.not_nil(row_after_omitted)
            test.eq(row_after_omitted.deny_mask, ACCESS.FULL)
            test.is_true(row_after_omitted.deny_by_admin == true)

            -- Co-admin carol attempting explicit deny_mask = 0 -> rejected with PERMISSION_DENIED.
            local carol_clear = carol_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = bob, subject_type = "user" },
                access_mask = ACCESS.READ_WRITE,
                deny_mask = ACCESS.NONE,
            })
            test.is_false(carol_clear.success == true)
            test.eq(carol_clear.kind, errors.PERMISSION_DENIED)

            -- Co-admin carol attempting to weaken deny_mask from 15 to 2 -> rejected with PERMISSION_DENIED.
            local carol_weaken = carol_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = bob, subject_type = "user" },
                deny_mask = ACCESS.WRITE,
            })
            test.is_false(carol_weaken.success == true)
            test.eq(carol_weaken.kind, errors.PERMISSION_DENIED)

            -- Co-admin carol attempting revoke_subtree(cid, bob) -> rejected with PERMISSION_DENIED.
            local carol_revoke = carol_svc:revoke_subtree({
                root_component_id = cid,
                subject = { subject_id = bob, subject_type = "user" },
            })
            test.is_false(carol_revoke.success == true)
            test.eq(carol_revoke.kind, errors.PERMISSION_DENIED)
            test.is_false(open_service(bob):get({ component_id = cid }).success == true)

            -- Site admin clearing deny_mask = 0 succeeds, resets deny_by_admin = false, and bob regains access.
            local sa_clear = sa_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = bob, subject_type = "user" },
                access_mask = ACCESS.READ_WRITE,
                deny_mask = ACCESS.NONE,
            })
            test.is_true(sa_clear.success == true, tostring(sa_clear.error))
            test.is_true(open_service(bob):get({ component_id = cid }).success == true)
            local row_cleared = find_row(sa_svc:list_access({ component_id = cid }).access, bob, "user")
            test.not_nil(row_cleared)
            test.eq(row_cleared.deny_mask, ACCESS.NONE)
            test.is_false(row_cleared.deny_by_admin == true)

            -- Non-site-admin co-admin denying bob (deny_by_admin = false) CAN be cleared by co-admin with explicit deny_mask = 0.
            test.is_true(carol_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = bob, subject_type = "user" },
                deny_mask = ACCESS.FULL,
            }).success)
            test.is_false(open_service(bob):get({ component_id = cid }).success == true)
            local row_coadmin_deny = find_row(carol_svc:list_access({ component_id = cid }).access, bob, "user")
            test.not_nil(row_coadmin_deny)
            test.is_false(row_coadmin_deny.deny_by_admin == true)
            test.is_true(carol_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = bob, subject_type = "user" },
                deny_mask = ACCESS.NONE,
            }).success)
            test.is_true(open_service(bob):get({ component_id = cid }).success == true)
        end)

        test.it("check_last_admin accounts for ancestor-level denies and group-level self-lockout", function()
            local admin1 = "r4-anc-a1-" .. suffix
            local admin2 = "r4-anc-a2-" .. suffix
            local parent = register_as(admin1, nil, "r4-anc-parent")
            local child = register_as(admin1, parent, "r4-anc-child")

            -- Make child have no owner so admin1 can attempt self-revoke/downgrade.
            local db = assert(sql.get("app:db"))
            local _, del_err = db:execute("DELETE FROM kickside_component_meta WHERE component_id = $1 AND key = 'owner'", { child })
            db:release()
            test.is_nil(del_err)

            local a1_svc = open_service(admin1)
            -- Give admin2 direct FULL on child, then deny admin2 ADMIN on parent!
            test.is_true(a1_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = admin2, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)
            test.is_true(a1_svc:grant_subtree({
                root_component_id = parent,
                subject = { subject_id = admin2, subject_type = "user" },
                deny_mask = ACCESS.ADMIN,
            }).success)

            -- admin2 is effectively denied ADMIN on child via parent -> admin1 CANNOT revoke or downgrade self!
            local rev_self = a1_svc:revoke_subtree({
                root_component_id = child,
                subject = { subject_id = admin1, subject_type = "user" },
            })
            test.is_false(rev_self.success == true)
            test.eq(rev_self.kind, errors.INVALID)
            test.contains(tostring(rev_self.error or ""), "admin")

            local down_self = a1_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = admin1, subject_type = "user" },
                access_mask = ACCESS.READ,
            })
            test.is_false(down_self.success == true)
            test.eq(down_self.kind, errors.INVALID)
            test.contains(tostring(down_self.error or ""), "admin")

            -- Group-level self-lockout: sole non-owner direct admin belongs to grp; denying ADMIN on grp must be rejected.
            local grp = "r4-self-grp-" .. suffix
            local solo_admin = "r4-solo-grp-admin-" .. suffix
            local solo_cid = register_as(solo_admin, nil, "r4-solo-grp-item")
            local db2 = assert(sql.get("app:db"))
            local _, solo_del_err = db2:execute("DELETE FROM kickside_component_meta WHERE component_id = $1 AND key = 'owner'", { solo_cid })
            db2:release()
            test.is_nil(solo_del_err)
            local solo_svc = open_service(solo_admin, { grp })
            -- Also test when grp itself holds a direct ADMIN grant (must not count grp as another active admin!).
            test.is_true(solo_svc:grant_subtree({
                root_component_id = solo_cid,
                subject = { subject_id = grp, subject_type = "group" },
                access_mask = ACCESS.FULL,
            }).success)
            local grp_self_lock = solo_svc:grant_subtree({
                root_component_id = solo_cid,
                subject = { subject_id = grp, subject_type = "group" },
                deny_mask = ACCESS.ADMIN,
            })
            test.is_false(grp_self_lock.success == true)
            test.eq(grp_self_lock.kind, errors.INVALID)
            test.contains(tostring(grp_self_lock.error or ""), "admin")
            test.is_true(solo_svc:get({ component_id = solo_cid }).success == true)
        end)

        test.it("partial deny with omitted access_mask preserves existing direct access_mask instead of zeroing it", function()
            local owner = "pres-owner-" .. suffix
            local target = "pres-target-" .. suffix
            local cid = register_as(owner, nil, "pres-item")
            local owner_svc = open_service(owner)

            -- Direct FULL (15) grant on target.
            test.is_true(owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = target, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)

            -- Apply partial deny (WRITE = 2) with access_mask OMITTED -> preserves direct access_mask = 15!
            local res = owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = target, subject_type = "user" },
                deny_mask = ACCESS.WRITE,
            })
            test.is_true(res.success == true, tostring(res.error))

            local target_svc = open_service(target)
            local read_ctx = target_svc:get_access_context({ component_id = cid, access_mask = ACCESS.READ })
            test.is_true(read_ctx.success == true)
            -- 15 & ~2 = 13 (READ + DELETE + ADMIN; WRITE denied) — NOT 0!
            test.eq(read_ctx.access_level, ACCESS.FULL - ACCESS.WRITE)
            test.is_false(target_svc:get_access_context({ component_id = cid, access_mask = ACCESS.WRITE }).success == true)

            -- Verify stored row kept access_mask = 15, deny_mask = 2.
            local listed = owner_svc:list_access({ component_id = cid })
            local row = find_row(listed.access, target, "user")
            test.not_nil(row)
            test.eq(row.access_mask, ACCESS.FULL)
            test.eq(row.deny_mask, ACCESS.WRITE)

            -- Clear deny_mask = 0 (omitting access_mask) -> restores FULL (15)!
            test.is_true(owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = target, subject_type = "user" },
                deny_mask = ACCESS.NONE,
            }).success)
            local restored = target_svc:get_access_context({ component_id = cid, access_mask = ACCESS.READ })
            test.is_true(restored.success == true)
            test.eq(restored.access_level, ACCESS.FULL)
        end)

        test.it("owner email alias cannot bypass owner protection on HTTP share_component or direct service bindings", function()
            -- In share_directory_stub.lua, "member@northwind.example" resolves to "northwind-member-id".
            local owner_canonical = "northwind-member-id"
            local co_admin = "alias-coadmin-" .. suffix
            local cid = register_as(owner_canonical, nil, "alias-item")

            test.is_true(open_service(owner_canonical):grant_subtree({
                root_component_id = cid,
                subject = { subject_id = co_admin, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)

            local co_svc = open_service(co_admin)
            -- Direct service bindings reject email alias targeting owner.
            local direct_deny = co_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = "member@northwind.example", subject_type = "user" },
                deny_mask = ACCESS.FULL,
            })
            test.is_false(direct_deny.success == true)
            local direct_revoke = co_svc:revoke_subtree({
                root_component_id = cid,
                subject = { subject_id = "member@northwind.example", subject_type = "user" },
            })
            test.is_false(direct_revoke.success == true)

            -- HTTP share_component also rejects email alias targeting owner (400).
            local captured: { status: integer?, body: any } = {}
            local encoded_body = assert(json.encode({
                subject_id = "member@northwind.example",
                subject_type = "user",
                action = "deny",
            }))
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
            local comp_dep = {
                ACCESS = ACCESS,
                validate_access = function(target_id, req_mask)
                    local res = co_svc:get_access_context({ component_id = target_id, access_mask = req_mask })
                    if res and res.success then return res.access_level, nil end
                    return 0, errors.new({ kind = errors.PERMISSION_DENIED, message = tostring(res and res.error) })
                end,
                list_access = function(target_id)
                    local res = co_svc:list_access({ component_id = target_id })
                    return res.access, res.owner, nil, res.inherited_grants
                end,
                get_service = function() return co_svc, nil end,
            }
            share_api.new({
                http = runtime,
                component = comp_dep,
                security = {
                    actor = function() return { id = function() return co_admin end, meta = function() return {} end } end,
                    can = function() return false end,
                },
            }).handler()
            test.eq(captured.status, 400)
            test.is_false(captured.body.success)
            test.contains(tostring(captured.body.error or ""), "owner")
        end)

        test.it("child-only admin does not receive hidden ancestor source_component_id in inherited_grants", function()
            local owner = "anc-owner-" .. suffix
            local child_admin = "anc-child-admin-" .. suffix
            local grp = "anc-grp-" .. suffix
            local parent = register_as(owner, nil, "anc-parent")
            local child = register_as(owner, parent, "anc-child")

            local owner_svc = open_service(owner)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = parent,
                subject = { subject_id = grp, subject_type = "group" },
                access_mask = ACCESS.READ,
            }).success)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = child_admin, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)

            -- child_admin has ZERO access on parent -> inherited_grants omits source_component_id!
            local listed = open_service(child_admin):list_access({ component_id = child })
            test.is_true(listed.success == true, tostring(listed.error))
            local inh = find_row(listed.inherited_grants, grp, "group")
            test.not_nil(inh)
            test.is_true(inh.inherited == true)
            test.is_nil(inh.source_component_id)

            -- Once child_admin gains READ on parent, source_component_id is revealed.
            test.is_true(owner_svc:grant_subtree({
                root_component_id = parent,
                subject = { subject_id = child_admin, subject_type = "user" },
                access_mask = ACCESS.READ,
            }).success)
            local listed2 = open_service(child_admin):list_access({ component_id = child })
            local inh2 = find_row(listed2.inherited_grants, grp, "group")
            test.not_nil(inh2)
            test.eq(inh2.source_component_id, parent)
        end)

        test.it("confined, delegated, group, service, and maintenance actors cannot exercise component.access.admin override", function()
            local owner = "conf-owner-" .. suffix
            local cid = register_as(owner, nil, "conf-item")

            local confined_metas: { any } = {
                { "table access_filter", { access_filter = { prefixes = { "/nonexistent/" } } } },
                { "non-table access_filter", { access_filter = true } },
                { "credential_id", { credential_id = "cred-1" } },
                { "link_id", { link_id = "link-1" } },
                { "component_id", { component_id = cid } },
                { "execution_identity", { execution_identity = "v2" } },
            }
            for _, entry in ipairs(confined_metas) do
                local svc = open_service("conf-op-" .. suffix, {}, site_admin_scope(), entry[2])
                test.is_false(svc:list_access({ component_id = cid }).success == true, entry[1] .. " list_access")
                test.is_false(svc:grant_subtree({
                    root_component_id = cid,
                    subject = { subject_id = "conf-other-" .. suffix, subject_type = "user" },
                    access_mask = ACCESS.READ,
                }).success == true, entry[1] .. " grant_subtree")
                test.is_false(svc:revoke_subtree({
                    root_component_id = cid,
                    subject = { subject_id = owner, subject_type = "user" },
                }).success == true, entry[1] .. " revoke_subtree")
            end

            for _, non_user in ipairs({
                "system:lifecycle",
                "system:test.maintenance",
                "principal:group:grp-" .. suffix,
                "principal:service:svc-" .. suffix,
            }) do
                local svc = open_service(non_user, {}, site_admin_scope())
                test.is_false(svc:list_access({ component_id = cid }).success == true, non_user .. " list_access")
                test.is_false(svc:grant_subtree({
                    root_component_id = cid,
                    subject = { subject_id = "conf-other-" .. suffix, subject_type = "user" },
                    access_mask = ACCESS.READ,
                }).success == true, non_user .. " grant_subtree")
            end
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

            -- Unauthorized caller gets identical PERMISSION_DENIED for real, phantom, and unknown-email subjects
            -- (caller authorization runs BEFORE directory existence probes).
            local stranger_svc = open_service("phantom-stranger-" .. suffix)
            for _, subj in ipairs({
                { subject_id = "real-user-" .. suffix, subject_type = "user" },
                { subject_id = "phantom-user-" .. suffix, subject_type = "user" },
                { subject_id = "unknown@northwind.example", subject_type = "user" },
            }) do
                local denied = stranger_svc:grant_subtree({
                    root_component_id = cid,
                    subject = subj,
                    access_mask = ACCESS.READ,
                })
                test.is_false(denied.success == true)
                test.eq(denied.kind, errors.PERMISSION_DENIED, subj.subject_id)
            end
        end)

        test.it("HTTP share_component revoke resolves deleted user email alias without failing on exists == false", function()
            local owner = "delrev-owner-" .. suffix
            local cid = register_as(owner, nil, "delrev-item")
            local owner_svc = open_service(owner)

            -- Seed a stale grant for "deleted-northwind-id" (whose directory:exists returns false,
            -- while directory:resolve maps "deleted@northwind.example" -> "deleted-northwind-id").
            local db = assert(sql.get("app:db"))
            local _, ins_err = db:execute(
                "INSERT INTO kickside_component_access (access_id, subject_id, subject_type, component_id, source_component_id, access_mask, deny_mask, deny_by_admin, inherited)"
                .. " VALUES ($1, 'deleted-northwind-id', 'user', $2, $3, 1, 0, 0, 0)",
                { uuid.v7(), cid, cid })
            db:release()
            test.is_nil(ins_err)
            test.not_nil(find_row(owner_svc:list_access({ component_id = cid }).access, "deleted-northwind-id", "user"))

            local function call_http(body_table: any): any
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
                local comp_dep = {
                    ACCESS = ACCESS,
                    validate_access = function(target_id, req_mask)
                        local res = owner_svc:get_access_context({ component_id = target_id, access_mask = req_mask })
                        if res and res.success then return res.access_level, nil end
                        return 0, errors.new({ kind = errors.PERMISSION_DENIED, message = tostring(res and res.error) })
                    end,
                    list_access = function(target_id)
                        local res = owner_svc:list_access({ component_id = target_id })
                        return res.access, res.owner, nil, res.inherited_grants
                    end,
                    get_service = function() return owner_svc, nil end,
                }
                share_api.new({
                    http = runtime,
                    component = comp_dep,
                    security = {
                        actor = function() return { id = function() return owner end, meta = function() return {} end } end,
                        can = function() return false end,
                    },
                }).handler()
                return captured
            end

            -- Grant to deleted user email still fails with 400 (does not exist).
            local grant_deleted = call_http({
                subject_id = "deleted@northwind.example",
                subject_type = "user",
                access_mask = ACCESS.READ,
            })
            test.eq(grant_deleted.status, 400)
            test.is_false(grant_deleted.body.success)

            -- Revoke via deleted user email succeeds (200) and removes the stale grant row!
            local revoke_deleted = call_http({
                subject_id = "deleted@northwind.example",
                subject_type = "user",
                action = "revoke",
            })
            test.eq(revoke_deleted.status, 200)
            test.is_true(revoke_deleted.body.success)
            test.eq(revoke_deleted.body.result.subject_id, "deleted-northwind-id")
            test.is_nil(find_row(owner_svc:list_access({ component_id = cid }).access, "deleted-northwind-id", "user"))

            -- Direct component_service:revoke_subtree has full parity for deleted user email aliases!
            local db2 = assert(sql.get("app:db"))
            local _, ins_err2 = db2:execute(
                "INSERT INTO kickside_component_access (access_id, subject_id, subject_type, component_id, source_component_id, access_mask, deny_mask, deny_by_admin, inherited)"
                .. " VALUES ($1, 'deleted-northwind-id', 'user', $2, $3, 1, 0, 0, 0)",
                { uuid.v7(), cid, cid })
            db2:release()
            test.is_nil(ins_err2)
            local direct_rev = owner_svc:revoke_subtree({
                root_component_id = cid,
                subject = { subject_id = "deleted@northwind.example", subject_type = "user" },
            })
            test.is_true(direct_rev.success == true, tostring(direct_rev.error))
            test.is_true(direct_rev.changes_made == true)
            test.is_nil(find_row(owner_svc:list_access({ component_id = cid }).access, "deleted-northwind-id", "user"))
        end)

        test.it("clearing deny_mask = 0 never inserts a phantom (0, 0, 0) row and deletes pure deny-only rows", function()
            local owner = "r5-phantom-own-" .. suffix
            local target = "r5-phantom-tgt-" .. suffix
            local sa = "r5-phantom-sa-" .. suffix
            local cid = register_as(owner, nil, "r5-phantom-item")
            local owner_svc = open_service(owner)

            -- (a) Clearing a nonexistent deny inserts NO row and reports changes_made = false.
            local noop = owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = target, subject_type = "user" },
                deny_mask = ACCESS.NONE,
            })
            test.is_true(noop.success == true, tostring(noop.error))
            test.is_false(noop.changes_made == true)
            test.is_nil(find_row(owner_svc:list_access({ component_id = cid }).access, target, "user"))

            -- Also verify an orphan component stays adoptable after a site-admin no-op deny clear.
            local orphan = register_as(owner, nil, "r5-orphan-item")
            local db = assert(sql.get("app:db"))
            local _, del_grant_err = db:execute("DELETE FROM kickside_component_access WHERE component_id = $1", { orphan })
            db:release()
            test.is_nil(del_grant_err)
            local sa_svc = open_service(sa, {}, site_admin_scope())
            local orphan_noop = sa_svc:grant_subtree({
                root_component_id = orphan,
                subject = { subject_id = target, subject_type = "user" },
                deny_mask = ACCESS.NONE,
            })
            test.is_true(orphan_noop.success == true, tostring(orphan_noop.error))
            test.is_false(orphan_noop.changes_made == true)
            local orphan_rows = sa_svc:list_access({ component_id = orphan })
            test.eq(#orphan_rows.access, 0)

            -- (b) Creating a pure deny-only row (access_mask = 0, deny_mask = 15) then clearing deny_mask = 0
            -- DELETES the row cleanly rather than leaving a dead (0, 0, 0) row behind!
            local denied = owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = target, subject_type = "user" },
                deny_mask = ACCESS.FULL,
            })
            test.is_true(denied.success == true, tostring(denied.error))
            test.is_true(denied.changes_made == true)
            local stored = find_row(owner_svc:list_access({ component_id = cid }).access, target, "user")
            test.not_nil(stored)
            test.eq(stored.access_mask, 0)
            test.eq(stored.deny_mask, ACCESS.FULL)

            local cleared = owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = target, subject_type = "user" },
                deny_mask = ACCESS.NONE,
            })
            test.is_true(cleared.success == true, tostring(cleared.error))
            test.is_true(cleared.changes_made == true)
            test.is_nil(find_row(owner_svc:list_access({ component_id = cid }).access, target, "user"))

            -- Verify zero rows exist in DB for (cid, user, target).
            local db2 = assert(sql.get("app:db"))
            local db_rows, qerr = db2:query(
                "SELECT access_mask, deny_mask, deny_by_admin FROM kickside_component_access WHERE component_id = $1 AND subject_type = 'user' AND subject_id = $2",
                { cid, target })
            db2:release()
            test.is_nil(qerr)
            test.eq(#db_rows, 0)
        end)

        test.it("non-site-admin group deny protects subtree owners and blocks inherited-only and multi-admin group lockouts", function()
            -- (a) Sole admin A inheriting ADMIN ONLY via group G on ancestor P (zero direct rows on C)
            -- CANNOT lock themselves out by calling grant_subtree(C, { group, G }, { deny_mask = ADMIN }).
            local setup = "r5-inh-setup-" .. suffix
            local inherited_admin = "r5-inh-admin-" .. suffix
            local inh_grp = "r5-inh-grp-" .. suffix
            local parent = register_as(setup, nil, "r5-inh-parent")
            local child = register_as(setup, parent, "r5-inh-child")
            test.is_true(open_service(setup):grant_subtree({
                root_component_id = parent,
                subject = { subject_id = inh_grp, subject_type = "group" },
                access_mask = ACCESS.FULL,
            }).success)
            -- Remove setup's direct grant & owner meta on child so child has zero direct rows.
            local db = assert(sql.get("app:db"))
            local _, err1 = db:execute("DELETE FROM kickside_component_access WHERE component_id = $1", { child })
            local _, err2 = db:execute("DELETE FROM kickside_component_meta WHERE component_id = $1 AND key = 'owner'", { child })
            db:release()
            test.is_nil(err1)
            test.is_nil(err2)

            local inh_svc = open_service(inherited_admin, { inh_grp })
            test.is_true(inh_svc:get({ component_id = child }).success == true)
            local inh_lockout = inh_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = inh_grp, subject_type = "group" },
                deny_mask = ACCESS.ADMIN,
            })
            test.is_false(inh_lockout.success == true)
            test.eq(inh_lockout.kind, errors.INVALID)
            test.contains(tostring(inh_lockout.error or ""), "admin")
            test.is_true(inh_svc:get({ component_id = child }).success == true)

            -- (b) Ordinary co-admin CANNOT deny group "grp-alpha" containing component owner (PERMISSION_DENIED),
            -- while site_admin CAN deny "grp-alpha"!
            local alpha_owner = "r5-own-grp-alpha-" .. suffix
            local co_admin = "r5-coadmin-" .. suffix
            local sa = "r5-sa-" .. suffix
            local owned_cid = register_as(alpha_owner, nil, "r5-alpha-owned")
            test.is_true(open_service(alpha_owner):grant_subtree({
                root_component_id = owned_cid,
                subject = { subject_id = co_admin, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)

            local co_deny_owner_grp = open_service(co_admin):grant_subtree({
                root_component_id = owned_cid,
                subject = { subject_id = "grp-alpha", subject_type = "group" },
                deny_mask = ACCESS.READ,
            })
            test.is_false(co_deny_owner_grp.success == true)
            test.eq(co_deny_owner_grp.kind, errors.PERMISSION_DENIED)
            test.contains(tostring(co_deny_owner_grp.error or ""), "owner")

            local sa_deny_owner_grp = open_service(sa, {}, site_admin_scope()):grant_subtree({
                root_component_id = owned_cid,
                subject = { subject_id = "grp-alpha", subject_type = "group" },
                deny_mask = ACCESS.FULL,
            })
            test.is_true(sa_deny_owner_grp.success == true, tostring(sa_deny_owner_grp.error))

            -- (c) Ordinary co-admin A (in grp-alpha) CANNOT deny ADMIN to grp-alpha when the only
            -- other direct admin B also belongs to grp-alpha (LAST_ADMIN), while adding a third
            -- direct admin D outside grp-alpha allows it.
            local admin_a = "r5-a-grp-alpha-" .. suffix
            local admin_b = "r5-b-grp-alpha-" .. suffix
            local admin_d = "r5-d-outside-" .. suffix
            local multi_cid = register_as(admin_a, nil, "r5-alpha-multi")
            test.is_true(open_service(admin_a):grant_subtree({
                root_component_id = multi_cid,
                subject = { subject_id = admin_b, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)
            -- Clear recorded owner so owner-protection does not short-circuit before LAST_ADMIN.
            local db2 = assert(sql.get("app:db"))
            local _, err3 = db2:execute("DELETE FROM kickside_component_meta WHERE component_id = $1 AND key = 'owner'", { multi_cid })
            db2:release()
            test.is_nil(err3)

            local multi_lockout = open_service(admin_a, { "grp-alpha" }):grant_subtree({
                root_component_id = multi_cid,
                subject = { subject_id = "grp-alpha", subject_type = "group" },
                deny_mask = ACCESS.ADMIN,
            })
            test.is_false(multi_lockout.success == true)
            test.eq(multi_lockout.kind, errors.INVALID)
            test.contains(tostring(multi_lockout.error or ""), "admin")

            -- Adding direct admin D (outside grp-alpha) provides a surviving active admin -> allowed!
            test.is_true(open_service(admin_a, { "grp-alpha" }):grant_subtree({
                root_component_id = multi_cid,
                subject = { subject_id = admin_d, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)
            local allowed_now = open_service(admin_a, { "grp-alpha" }):grant_subtree({
                root_component_id = multi_cid,
                subject = { subject_id = "grp-alpha", subject_type = "group" },
                deny_mask = ACCESS.ADMIN,
            })
            test.is_true(allowed_now.success == true, tostring(allowed_now.error))
        end)

        test.it("HTTP list_component_access propagates actor_err and list_access handles uppercase UUIDs cleanly", function()
            -- actor_err propagation in list_component_access -> 503 UNAVAILABLE (not 401).
            local captured: { status: integer?, body: any } = {}
            local runtime = {
                CONTENT = http.CONTENT,
                STATUS = http.STATUS,
                request = function() return { param = function(_, key) return key == "id" and uuid.v7() or nil end } end,
                response = function()
                    return {
                        set_content_type = function() end,
                        set_status = function(_, s) captured.status = s end,
                        write_json = function(_, v) captured.body = v end,
                    }
                end,
            }
            list_api.new({
                http = runtime,
                security = {
                    actor = function()
                        return nil, errors.new({ kind = errors.UNAVAILABLE, message = "actor store unavailable", retryable = true })
                    end,
                },
                component = {
                    list_access = function() error("must not call list_access when actor fails") end,
                },
            }).handler()
            test.eq(captured.status, 503)
            test.is_false(captured.body.success)

            -- Uppercase UUID input to list_access must never misclassify direct rows as inherited_grants on PostgreSQL.
            local owner = "r5-uuid-own-" .. suffix
            local cid = register_as(owner, nil, "r5-uuid-item")
            local db = assert(sql.get("app:db"))
            local dialect = db:type()
            db:release()
            if dialect == sql.type.POSTGRES then
                local listed = open_service(owner):list_access({ component_id = string.upper(cid) })
                test.is_true(listed.success == true, tostring(listed.error))
                test.not_nil(find_row(listed.access, owner, "user"))
                test.eq(#(listed.inherited_grants or {}), 0)
            end
        end)

        test.it("check_last_admin accounts for existing direct and ancestor group ADMIN denies and stale snapshots", function()
            local sa = "r6-sa-" .. suffix
            local sa_svc = open_service(sa, {}, site_admin_scope())

            -- (a1) Direct group ADMIN deny on C disables admin A (in grp-alpha); B cannot be revoked or downgraded.
            local admin_a = "r6-a-grp-alpha-" .. suffix
            local admin_b = "r6-b-plain-" .. suffix
            local c1 = register_as(admin_a, nil, "r6-direct-grp-deny")
            test.is_true(open_service(admin_a):grant_subtree({
                root_component_id = c1,
                subject = { subject_id = admin_b, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)
            local db = assert(sql.get("app:db"))
            local _, del_err = db:execute("DELETE FROM kickside_component_meta WHERE component_id = $1 AND key = 'owner'", { c1 })
            db:release()
            test.is_nil(del_err)

            test.is_true(sa_svc:grant_subtree({
                root_component_id = c1,
                subject = { subject_id = "grp-alpha", subject_type = "group" },
                deny_mask = ACCESS.ADMIN,
            }).success)

            local rev_b = sa_svc:revoke_subtree({
                root_component_id = c1,
                subject = { subject_id = admin_b, subject_type = "user" },
            })
            test.is_false(rev_b.success == true)
            test.eq(rev_b.kind, errors.INVALID)
            test.contains(tostring(rev_b.error or ""), "admin")

            local down_b = sa_svc:grant_subtree({
                root_component_id = c1,
                subject = { subject_id = admin_b, subject_type = "user" },
                access_mask = ACCESS.READ,
            })
            test.is_false(down_b.success == true)
            test.eq(down_b.kind, errors.INVALID)
            test.contains(tostring(down_b.error or ""), "admin")

            -- (a2) Ancestor group ADMIN deny on P disables admin A on child C2; B cannot be revoked or downgraded.
            local p = register_as(admin_b, nil, "r6-anc-p")
            local c2 = register_as(admin_b, p, "r6-anc-c")
            test.is_true(open_service(admin_b):grant_subtree({
                root_component_id = c2,
                subject = { subject_id = admin_a, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)
            local db2 = assert(sql.get("app:db"))
            local _, del_err2 = db2:execute("DELETE FROM kickside_component_meta WHERE component_id = $1 AND key = 'owner'", { c2 })
            db2:release()
            test.is_nil(del_err2)

            test.is_true(sa_svc:grant_subtree({
                root_component_id = p,
                subject = { subject_id = "grp-alpha", subject_type = "group" },
                deny_mask = ACCESS.ADMIN,
            }).success)

            local rev_b2 = open_service(admin_b):revoke_subtree({
                root_component_id = c2,
                subject = { subject_id = admin_b, subject_type = "user" },
            })
            test.is_false(rev_b2.success == true)
            test.eq(rev_b2.kind, errors.INVALID)
            test.contains(tostring(rev_b2.error or ""), "admin")

            local down_b2 = open_service(admin_b):grant_subtree({
                root_component_id = c2,
                subject = { subject_id = admin_b, subject_type = "user" },
                access_mask = ACCESS.READ,
            })
            test.is_false(down_b2.success == true)
            test.eq(down_b2.kind, errors.INVALID)
            test.contains(tostring(down_b2.error or ""), "admin")

            -- (b) A (in grp-alpha, already denied ADMIN) + B (in grp-beta): denying ADMIN to grp-beta is refused with LAST_ADMIN!
            local admin_b_beta = "r6-b-grp-beta-" .. suffix
            local c3 = register_as(admin_b_beta, nil, "r6-two-groups")
            test.is_true(open_service(admin_b_beta):grant_subtree({
                root_component_id = c3,
                subject = { subject_id = admin_a, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)
            local db3 = assert(sql.get("app:db"))
            local _, del_err3 = db3:execute("DELETE FROM kickside_component_meta WHERE component_id = $1 AND key = 'owner'", { c3 })
            db3:release()
            test.is_nil(del_err3)

            test.is_true(sa_svc:grant_subtree({
                root_component_id = c3,
                subject = { subject_id = "grp-alpha", subject_type = "group" },
                deny_mask = ACCESS.ADMIN,
            }).success)
            local deny_beta = open_service(admin_b_beta, { "grp-beta" }):grant_subtree({
                root_component_id = c3,
                subject = { subject_id = "grp-beta", subject_type = "group" },
                deny_mask = ACCESS.ADMIN,
            })
            test.is_false(deny_beta.success == true)
            test.eq(deny_beta.kind, errors.INVALID)
            test.contains(tostring(deny_beta.error or ""), "admin")

            -- (c) Stale checked_admins snapshot returns retryable CONFLICT with component_access_check_stale.
            local db4 = assert(sql.get("app:db"))
            local tx4 = assert(db4:begin())
            local _, stale_err = ops.apply_subtree_access(tx4, db4, c3, admin_b_beta, 0, true, "user", {
                checked_groups = { ["grp-alpha"] = true },
                checked_admins = { [admin_b_beta] = true }, -- intentionally omits admin_a!
                admin_denied_users = { [admin_a] = true },
            })
            tx4:rollback()
            db4:release()
            test.not_nil(stale_err)
            test.is_true(errors.is(stale_err, errors.CONFLICT))
            test.is_true(stale_err:retryable() == true)
            test.eq(stale_err:details().code, "component_access_check_stale")
        end)

        test.it("non-site-admin direct user deny protects descendant component owners symmetrically", function()
            local folder_owner = "r6-folder-own-" .. suffix
            local child_owner = "r6-child-own-" .. suffix
            local sa = "r6-desc-sa-" .. suffix

            local folder = register_as(folder_owner, nil, "r6-folder")
            -- Grant child_owner WRITE on folder so child_owner can own child C under folder.
            test.is_true(open_service(folder_owner):grant_subtree({
                root_component_id = folder,
                subject = { subject_id = child_owner, subject_type = "user" },
                access_mask = ACCESS.READ_WRITE,
            }).success)
            local child = register_as(child_owner, folder, "r6-child-owned-by-o")

            -- Folder owner A attempting direct user deny on child owner O at folder -> PERMISSION_DENIED!
            local deny_desc_owner = open_service(folder_owner):grant_subtree({
                root_component_id = folder,
                subject = { subject_id = child_owner, subject_type = "user" },
                deny_mask = ACCESS.FULL,
            })
            test.is_false(deny_desc_owner.success == true)
            test.eq(deny_desc_owner.kind, errors.PERMISSION_DENIED)
            test.contains(tostring(deny_desc_owner.error or ""), "owner")

            -- Folder owner A CAN still revoke O's folder share without losing O's child ownership!
            local revoke_folder_share = open_service(folder_owner):revoke_subtree({
                root_component_id = folder,
                subject = { subject_id = child_owner, subject_type = "user" },
            })
            test.is_true(revoke_folder_share.success == true, tostring(revoke_folder_share.error))
            test.is_true(open_service(child_owner):get({ component_id = child }).success == true)

            -- Site admin CAN place an explicit deny on child_owner at folder!
            local sa_deny = open_service(sa, {}, site_admin_scope()):grant_subtree({
                root_component_id = folder,
                subject = { subject_id = child_owner, subject_type = "user" },
                deny_mask = ACCESS.FULL,
            })
            test.is_true(sa_deny.success == true, tostring(sa_deny.error))
            test.is_false(open_service(child_owner):get({ component_id = child }).success == true)
        end)

        test.it("grant_access returns actual preserved access_mask on deny clear and propagates db_type errors", function()
            local owner = "r6-ga-own-" .. suffix
            local target = "r6-ga-tgt-" .. suffix
            local cid = register_as(owner, nil, "r6-ga-item")

            local owner_svc = open_service(owner)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = target, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = target, subject_type = "user" },
                deny_mask = ACCESS.WRITE,
            }).success)

            -- Clearing deny_mask = 0 with preserve_access_mask = true returns actual preserved access_mask = 15!
            local db = assert(sql.get("app:db"))
            local tx = assert(db:begin())
            local res, gerr = ops.dispatch(tx, db, {
                type = ops.COMMAND_TYPES.GRANT_ACCESS,
                payload = {
                    component_id = cid,
                    subject_id = target,
                    subject_type = "user",
                    preserve_access_mask = true,
                    deny_mask = 0,
                },
            })
            test.is_nil(gerr, tostring(gerr))
            test.not_nil(res)
            test.eq(res.access_mask, ACCESS.FULL)
            test.eq(res.deny_mask, 0)
            test.is_true(res.changes_made == true)
            tx:commit()
            db:release()

            -- Propagate db_type() errors and reject nil/empty dialect with INTERNAL instead of falling back to SQLite.
            local fault = errors.new({ kind = errors.UNAVAILABLE, message = "dialect probe failed", retryable = true })
            local fake_tx: any = {
                db_type = function() return nil, fault end,
                query = function() error("must not execute SQL after dialect error") end,
                execute = function() error("must not execute SQL after dialect error") end,
            }
            local bad_res, bad_err = ops.dispatch(fake_tx, fake_tx, {
                type = ops.COMMAND_TYPES.GRANT_ACCESS,
                payload = {
                    component_id = cid,
                    subject_id = target,
                    subject_type = "user",
                    access_mask = ACCESS.READ,
                },
            })
            test.is_nil(bad_res)
            test.not_nil(bad_err)
            test.is_true(errors.is(bad_err, errors.UNAVAILABLE))

            for _, missing_val in ipairs({ false, "" }) do
                local missing_tx: any = {
                    db_type = function() return missing_val == false and nil or "", nil end,
                    query = function() error("must not execute SQL after nil/empty dialect") end,
                    execute = function() error("must not execute SQL after nil/empty dialect") end,
                }
                local nil_res, nil_err = ops.dispatch(missing_tx, missing_tx, {
                    type = ops.COMMAND_TYPES.GRANT_ACCESS,
                    payload = {
                        component_id = cid,
                        subject_id = target,
                        subject_type = "user",
                        access_mask = ACCESS.READ,
                    },
                })
                test.is_nil(nil_res)
                test.not_nil(nil_err)
                test.is_true(errors.is(nil_err, errors.INTERNAL))
                test.is_false(nil_err:retryable())
            end

            -- grant_subtree surfaces preserved access_mask on deny-only updates and clears.
            local deny_res = owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = target, subject_type = "user" },
                deny_mask = ACCESS.WRITE,
            })
            test.is_true(deny_res.success == true, tostring(deny_res.error))
            test.eq(deny_res.access_mask, ACCESS.FULL)
            local clear_res = owner_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = target, subject_type = "user" },
                deny_mask = ACCESS.NONE,
            })
            test.is_true(clear_res.success == true, tostring(clear_res.error))
            test.eq(clear_res.access_mask, ACCESS.FULL)
        end)

        test.it("set_placement reparent blocks owner-deny bypasses and zero-admin lockouts", function()
            -- (a1) Co-admin bob cannot move alice-owned Child into EvilFolder where alice has a direct user deny.
            local alice = "r7-mv-alice-" .. suffix
            local bob = "r7-mv-bob-" .. suffix
            local child = register_as(alice, nil, "r7-alice-child")
            test.is_true(open_service(alice):grant_subtree({
                root_component_id = child,
                subject = { subject_id = bob, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)

            local evil_direct = register_as(bob, nil, "r7-evil-direct")
            test.is_true(open_service(bob):grant_subtree({
                root_component_id = evil_direct,
                subject = { subject_id = alice, subject_type = "user" },
                deny_mask = ACCESS.FULL,
            }).success)

            local blocked_direct = open_service(bob):set_placement({
                component_id = child,
                parent_id = evil_direct,
            })
            test.is_false(blocked_direct.success == true)
            test.eq(blocked_direct.kind, errors.PERMISSION_DENIED)
            test.contains(tostring(blocked_direct.error or ""), "owner")
            -- Alice still has full access to her child and child stayed at root.
            local alice_after = open_service(alice):get({ component_id = child })
            test.is_true(alice_after.success == true)
            test.is_nil(alice_after.parent_id)

            -- (a2) Co-admin bob cannot move alpha_alice-owned Child into EvilFolder with a group deny on grp-alpha!
            local alpha_alice = "r7-mv-grp-alpha-" .. suffix
            local alpha_child = register_as(alpha_alice, nil, "r7-alpha-child")
            test.is_true(open_service(alpha_alice):grant_subtree({
                root_component_id = alpha_child,
                subject = { subject_id = bob, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)
            local evil_group = register_as(bob, nil, "r7-evil-group")
            test.is_true(open_service(bob):grant_subtree({
                root_component_id = evil_group,
                subject = { subject_id = "grp-alpha", subject_type = "group" },
                deny_mask = ACCESS.READ,
            }).success)

            local blocked_group = open_service(bob):set_placement({
                component_id = alpha_child,
                parent_id = evil_group,
            })
            test.is_false(blocked_group.success == true)
            test.eq(blocked_group.kind, errors.PERMISSION_DENIED)
            test.contains(tostring(blocked_group.error or ""), "owner")
            test.is_true(open_service(alpha_alice):get({ component_id = alpha_child }).success == true)

            -- (b) Moving Child where bob only inherited ADMIN from OldParent, and sole direct admin alice
            -- is denied ADMIN on TargetFolder (where bob has only READ_WRITE, no ADMIN), leaves 0 effective admins -> INVALID!
            local old_parent = register_as(bob, nil, "r7-old-parent")
            test.is_true(open_service(bob):grant_subtree({
                root_component_id = old_parent,
                subject = { subject_id = alice, subject_type = "user" },
                access_mask = ACCESS.READ_WRITE,
            }).success)
            local target_holder = "r7-target-holder-" .. suffix
            local no_admin_child = register_as(alice, old_parent, "r7-no-admin-child")
            -- Clear recorded owner on no_admin_child so owner-protection does not short-circuit before zero-admin check.
            local db = assert(sql.get("app:db"))
            local _, del_err = db:execute("DELETE FROM kickside_component_meta WHERE component_id = $1 AND key = 'owner'", { no_admin_child })
            db:release()
            test.is_nil(del_err)

            -- Create TargetFolder where target_holder is denied ADMIN via site_admin, bob has READ_WRITE (no ADMIN),
            -- and alice has explicit ADMIN deny.
            local target_folder = register_as(target_holder, nil, "r7-target-folder")
            test.is_true(open_service(target_holder):grant_subtree({
                root_component_id = target_folder,
                subject = { subject_id = bob, subject_type = "user" },
                access_mask = ACCESS.READ_WRITE,
            }).success)
            test.is_true(open_service(target_holder):grant_subtree({
                root_component_id = target_folder,
                subject = { subject_id = alice, subject_type = "user" },
                deny_mask = ACCESS.ADMIN,
            }).success)
            local sa_svc = open_service("r7-sa-" .. suffix, {}, site_admin_scope())
            test.is_true(sa_svc:grant_subtree({
                root_component_id = target_folder,
                subject = { subject_id = target_holder, subject_type = "user" },
                deny_mask = ACCESS.ADMIN,
            }).success)

            local zero_admin_move = open_service(bob):set_placement({
                component_id = no_admin_child,
                parent_id = target_folder,
            })
            test.is_false(zero_admin_move.success == true)
            test.eq(zero_admin_move.kind, errors.INVALID)
            test.contains(tostring(zero_admin_move.error or ""), "admin")

            -- (c) Clean reparent into an un-denied folder where Child retains its admin succeeds cleanly.
            local clean_folder = register_as(bob, nil, "r7-clean-folder")
            local ok_move = open_service(bob):set_placement({
                component_id = child,
                parent_id = clean_folder,
            })
            test.is_true(ok_move.success == true, tostring(ok_move.error))
            test.eq(ok_move.parent_id, clean_folder)
            test.is_true(open_service(alice):get({ component_id = child }).success == true)
        end)

        test.it("grant_subtree and revoke_subtree succeed under a caller scope lacking direct directory access", function()
            local owner = "r7-nodir-own-" .. suffix
            local target = "r7-nodir-tgt-" .. suffix
            local sa = "r7-nodir-sa-" .. suffix
            local cid = register_as(owner, nil, "r7-nodir-item")

            local no_dir_pol = assert(security.policy("app.component_suites.binding:no_directory_caller_policy"))
            local owner_actor = security.new_actor(owner, { security_groups = {} })
            -- Confirm the caller's own policy grants ZERO access to the principal directory contract.
            test.eq(no_dir_pol:evaluate(owner_actor, "contract.get", "kickside.contract:directory"), "undefined")
            test.eq(no_dir_pol:evaluate(owner_actor, "contract.call", "exists"), "undefined")
            test.eq(no_dir_pol:evaluate(owner_actor, "contract.call", "resolve"), "undefined")
            test.eq(no_dir_pol:evaluate(owner_actor, "contract.call", "groups"), "undefined")

            local restricted_scope = security.new_scope({ no_dir_pol })
            local restricted_owner = open_service(owner, {}, restricted_scope)

            -- User grant, email-alias grant, group grant, and revoke all succeed via function-scoped policies!
            local g_user = restricted_owner:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = target, subject_type = "user" },
                access_mask = ACCESS.READ,
            })
            test.is_true(g_user.success == true, tostring(g_user.error))

            local g_email = restricted_owner:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = "member@northwind.example", subject_type = "user" },
                access_mask = ACCESS.READ,
            })
            test.is_true(g_email.success == true, tostring(g_email.error))

            local g_group = restricted_owner:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = "grp-alpha", subject_type = "group" },
                access_mask = ACCESS.READ,
            })
            test.is_true(g_group.success == true, tostring(g_group.error))

            local r_email = restricted_owner:revoke_subtree({
                root_component_id = cid,
                subject = { subject_id = "member@northwind.example", subject_type = "user" },
            })
            test.is_true(r_email.success == true, tostring(r_email.error))

            -- Site admin WITHOUT directory_access can also apply explicit deny via function-scoped policies!
            local admin_pol = assert(security.policy("app.component_suites.binding:component_access_admin_policy"))
            local restricted_sa = open_service(sa, {}, security.new_scope({ no_dir_pol, admin_pol }))
            local sa_deny = restricted_sa:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = target, subject_type = "user" },
                deny_mask = ACCESS.FULL,
            })
            test.is_true(sa_deny.success == true, tostring(sa_deny.error))

            -- Least-privilege contract.security: share_directory_security grants only "security", never "*".
            local sec_pol = assert(security.policy("kickside.component:share_directory_security"))
            test.eq(sec_pol:evaluate(owner_actor, "contract.security", "security"), "allow")
            test.eq(sec_pol:evaluate(owner_actor, "contract.security", "other_resource"), "undefined")

            -- HTTP share_component and all three service bindings carry the 4 least-privilege share_directory_* policies.
            local required_policies = {
                ["kickside.component:share_directory_contracts"] = true,
                ["kickside.component:share_directory_implementations"] = true,
                ["kickside.component:share_directory_security"] = true,
                ["kickside.component:share_directory_methods"] = true,
            }
            for _, entry_id in ipairs({
                "kickside.component.api:share_component",
                "kickside.component.binding:grant_subtree_func",
                "kickside.component.binding:revoke_subtree_func",
                "kickside.component.binding:set_placement_func",
            }) do
                local entry, entry_err = registry.get(entry_id)
                test.is_nil(entry_err, entry_id)
                test.not_nil(entry, entry_id)
                local found: { [string]: boolean } = {}
                local sec_cfg = entry.data and entry.data.security or nil
                for _, pid in ipairs((sec_cfg and sec_cfg.policies) or {}) do
                    found[pid] = true
                end
                for pid in pairs(required_policies) do
                    test.is_true(found[pid] == true, entry_id .. " missing " .. pid)
                end
            end

            -- HTTP share_component with an email alias succeeds under no_directory_caller_policy
            -- combined with share_component's own declared function policies.
            local captured_http: { status: integer?, body: any } = {}
            local encoded_email_share = assert(json.encode({
                subject_id = "member@northwind.example",
                subject_type = "user",
                access_mask = ACCESS.READ,
            }))
            local http_runtime = {
                CONTENT = http.CONTENT,
                STATUS = http.STATUS,
                request = function()
                    return {
                        param = function(_, key) return key == "id" and cid or nil end,
                        body = function() return encoded_email_share, nil end,
                    }
                end,
                response = function()
                    return {
                        set_content_type = function() end,
                        set_status = function(_, s) captured_http.status = s end,
                        write_json = function(_, v) captured_http.body = v end,
                    }
                end,
            }
            local share_entry = assert(registry.get("kickside.component.api:share_component"))
            local http_policies: { security.Policy } = { no_dir_pol }
            for _, pid in ipairs(share_entry.data.security.policies) do
                http_policies[#http_policies + 1] = assert(security.policy(pid))
            end
            local http_scope = security.new_scope(http_policies)
            local dir_def = assert(contract.get("kickside.contract:directory"))
            local dir_inst = assert((dir_def :: any):with_actor(owner_actor):with_scope(http_scope):open())
            local resolved_check, resolved_err = dir_inst:resolve({ refs = { { type = "user", id = "member@northwind.example" } } })
            test.is_nil(resolved_err, tostring(resolved_err))
            test.eq(resolved_check.principals[1].id, "northwind-member-id")

            share_api.new({
                http = http_runtime,
                security = {
                    actor = function() return owner_actor end,
                    can = function() return false end,
                },
                component = {
                    ACCESS = ACCESS,
                    validate_access = function(target_id, req_mask)
                        local res = restricted_owner:get({ component_id = target_id })
                        if res and res.success then return ACCESS.FULL, nil end
                        return 0, errors.new({ kind = errors.PERMISSION_DENIED, message = "denied" })
                    end,
                    list_access = function(target_id)
                        local res = restricted_owner:list_access({ component_id = target_id })
                        return res.access, res.owner, nil, res.inherited_grants
                    end,
                    get_service = function() return restricted_owner, nil end,
                },
            }).handler()
            test.eq(captured_http.status, 200)
            test.is_true(captured_http.body.success)
            test.eq(captured_http.body.result.subject_id, "northwind-member-id")
        end)

        test.it("set_placement blocks non-site-admin from stripping ancestor site-admin denies and allows same-parent reorders", function()
            local owner = "r8-sadeny-own-" .. suffix
            local target = "r8-sadeny-tgt-" .. suffix
            local writer = "r8-sadeny-wrt-" .. suffix
            local sa = "r8-sadeny-sa-" .. suffix

            local p1 = register_as(owner, nil, "r8-p1")
            local p1_sub = register_as(owner, p1, "r8-p1-sub")
            local p2 = register_as(owner, nil, "r8-p2")
            local child = register_as(owner, p1, "r8-child")

            local owner_svc = open_service(owner)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = p1,
                subject = { subject_id = target, subject_type = "user" },
                access_mask = ACCESS.READ,
            }).success)
            test.is_true(owner_svc:grant_subtree({
                root_component_id = p1,
                subject = { subject_id = writer, subject_type = "user" },
                access_mask = ACCESS.READ_WRITE,
            }).success)

            -- Site admin places an explicit deny (deny_by_admin = 1) on P1 for target.
            local sa_svc = open_service(sa, {}, site_admin_scope())
            test.is_true(sa_svc:grant_subtree({
                root_component_id = p1,
                subject = { subject_id = target, subject_type = "user" },
                deny_mask = ACCESS.FULL,
            }).success)
            test.is_false(open_service(target):get({ component_id = child }).success == true)

            -- Non-site-admin owner CANNOT move child to root (parent_id = false) -> PERMISSION_DENIED!
            local to_root = owner_svc:set_placement({ component_id = child, parent_id = false })
            test.is_false(to_root.success == true)
            test.eq(to_root.kind, errors.PERMISSION_DENIED)
            test.contains(tostring(to_root.error or ""), "site-admin deny")

            -- Non-site-admin owner CANNOT move child to P2 (outside P1's deny) -> PERMISSION_DENIED!
            local to_p2 = owner_svc:set_placement({ component_id = child, parent_id = p2 })
            test.is_false(to_p2.success == true)
            test.eq(to_p2.kind, errors.PERMISSION_DENIED)
            test.contains(tostring(to_p2.error or ""), "site-admin deny")

            -- Target remains denied on child!
            test.is_false(open_service(target):get({ component_id = child }).success == true)

            -- No-op same-parent reorder with explicit parent_id = P1 succeeds for BOTH ADMIN (owner) and WRITE (writer)!
            local admin_reorder = owner_svc:set_placement({ component_id = child, parent_id = p1, position = "a" })
            test.is_true(admin_reorder.success == true, tostring(admin_reorder.error))
            test.eq(admin_reorder.position, "a")
            local writer_reorder = open_service(writer):set_placement({ component_id = child, parent_id = p1, position = "b" })
            test.is_true(writer_reorder.success == true, tostring(writer_reorder.error))
            test.eq(writer_reorder.position, "b")

            -- Moving child into P1_sub (still under P1, so deny_by_admin = 1 still covers child) succeeds!
            local to_sub = owner_svc:set_placement({ component_id = child, parent_id = p1_sub })
            test.is_true(to_sub.success == true, tostring(to_sub.error))
            test.eq(to_sub.parent_id, p1_sub)

            -- Site admin holding ADMIN on child CAN move child out to root!
            test.is_true(owner_svc:grant_subtree({
                root_component_id = child,
                subject = { subject_id = sa, subject_type = "user" },
                access_mask = ACCESS.FULL,
            }).success)
            local sa_move = sa_svc:set_placement({ component_id = child, parent_id = false })
            test.is_true(sa_move.success == true, tostring(sa_move.error))
            test.is_nil(sa_move.parent_id)
        end)

        test.it("set_placement evaluates post-move effective admins across every node in the moved subtree including root moves", function()
            local dave = "r8-sub-dave-" .. suffix
            local carol = "r8-sub-carol-" .. suffix

            -- P1 owned by Dave (Dave has ADMIN on P1).
            local p1 = register_as(dave, nil, "r8-sub-p1")
            local p2 = register_as(carol, nil, "r8-sub-p2")
            test.is_true(open_service(dave):grant_subtree({
                root_component_id = p1,
                subject = { subject_id = carol, subject_type = "user" },
                access_mask = ACCESS.READ_WRITE,
            }).success)

            -- Folder F under P1 owned by Carol (Carol has ADMIN on F; Dave inherits ADMIN from P1).
            local folder_f = register_as(carol, p1, "r8-sub-f")
            -- Descendant D under F: remove direct owner/grants on D and put direct deny_mask = ADMIN on Carol!
            -- So D's ONLY active admin is Dave (inherited from P1).
            local desc_d = register_as(dave, folder_f, "r8-sub-d")
            local db = assert(sql.get("app:db"))
            local _, err1 = db:execute("DELETE FROM kickside_component_access WHERE component_id = $1", { desc_d })
            local _, err2 = db:execute("DELETE FROM kickside_component_meta WHERE component_id = $1 AND key = 'owner'", { desc_d })
            db:release()
            test.is_nil(err1)
            test.is_nil(err2)

            test.is_true(open_service(dave):grant_subtree({
                root_component_id = desc_d,
                subject = { subject_id = carol, subject_type = "user" },
                deny_mask = ACCESS.ADMIN,
            }).success)

            -- Moving F to root (parent_id = false): F keeps Carol (1 admin), but descendant D loses Dave and denies Carol (0 admins) -> INVALID!
            local to_root = open_service(carol):set_placement({ component_id = folder_f, parent_id = false })
            test.is_false(to_root.success == true)
            test.eq(to_root.kind, errors.INVALID)
            test.contains(tostring(to_root.error or ""), "admin")

            -- Moving F to P2 (Carol is admin on P2, Dave is not): D still drops to 0 effective admins -> INVALID!
            local to_p2 = open_service(carol):set_placement({ component_id = folder_f, parent_id = p2 })
            test.is_false(to_p2.success == true)
            test.eq(to_p2.kind, errors.INVALID)
            test.contains(tostring(to_p2.error or ""), "admin")
        end)

        test.it("group-granted sole admin cannot be locked out by overlapping group or self ADMIN denies", function()
            local setup = "r8-grp-setup-" .. suffix
            local member_a = "r8-grp-a-" .. suffix
            local g_admins = "r8-g-admins-" .. suffix
            local g_all = "r8-g-all-" .. suffix

            local cid = register_as(setup, nil, "r8-grp-sole")
            test.is_true(open_service(setup):grant_subtree({
                root_component_id = cid,
                subject = { subject_id = g_admins, subject_type = "group" },
                access_mask = ACCESS.FULL,
            }).success)
            -- Remove setup's direct row and owner so (group, g_admins) is the ONLY admin on cid.
            local db = assert(sql.get("app:db"))
            local _, e1 = db:execute("DELETE FROM kickside_component_access WHERE component_id = $1 AND subject_type = 'user'", { cid })
            local _, e2 = db:execute("DELETE FROM kickside_component_meta WHERE component_id = $1 AND key = 'owner'", { cid })
            db:release()
            test.is_nil(e1)
            test.is_nil(e2)

            local member_svc = open_service(member_a, { g_admins, g_all })

            -- (a) Denying ADMIN to overlapping group g_all must NOT count (group, g_admins) as a surviving admin -> INVALID!
            local overlap_deny = member_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = g_all, subject_type = "group" },
                deny_mask = ACCESS.ADMIN,
            })
            test.is_false(overlap_deny.success == true)
            test.eq(overlap_deny.kind, errors.INVALID)
            test.contains(tostring(overlap_deny.error or ""), "admin")

            -- (b) Group-only admin A placing a direct ADMIN deny on themselves must NOT count (group, g_admins) -> INVALID!
            local self_deny = member_svc:grant_subtree({
                root_component_id = cid,
                subject = { subject_id = member_a, subject_type = "user" },
                deny_mask = ACCESS.ADMIN,
            })
            test.is_false(self_deny.success == true)
            test.eq(self_deny.kind, errors.INVALID)
            test.contains(tostring(self_deny.error or ""), "admin")

            -- (c) Moving cid under a folder carrying (group, g_all) ADMIN deny (and no un-denied direct user admin) -> INVALID!
            local holder = "r8-grp-holder-" .. suffix
            local target_folder = register_as(holder, nil, "r8-grp-deny-folder")
            test.is_true(open_service(holder):grant_subtree({
                root_component_id = target_folder,
                subject = { subject_id = member_a, subject_type = "user" },
                access_mask = ACCESS.READ_WRITE,
            }).success)
            test.is_true(open_service(holder):grant_subtree({
                root_component_id = target_folder,
                subject = { subject_id = g_all, subject_type = "group" },
                deny_mask = ACCESS.ADMIN,
            }).success)
            local sa_svc = open_service("r8-grp-sa-" .. suffix, {}, site_admin_scope())
            test.is_true(sa_svc:grant_subtree({
                root_component_id = target_folder,
                subject = { subject_id = holder, subject_type = "user" },
                deny_mask = ACCESS.ADMIN,
            }).success)

            local move_into_overlap = member_svc:set_placement({
                component_id = cid,
                parent_id = target_folder,
            })
            test.is_false(move_into_overlap.success == true)
            test.eq(move_into_overlap.kind, errors.INVALID)
            test.contains(tostring(move_into_overlap.error or ""), "admin")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

return { run = function(options) return run_cases(options) end }
