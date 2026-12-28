-- GET /api/v1/transfer/exportable[?q=...]
--
-- The picker's data source. Lists the CURRENT actor's components on which the
-- caller holds ADMIN access (matching POST /api/v1/transfer/export), filtered to
-- those whose impl binding is exportable — i.e. it declares meta.portable_schema
-- (shell-exportable) OR implements kickside.contract:portable (data-bearing). This
-- is a capability check on the binding, not a tag. Default actor-scoped read.

local http = require("http")
local security = require("security")
local registry = require("registry")
local consts = require("consts")
local component = require("component")
local http_errors = require("http_errors")

local PORTABLE_CONTRACT = consts.PORTABLE_CONTRACT

local function meta_of(entry: any): any
    if type(entry) ~= "table" then return {} end
    return (entry :: any).meta or ((entry :: any).data and (entry :: any).data.meta) or {}
end

-- impl_ids whose binding is exportable. has_data = the binding also implements the
-- portable data contract (it owns backing tables, e.g. a KB), vs a shell-only impl.
local function exportable_impls(): { [string]: any }
    local out: { [string]: any } = {}
    local entries = registry.find({ [".kind"] = "contract.binding" })
    for _, e in ipairs((entries or {}) :: { any }) do
        local m = meta_of(e)
        local data: any = (e :: any).data or e
        local has_data = false
        if type(data.contracts) == "table" then
            for _, c in ipairs(data.contracts :: { any }) do
                if (c :: any).contract == PORTABLE_CONTRACT then
                    has_data = true
                    break
                end
            end
        end
        if type(m.portable_schema) == "table" or has_data then
            out[(e :: any).id] = { has_data = has_data }
        end
    end
    return out
end

local function handler()
    local res = http.response()
    local req = http.request()
    if not res or not req then return end
    res:set_content_type(http.CONTENT.JSON)

    local actor = security.actor()
    if not actor then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "authentication required" })
        return
    end

    local impls = exportable_impls()

    -- Export requires ADMIN on each component, so only list components the caller
    -- holds ADMIN access on.
    local rows, query_err = component.query({ access_mask = component.ACCESS.ADMIN })
    if query_err then
        res:set_status(http_errors.classify(query_err))
        res:write_json(http_errors.response(query_err, { message = "failed to list exportable components" }))
        return
    end

    local q = string.lower(tostring(req:query("q") or ""))

    local out: { any } = {}
    for _, comp in ipairs((rows or {}) :: { any }) do
        if (comp :: any).deleting_at == nil then
            local impl_id: any = (comp :: any).impl_id
            local exp: any = (type(impl_id) == "string") and impls[impl_id] or nil
            if exp then
                local m: any = (comp :: any).meta or {}
                local title: any = m.title or m.name or (comp :: any).component_id
                if q == "" or (type(title) == "string" and string.find(string.lower(title :: string), q, 1, true) ~= nil) then
                    out[#out + 1] = {
                        component_id = (comp :: any).component_id,
                        impl_id = impl_id,
                        title = title,
                        class = m.class,
                        icon = m.icon,
                        has_data = exp.has_data == true,
                    }
                end
            end
        end
    end

    res:set_status(http.STATUS.OK)
    res:write_json({ success = true, count = #out, components = out })
end

return { handler = handler }
