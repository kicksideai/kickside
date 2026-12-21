-- DELETE /security/scopes?slug=<slug> — remove a DB-backed custom scope, then
-- remove its assignments. Admin-only via firewall and an explicit endpoint
-- access check.

local http = require("http")
local api_errors = require("api_errors")
local security = require("security")
local store = require("scope_store")
local funcs = require("funcs")
local trigger_reconcile = require("trigger_reconcile")

local GATE = "kickside.security.api:delete_scope.endpoint"

local function handler()
    local res, req, context_err = api_errors.context()
    if context_err then return nil, context_err end
    local header_err = api_errors.prepare(res)
    if header_err then return nil, header_err end

    if not security.actor() or not security.can("access", GATE) then
        return api_errors.write(res, http.STATUS.FORBIDDEN, api_errors.denied())
    end

    local slug = req:query("slug")
    if not slug or slug == "" then
        return api_errors.write(res, http.STATUS.BAD_REQUEST, api_errors.invalid("slug is required", "slug"))
    end

    local _, err = store.delete(slug)
    if err then
        return api_errors.write(res, http.STATUS.BAD_REQUEST, err)
    end

    local _, clear_err = funcs.call("kickside.security.service:clear_deleted_scope", slug)
    if clear_err then
        return api_errors.write(res, http.STATUS.INTERNAL_ERROR,
            (errors.wrap(clear_err, "scope deleted but its assignments remain") :: error), {slug = slug}, true)
    end

    local _, entries_err = trigger_reconcile.trigger()
    if entries_err then
        return api_errors.write(res, http.STATUS.INTERNAL_ERROR,
            (errors.wrap(entries_err, "role deleted, but modules that read its registry entries do not see the change yet") :: error),
            {slug = slug}, true)
    end

    return api_errors.respond(res, http.STATUS.OK, { success = true, slug = slug }, true)
end

return { handler = handler }
