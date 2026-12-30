-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")
local security = require("security")
local store = require("store")
local time = require("time")
local uuid = require("uuid")
local inbox_types = require("inbox_types")
local identity = require("test_identity")

local CALLBACK_STORE_ID = "app:resolution_callback_counts"
local PAUSED_RESOLUTION_BOUND_MS = 3500

local function frame(id: string): any
    identity.ensure_user(id)
    local policy, err = security.policy("app:user")
    test.is_nil(err)
    local actor = security.new_actor(id, { security_groups = { "app:user" } })
    local scope = security.new_scope({ policy })
    return funcs.new():with_actor(actor):with_scope(scope)
end

local function create_pending(caller: any, item_type: string, title: string, content: string): string
    local created, err = caller:call("app:inbox_delivery_probe", {
        operation = "create",
        item_type = item_type,
        title = title,
        content = content,
    })
    test.is_nil(err, tostring(err))
    test.not_nil(created)
    return created.id
end

local function callback_count(item_id: string): number
    local s, err = store.get(CALLBACK_STORE_ID)
    test.is_nil(err, tostring(err))
    test.not_nil(s)
    local raw, get_err = (s :: any):get(item_id)
    ;(s :: any):release()
    if get_err and not errors.is(get_err, errors.NOT_FOUND) then
        test.is_nil(get_err, tostring(get_err))
    end
    return tonumber(raw) or 0
end

