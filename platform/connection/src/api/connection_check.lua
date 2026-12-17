-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Creates a connection component and, on request, has its provider verify the
-- stored credentials. Every connection creation path calls this library.

local base64 = require("base64")
local json = require("json")
local redaction = require("credential_redaction")
local envelope = require("envelope")
local conn_types = require("conn_types")
local create_policy = require("create_policy")

local M = {}

M.STAGE_REGISTER = "register"
M.STAGE_OPEN = "open"
M.STAGE_CHECK = "check"
M.STAGE_CLEANUP = "cleanup"

type Spec = {
    impl_id: string,
    private_context: { [string]: any },
    meta: { [string]: any },
    secrets: { string },
    validate: boolean?,
}

-- The redactor for a failure that can echo the credentials, also inside a
-- base64 encoded value.
function M.redactor(failure: any, secrets: { string }): any
    local diagnostic = tostring(failure)
    if type(failure) == "userdata" then
        diagnostic = errors.wrap(failure, ""):message() .. " " .. (json.encode(failure:details()) or "")
    elseif type(failure) == "table" then
        diagnostic = json.encode(failure) or diagnostic
    end
    local values = {table.unpack(secrets)}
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

-- credentials(binding, private_context) -> (secrets, nil) | (nil, error)
-- Validates the settings against the binding's credential schema and lists the
-- declared secret values to redact.
function M.credentials(binding: any, private_context: any): ({ string }?, error?)
    local schema_err = create_policy.validate_private_context(binding, private_context)
    if schema_err then return nil, errors.new({ kind = errors.INVALID, message = schema_err }) end
    local secrets, secret_err = create_policy.credential_values(binding, private_context)
    if secret_err then
        return nil, errors.new({ kind = errors.INTERNAL, message = tostring(secret_err) })
    end
    return secrets :: { string }, nil
end

local function stage_error(kind: string, stage: string, message: string, component_id: string?): error
    return errors.new({ kind = kind, message = message, details = { stage = stage, component_id = component_id } })
end

-- A refused removal leaves the unchecked connection stored and is reported with
-- the refusal that required the removal.
local function discard(service: any, component_id: string, refusal: error, redact: any): error
    local result, delete_err = service:delete({ component_id = component_id })
    local failure = delete_err or envelope.error_of(result, "delete_component")
    if not failure then return refusal end
    return stage_error(errors.INTERNAL, M.STAGE_CLEANUP,
        refusal:message() .. "; the unchecked connection could not be removed: " .. redact.text(failure), component_id)
end

-- A provider that cannot answer keeps its own kind; every other failure to
-- verify is a refusal of the settings.
local function check_kind(failure: any): string
    local kind = envelope.kind_of(failure)
    if kind == errors.UNAVAILABLE or kind == errors.TIMEOUT then return kind end
    return errors.INVALID
end

-- register(component, service, spec) -> (component_id, nil) | (nil, error)
-- Failures carry details.stage. A removal that failed after a refused check is
-- INTERNAL; a refused check is INVALID, or UNAVAILABLE/TIMEOUT when the provider
-- could not answer.
function M.register(component: any, service: any, spec: Spec): (string?, error?)
    local redact = M.redactor("", spec.secrets)
    local result, register_err = service:register({
        impl_id = spec.impl_id,
        private_context = spec.private_context,
        meta = spec.meta,
    })
    local registered = register_err or envelope.error_of(result, "register_component")
    if registered then
        redact = M.redactor(registered, spec.secrets)
        return nil, stage_error(envelope.kind_of(registered), M.STAGE_REGISTER, redact.text(registered))
    end
    local component_id: string = result.component_id
    if not spec.validate then return component_id, nil end

    local instance, open_err = component.open(component_id, component.ACCESS.WRITE, conn_types.CONNECTION_CONTRACT)
    if open_err or not instance then
        redact = M.redactor(open_err, spec.secrets)
        return nil, discard(service, component_id, stage_error(errors.INVALID, M.STAGE_OPEN,
            "created connection could not be opened: " .. redact.text(open_err), component_id), redact)
    end

    local verdict, check_err = instance:test_connection({})
    if check_err or type(verdict) ~= "table" or verdict.success ~= true then
        local failure = check_err or (type(verdict) == "table" and verdict.error) or "unknown"
        redact = M.redactor(failure, spec.secrets)
        return nil, discard(service, component_id, stage_error(check_err and check_kind(check_err) or errors.INVALID,
            M.STAGE_CHECK, "connection test failed: " .. redact.text(failure), component_id), redact)
    end
    return component_id, nil
end

return M
