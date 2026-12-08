-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local security = require("security")
local time = require("time")
local provision = require("provision")
local events = require("events")
return {run = function(args: any): (any?, error?)
    if args.operation == "emit" then
        return events.emit(security.actor():id(), events.TYPE.DELETED,
            {upload_id = args.upload_id}, args.upload_id)
    end
    if args.operation == "identity" then return security.actor():meta().execution_identity, nil end
    if args.operation == "provision" then
        return provision.ensure_user(security.actor(), security.scope(), security.actor():id())
    end
    if args.operation == "await_head" then
        local threads = assert(assert(contract.get("kickside.core:threads"))
            :with_actor(security.actor()):with_scope(security.scope()):open())
        local deadline = time.now():add(30 * time.SECOND):utc():format(time.RFC3339NANO)
        local observation, observe_err = threads:observe_projection({
            thread_id = args.component_id, kind = "kickside.uploads:summary", through = "head",
            projection_key = "default", cursor_key = "default",
        })
        if observe_err then return nil, observe_err end
        local result, wait_err = threads:await_projection({
            thread_id = args.component_id, token = observation.token, deadline = deadline,
        })
        if result and not result.covered then
            return nil, errors.new({kind = errors.INTERNAL, retryable = true,
                message = "projection cursor did not reach the thread head within the wait bound"})
        end
        return result, wait_err
    end
end}
