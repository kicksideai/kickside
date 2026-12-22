-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Words the refusal of a connection for the person who reads it: what the caller
-- lacks and who can give it. Every other error passes through unchanged.
local M = {}

type Refusal = {
    viewable: boolean, -- the caller holds "View this item"
    provider: string?, -- provider title, when no connection is named
    account: boolean?, -- the caller is the account an automation runs as
}

local function a(noun: string): string
    return (noun:match("^[AEIOUaeiou]") and "an " or "a ") .. noun
end

function M.message(refusal: Refusal): string
    if refusal.account then
        if refusal.viewable then
            return "The account this runs as can only view this connection. Ask the connection's owner to give it \"Edit this item\"."
        end
        return "The account this runs as has no access to this connection. Ask the connection's owner to share it with that account."
    end
    if refusal.viewable then
        return "You can only view this " .. (refusal.provider and refusal.provider .. " " or "")
            .. "connection. Ask its owner for \"Edit this item\"."
    end
    if refusal.provider then
        return "You don't have access to " .. a(refusal.provider) .. " connection. Ask an owner to share one with you."
    end
    return "You don't have access to this connection. Ask its owner to share it with you."
end

function M.new(refusal: Refusal, cause: any?): error
    local details: { [string]: any } = { error_kind = "access" }
    for key, value in pairs(cause and cause:details() or {}) do details[key] = value end
    return errors.new({ kind = errors.PERMISSION_DENIED, message = M.message(refusal), retryable = false, details = details })
end

-- A read that answers neither a value nor an error refuses the caller.
local function is_denied(err: any): boolean
    return err == nil or errors.is(err, errors.PERMISSION_DENIED)
end

-- selected words the refusal of a named connection. components is
-- kickside.component:component; it tells whether a refused writer may view.
function M.selected(components: any, err: any, component_id: string, write: boolean?): any
    if not is_denied(err) then return err end
    local viewable = false
    if write then
        local _, read_err = components.validate_access(component_id, components.ACCESS.READ)
        if read_err and not is_denied(read_err) then return read_err end
        viewable = read_err == nil
    end
    return M.new({ viewable = viewable }, err)
end

-- default words the refusal when no connection is named: the caller can use none
-- of the provider's connections, or several. selector is the meta filter of the
-- provider's connections.
function M.default(components: any, err: any, selector: any, provider: string, write: boolean?): any
    if err ~= nil and errors.is(err, errors.INVALID) then
        return errors.new({ kind = errors.INVALID, message = "no " .. provider
            .. " connection selected; configure the trait connection when there is no single default" })
    end
    if not is_denied(err) then return err end
    local viewable = false
    if write then
        local rows, read_err = components.query({ meta = selector, access_mask = components.ACCESS.READ, limit = 1 })
        if read_err then return read_err end
        viewable = #(rows or {}) > 0
    end
    return M.new({ viewable = viewable, provider = provider }, err)
end

return M
