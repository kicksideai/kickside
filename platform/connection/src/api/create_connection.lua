local http = require("http")
local json = require("json")
local registry = require("registry")
local component = require("component")
local conn_types = require("conn_types")
local create_policy = require("create_policy")
local connection_check = require("connection_check")
local http_errors = require("http_errors")

-- Authn + endpoint authz are enforced by the router firewall; the new component
-- is owned by the request's actor via the component service.
local function handle(http: any, registry: any, component: any)
    local res = http.response()
    local req = http.request()
    if not res or not req then
        return nil, "failed to get http context"
    end

    res:set_content_type(http.CONTENT.JSON)

    local raw, raw_err = req:body()
    if raw_err or type(raw) ~= "string" then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = "invalid request body" })
        return
    end
    local body, body_err = json.decode(raw)
    if body_err then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = "invalid json" })
        return
    end

    local fields, fields_err = create_policy.fields(body)
    if fields_err then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = fields_err })
        return
    end

    local service, svc_err = component.get_service()
    if svc_err or not service then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write_json(http_errors.response(svc_err or "component service unavailable", { message = "component service unavailable" }))
        return
    end

    local impl_id = fields.impl_id :: string
    local meta = {
        title = fields.name :: string,
        comment = fields.description :: string,
        class = conn_types.CONNECTION_CLASS,
    }

    local binding_entry, binding_err = registry.get(impl_id)
    if binding_err or not create_policy.is_connection_binding(binding_entry, conn_types.CONNECTION_CONTRACT) then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = "impl_id must reference a connection binding" })
        return
    end
    if binding_entry.meta and binding_entry.meta.provider then
        meta.provider = binding_entry.meta.provider
    end

    local schema_err = create_policy.validate_private_context(binding_entry, fields.private_context)
    if schema_err then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = schema_err })
        return
    end

    local private_context = fields.private_context :: { [string]: any }
    local secrets, secret_err = connection_check.credentials(binding_entry, private_context)
    if secret_err then
        local status = secret_err:kind() == errors.INVALID and http.STATUS.BAD_REQUEST or http.STATUS.INTERNAL_ERROR
        res:set_status(status)
        if status >= 500 then
            res:write_json(http_errors.response(secret_err, { message = "failed to prepare credentials" }))
        else
            res:write_json({ success = false, error = secret_err:message() })
        end
        return
    end

    local component_id, register_err = connection_check.register(component, service, {
        impl_id = impl_id,
        private_context = private_context,
        meta = meta,
        secrets = secrets :: { string },
        validate = fields.validate,
    })
    if register_err then
        local details = register_err:details()
        local status = http.STATUS.INTERNAL_ERROR
        if details.stage == connection_check.STAGE_OPEN or details.stage == connection_check.STAGE_CHECK then
            status = http_errors.classify(register_err)
        end
        res:set_status(status)
        local payload: { [string]: any }
        if status >= 500 and details.stage ~= connection_check.STAGE_CLEANUP then
            payload = {
                success = false,
                error = http_errors.response(register_err, { message = "failed to create connection" }).error,
            }
        else
            payload = { success = false, error = register_err:message() }
        end
        payload.stage = details.stage == connection_check.STAGE_CLEANUP and details.stage or nil
        res:write_json(payload)
        return
    end

    res:set_status(http.STATUS.OK)
    res:write_json({
        success = true,
        component_id = component_id,
    })
end

local function new(dependencies: any?): any
    local deps = dependencies or {}
    return {handler = function()
        return handle(deps.http or http, deps.registry or registry, deps.component or component)
    end}
end

local default = new()
default.new = new
return default
