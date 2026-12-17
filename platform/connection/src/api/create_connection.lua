local base64 = require("base64")
local redaction = require("credential_redaction")
local http = require("http")
local json = require("json")
local registry = require("registry")
local component = require("component")
local envelope = require("envelope")
local conn_types = require("conn_types")
local create_policy = require("create_policy")

local function failure_redactor(failure: any, secrets: {string}): any
    local diagnostic = tostring(failure)
    if type(failure) == "userdata" then
        diagnostic = errors.wrap(failure, ""):message() .. " " .. (json.encode(failure:details()) or "")
    elseif type(failure) == "table" then
        diagnostic = json.encode(failure) or diagnostic
    end
    local values = {table.unpack(secrets)}
    -- A response can echo a credential inside a larger encoded value.
    for token in diagnostic:gmatch("[%w+/]+=?=?") do
        if #token >= 4 and #token % 4 == 0 then
            local decoded = base64.decode(token)
            if decoded then
                for _, secret in ipairs(secrets) do
                    if secret ~= "" and decoded:find(secret, 1, true) then
                        values[#values + 1] = token
                        break
                    end
                end
            end
        end
    end
    return redaction.new(table.unpack(values))
end

-- The failed connection is removed through the component deletion lifecycle; a
-- refused removal leaves it stored and is reported to the caller.
local function discard(service: any, component_id: string, redact: any): string?
    local result, delete_err = service:delete({ component_id = component_id })
    local failure = delete_err or envelope.error_of(result, "delete_component")
    if not failure then return nil end
    return "; the unchecked connection could not be removed: " .. redact.text(failure)
end

local function refuse(res: any, http: any, message: string, cleanup: string?)
    if cleanup then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write_json({ success = false, error = message .. cleanup, stage = "cleanup" })
        return
    end
    res:set_status(http.STATUS.BAD_REQUEST)
    res:write_json({ success = false, error = message })
end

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
        res:write_json({ success = false, error = "component service unavailable: " .. tostring(svc_err) })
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
    local secrets, secret_err = create_policy.credential_values(binding_entry, private_context)
    if secret_err then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write_json({ success = false, error = tostring(secret_err) })
        return
    end
    local credentials = secrets :: {string}

    local result, err = service:register({
        impl_id = impl_id,
        private_context = private_context,
        meta = meta,
    })

    if not result or not result.success then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        local failure = err or (result and result.error) or "creation failed"
        local redact = failure_redactor(failure, credentials)
        res:write_json({ success = false, error = type(failure) == "userdata" and redact.failure(failure) or redact.value(failure) })
        return
    end

    local component_id = result.component_id :: string

    if fields.validate then
        local instance, open_err = component.open(component_id, component.ACCESS.WRITE, conn_types.CONNECTION_CONTRACT)
        if open_err or not instance then
            local redact = failure_redactor(open_err, credentials)
            refuse(res, http, "created connection could not be opened: " .. redact.text(open_err),
                discard(service, component_id, redact))
            return
        end

        local test_result, test_err = instance:test_connection({})
        local failed = test_err ~= nil or (type(test_result) == "table" and test_result.success == false)
        if failed then
            local failure = test_err or (test_result and test_result.error) or "unknown"
            local redact = failure_redactor(failure, credentials)
            refuse(res, http, "connection test failed: " .. redact.text(failure), discard(service, component_id, redact))
            return
        end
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