return { run = test.run_cases(function()
    test.describe("Inbox resolution visibility", function()
        test.it("removes dismissed notice and system items from pending before resolution returns", function()
            local caller = frame("inbox-dismiss-visible-" .. uuid.v4())
            local notice_id = create_pending(caller, "notice", "Shipment notice", "Discount update")
            local system_id = create_pending(caller, "system", "Stock reconciliation", "47 products")
            local _, catchup_err = caller:call("app:inbox_catchup_probe", {})
            test.is_nil(catchup_err, tostring(catchup_err))

            for _, id in ipairs({ notice_id, system_id }) do
                local dismissed, dismiss_err = caller:call("app:inbox_delivery_probe", {
                    operation = "resolve", id = id, action = "dismiss",
                })
                test.is_nil(dismiss_err, tostring(dismiss_err))
                test.eq(dismissed.status, "dismissed")
            end

            local pending, list_err = caller:call("app:inbox_read_probe", { list = true, status = "pending" })
            test.is_nil(list_err, tostring(list_err))
            test.eq(#pending.items, 0)
            test.eq(pending.counts.pending_count, 0)
            test.eq(pending.counts.resolved_count, 2)

            local notice, read_err = caller:call("app:inbox_read_probe", { id = notice_id })
            test.is_nil(read_err, tostring(read_err))
            test.eq(notice.status, "dismissed")
            test.eq(notice.action, "dismiss")
        end)

        test.it("removes a deleted item from the list before the deletion returns", function()
            local caller = frame("inbox-delete-visible-" .. uuid.v4())
            local ids = {}
            for index = 1, 5 do
                ids[index] = create_pending(caller, "notice", "Notice " .. index, "Delete me")
            end
            local _, catchup_err = caller:call("app:inbox_catchup_probe", {})
            test.is_nil(catchup_err, tostring(catchup_err))

            for index, id in ipairs(ids) do
                local deleted, delete_err = caller:call("app:inbox_delivery_probe", { operation = "delete", id = id })
                test.is_nil(delete_err, tostring(delete_err))
                test.is_true(deleted)
                local all, list_err = caller:call("app:inbox_read_probe", { list = true, status = "all" })
                test.is_nil(list_err, tostring(list_err))
                test.eq(#all.items, #ids - index)
                test.eq(all.counts.pending_count, #ids - index)
            end
        end)

        test.it("commits dismissal while the projection is paused, rejects retries as conflict, and hides it after resume", function()
            local caller = frame("inbox-dismiss-paused-" .. uuid.v4())
            local notice_id = create_pending(caller, "notice", "Paused projection notice", "Wait for fold")
            local _, catchup_err = caller:call("app:inbox_catchup_probe", {})
            test.is_nil(catchup_err, tostring(catchup_err))

            local paused, pause_err = caller:call("app:inbox_projection_control_probe", { op = "pause" })
            test.is_nil(pause_err, tostring(pause_err))
            test.eq(paused.status, "paused")

            local started = time.now()
            local dismissed, dismiss_err = caller:call("app:inbox_delivery_probe", {
                operation = "resolve", id = notice_id, action = "dismiss",
            })
            local elapsed_ms = time.now():sub(started):milliseconds()
            test.is_nil(dismiss_err, tostring(dismiss_err))
            test.not_nil(dismissed)
            test.eq(dismissed.status, "dismissed")
            test.eq(dismissed.action, "dismiss")
            test.is_true(elapsed_ms <= PAUSED_RESOLUTION_BOUND_MS, "elapsed_ms=" .. tostring(elapsed_ms))

            local second, second_err = caller:call("app:inbox_delivery_probe", {
                operation = "resolve", id = notice_id, action = "dismiss",
            })
            test.is_nil(second)
            test.not_nil(second_err)
            test.is_true(errors.is(second_err, errors.CONFLICT), tostring(second_err))
            test.contains(tostring(second_err), inbox_types.ERROR.ALREADY_RESOLVED)

            local resumed, resume_err = caller:call("app:inbox_projection_control_probe", { op = "resume" })
            test.is_nil(resume_err, tostring(resume_err))
            test.eq(resumed.status, "active")

            local _, after_err = caller:call("app:inbox_catchup_probe", {})
            test.is_nil(after_err, tostring(after_err))
            local pending, list_err = caller:call("app:inbox_read_probe", { list = true, status = "pending" })
            test.is_nil(list_err, tostring(list_err))
            test.eq(#pending.items, 0)
            test.eq(pending.counts.pending_count, 0)
            test.eq(pending.counts.resolved_count, 1)
            local notice, read_err = caller:call("app:inbox_read_probe", { id = notice_id })
            test.is_nil(read_err, tostring(read_err))
            test.eq(notice.status, "dismissed")
            test.eq(notice.action, "dismiss")
        end)

        test.it("runs on_resolve once and reports approval as made while the projection is paused", function()
            local caller = frame("inbox-approve-paused-" .. uuid.v4())
            local approval_id = create_pending(caller, "counted_approval", "Approve deployment", "Production release")
            local _, catchup_err = caller:call("app:inbox_catchup_probe", {})
            test.is_nil(catchup_err, tostring(catchup_err))

            local paused, pause_err = caller:call("app:inbox_projection_control_probe", { op = "pause" })
            test.is_nil(pause_err, tostring(pause_err))
            test.eq(paused.status, "paused")

            local approved, approve_err = caller:call("app:inbox_delivery_probe", {
                operation = "resolve", id = approval_id, action = "approve",
            })
            test.is_nil(approve_err, tostring(approve_err))
            test.not_nil(approved)
            test.eq(approved.status, "approved")
            test.eq(approved.action, "approve")
            test.eq(callback_count(approval_id), 1)

            local retry, retry_err = caller:call("app:inbox_delivery_probe", {
                operation = "resolve", id = approval_id, action = "approve",
            })
            test.is_nil(retry)
            test.not_nil(retry_err)
            test.is_true(errors.is(retry_err, errors.CONFLICT), tostring(retry_err))
            test.contains(tostring(retry_err), inbox_types.ERROR.ALREADY_RESOLVED)
            test.eq(callback_count(approval_id), 1)

            local resumed, resume_err = caller:call("app:inbox_projection_control_probe", { op = "resume" })
            test.is_nil(resume_err, tostring(resume_err))
            test.eq(resumed.status, "active")

            local _, after_err = caller:call("app:inbox_catchup_probe", {})
            test.is_nil(after_err, tostring(after_err))
            local pending, list_err = caller:call("app:inbox_read_probe", { list = true, status = "pending" })
            test.is_nil(list_err, tostring(list_err))
            test.eq(#pending.items, 0)
            local resolved, read_err = caller:call("app:inbox_read_probe", { id = approval_id })
            test.is_nil(read_err, tostring(read_err))
            test.eq(resolved.status, "approved")
            test.eq(resolved.action, "approve")
        end)
    end)
end) }
