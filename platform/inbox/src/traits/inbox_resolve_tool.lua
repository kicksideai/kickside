-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- ResolveInboxItem tool: applies a declared resolution action (approve, reject,
-- dismiss, or item-type action) on one pending item owned by the caller.

local security = require("security")
local resolve = require("inbox_resolve")

local function non_empty_string(value: any): boolean
    return type(value) == "string" and value ~= ""
end

local function handle(args: any): (any?, any?)
    args = type(args) == "table" and args or {}

    local actor = security.actor()
    if not actor or not non_empty_string(actor:id()) then
        return nil, errors.new({ message = "authenticated actor is required", kind = errors.PERMISSION_DENIED })
    end

    if not non_empty_string(args.id) then
        return nil, errors.new({ message = "id is required", kind = errors.INVALID })
    end
    if not non_empty_string(args.action) then
        return nil, errors.new({ message = "action is required", kind = errors.INVALID })
    end
    if args.form ~= nil and type(args.form) ~= "table" then
        return nil, errors.new({ message = "form must be an object", kind = errors.INVALID })
    end

    local item, err = resolve.apply(args.id, args.action, args.form)
    if err then
        if type(err) == "table" and (err :: any).callback_refusal == true then
            return nil, errors.new({
                message = tostring((err :: any).message or "resolution refused"),
                kind = errors.INVALID,
            })
        end
        return nil, err
    end

    local out = item :: { [string]: any }
    return {
        success = true,
        id = out.id,
        status = out.status,
        action = out.action,
        resolved_at = out.resolved_at,
    }, nil
end

return { handle = handle }
