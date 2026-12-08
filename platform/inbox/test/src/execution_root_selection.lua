-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local security = require("security")
local time = require("time")
local provision = require("provision")
return {run = function(args: any): (any?, error?)
    if args.operation == "identity" then
        local inherited = security.actor():meta().execution_identity
        return {component_id = inherited.component_id, authorized_by = inherited.authorized_by,
            credential_id = inherited.credential_id, link_id = inherited.link_id,
            can_create_actor = security.can("security.actor.create", security.actor():id())}, nil
    end
    if args.operation == "provision" then
        return provision.ensure_user(security.actor(), security.scope(), security.actor():id())
    end
    if args.operation == "catchup" then
        local threads = assert(assert(contract.get("kickside.core:threads"))
            :with_actor(security.actor()):with_scope(security.scope()):open())
        local address = {thread_id = args.component_id, kind = "kickside.inbox:items"}
        local observation, observe_err = threads:observe_projection({
            thread_id = address.thread_id, kind = address.kind, through = "head",
        })
        if observe_err then return nil, observe_err end
        local deadline = args.deadline_ms and time.now():add(args.deadline_ms * time.MILLISECOND):utc():format("2006-01-02T15:04:05.999999999Z07:00")
        local result, wait_err = threads:await_projection({
            thread_id = address.thread_id, token = observation.token, deadline = deadline,
        })
        if wait_err or not result.covered then return result, wait_err end
        local cursor, cursor_err = threads:get_projection_cursor(address)
        if cursor_err then return nil, cursor_err end
        return {covered = true, cursor_id = cursor.cursor.id, last_seq = cursor.cursor.last_seq}, nil
    end
end}
