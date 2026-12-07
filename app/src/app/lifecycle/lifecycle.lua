-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Machine lifecycle API for Hub modules: the deploying platform installs and
-- removes the modules of the onboarding profiles with a bearer token. The
-- functions here take their Keeper and registry access as dependencies.
local crypto = require("crypto")
local json = require("json")

local M = {}

M.MAX_PARAMETERS = 24
M.STATUS = { OK = 200, UNAUTHORIZED = 401, NOT_FOUND = 404, CONFLICT = 409, UNPROCESSABLE = 422 }

local SETUP_PREFIX = "registry:v1:"
local TOKEN_DIGEST_KEY = "kickside.lifecycle.token"

local function fail(status: integer, code: string, message: string?): (integer, any)
    return status, { success = false, code = code, error = message }
end

local function valid_segment(value: string): boolean
    return #value >= 1 and #value <= 63 and value:match("^[a-z0-9][a-z0-9%-]*$") ~= nil
end

-- Returns nil when the request may go on, else the status and the body.
function M.authorize(configured: any, header: any): (integer?, any?)
    if type(configured) ~= "string" or configured == "" then
        return fail(M.STATUS.NOT_FOUND, "NOT_FOUND")
    end
    local presented = type(header) == "string" and header:match("^[Bb]earer%s+(%S+)%s*$") or nil
    if not presented then return M.STATUS.UNAUTHORIZED, { success = false, code = "UNAUTHORIZED" } end
    local expected = crypto.hmac.sha256(TOKEN_DIGEST_KEY, configured)
    local actual = crypto.hmac.sha256(TOKEN_DIGEST_KEY, presented)
    if not expected or not actual or not crypto.constant_time_compare(actual, expected) then
        return M.STATUS.UNAUTHORIZED, { success = false, code = "UNAUTHORIZED" }
    end
    return nil, nil
end

-- Keeper returns error objects in process and plain tables across a process.
-- Returns the code, the message, and the details.
function M.error_of(e: any): (string, string, any)
    local code, message, details = nil, nil, nil
    if type(e) == "table" then
        if type(e.code) == "string" then code = e.code end
        if type(e.error) == "string" then message = e.error end
        if type(e.details) == "table" then details = e.details end
    end
    if e ~= nil and type(e) ~= "string" then
        local ok, value = pcall(function() return e:details() end)
        if ok and type(value) == "table" then details = value end
        local message_ok, text = pcall(function() return e:message() end)
        if message_ok and type(text) == "string" then message = message or text end
    end
    if type(details) == "table" and type(details.code) == "string" then code = code or details.code end
    return tostring(code or "INTERNAL"), tostring(message or e or "failed"), details
end

local function needs_setup(missing: {string}): (integer, any)
    table.sort(missing)
    return M.STATUS.OK, { success = true, status = "needs_setup", missing = missing }
end

-- Keeper reports its install lock as a CONFLICT with this message; any other CONFLICT is a plan conflict.
local INSTALL_LOCKED = "another Hub install is still running"

-- REQUIREMENTS_MISSING is a settings problem, not a failure: report it as needs_setup.
local function keeper_failure(e: any): (integer, any)
    local code, message, details = M.error_of(e)
    if code == "CONFLICT" and message == INSTALL_LOCKED then return fail(M.STATUS.CONFLICT, "BUSY") end
    if code == "REQUIREMENTS_MISSING" then
        local missing = {}
        for id in pairs(type(details) == "table" and details.missing_requirements_by_id or {}) do
            missing[#missing + 1] = tostring(id)
        end
        return needs_setup(missing)
    end
    return fail(M.STATUS.UNPROCESSABLE, code, message)
end

function M.decode(raw: any): (any?, string?)
    if type(raw) ~= "string" or raw == "" then return nil, "request body is required" end
    local body, err = json.decode(raw)
    if err or type(body) ~= "table" then return nil, "request body must be a JSON object" end
    return body, nil
end

function M.component(value: any): string?
    if type(value) ~= "string" then return nil end
    local component = value:lower()
    local org, name = component:match("^([^/]+)/([^/]+)$")
    if not org or not valid_segment(org) or not valid_segment(name) then return nil end
    return component
end

local function parameters(value: any): ({any}?, string?)
    if value == nil then return {}, nil end
    if type(value) ~= "table" or #value > M.MAX_PARAMETERS then return nil, "parameters must be a short list" end
    local out = {}
    for index, row in ipairs(value) do
        local kind = type(row) == "table" and type(row.value) or nil
        if type(row) ~= "table" or type(row.name) ~= "string" or row.name == ""
            or (kind ~= "string" and kind ~= "number" and kind ~= "boolean") then
            return nil, "parameters[" .. index .. "] needs a name and a plain value"
        end
        out[#out + 1] = { name = row.name, value = row.value }
    end
    return out, nil
end

-- Components the onboarding profiles install. A component of a required or
-- always included profile is never removed through this API.
function M.catalog(profiles: any): {[string]: any}
    local out = {}
    for _, entry in ipairs(profiles or {}) do
        local data = type(entry.data) == "table" and entry.data or entry
        local journey = type(data.journey) == "table" and data.journey or {}
        local kept = data.required == true or journey.included == true
        for _, package in ipairs(data.packages or {}) do
            local component = M.component(package.component)
            if component then
                local item = out[component] or { removable = true }
                if kept then item.removable = false end
                out[component] = item
            end
        end
    end
    return out
end

function M.installed_set(inventory: any): {[string]: boolean}
    local set = {}
    for _, dependency in ipairs(inventory and inventory.dependencies or {}) do
        if type(dependency.component) == "string" then set[dependency.component:lower()] = true end
    end
    for _, module in ipairs(inventory and inventory.modules or {}) do
        if type(module.name) == "string" then set[module.name:lower()] = true end
    end
    return set
end

local function blockers(plan: any): {string}
    local names, seen = {}, {}
    local function add(name: any)
        name = tostring(name or "unknown requirement")
        if not seen[name] then seen[name] = true; names[#names + 1] = name end
    end
    for _, id in ipairs(plan.missing_requirements or {}) do add(id) end
    for _, requirement in ipairs(plan.requirements or {}) do
        if requirement.missing or requirement.invalid then
            add(requirement.full_id or requirement.parameter_name or requirement.name)
        end
    end
    return names
end

local function setup_descriptors(plan: any): {string}
    local out = {}
    for _, requirement in ipairs(plan.requirements or {}) do
        if requirement.name == "required_setup" or requirement.short_name == "required_setup" then
            local value = tostring(requirement.value or "")
            if value == "" then value = tostring(requirement.default or "") end
            if value:sub(1, #SETUP_PREFIX) == SETUP_PREFIX then out[#out + 1] = value:sub(#SETUP_PREFIX + 1) end
        end
    end
    return out
end

local function ready(result: any): boolean
    return type(result) == "table" and result.success == true and result.ready == true and result.status == "ready"
end

local function finish_setup(deps: any, descriptors: {string}): string?
    for _, descriptor in ipairs(descriptors) do
        local status = deps.setup(descriptor, "status")
        if not ready(status) then
            local applied, apply_err = deps.setup(descriptor, "apply")
            if not ready(applied) then
                local _, message = M.error_of(apply_err or applied)
                return message
            end
        end
    end
    return nil
end

local function installed(deps: any): ({[string]: boolean}?, any?)
    local inventory, err = deps.inventory()
    if not inventory then return nil, err end
    return M.installed_set(inventory), nil
end

-- Returns the component, or nil and the code and message of the refusal.
local function request_component(deps: any, body: any): (string?, string, string)
    local component = M.component(body.component)
    if not component then return nil, "BAD_REQUEST", "component must be org/name" end
    if not deps.catalog()[component] then
        return nil, "NOT_ALLOWED", component .. " is not in an onboarding profile"
    end
    return component, "", ""
end

-- deps: inventory().
function M.dependencies(deps: any): (integer, any)
    local set, err = installed(deps)
    if not set then return keeper_failure(err) end
    local components = {}
    for component in pairs(set) do components[#components + 1] = component end
    table.sort(components)
    return M.STATUS.OK, { success = true, components = components }
end

-- deps: catalog(), inventory(), plan(args), install(args), setup(descriptor, action).
function M.install(deps: any, body: any): (integer, any)
    local component, code, message = request_component(deps, body)
    if not component then return fail(M.STATUS.UNPROCESSABLE, code, message) end
    local bound, parameters_err = parameters(body.parameters)
    if not bound then return fail(M.STATUS.UNPROCESSABLE, "BAD_REQUEST", parameters_err) end

    local set, inventory_err = installed(deps)
    if not set then return keeper_failure(inventory_err) end
    if set[component] then return M.STATUS.OK, { success = true, status = "installed" } end

    local plan, plan_err = deps.plan({ component = component, parameters = bound, run_migrations = true })
    if not plan then return keeper_failure(plan_err) end
    local missing = blockers(plan)
    if #missing > 0 then return needs_setup(missing) end

    local result, install_err = deps.install({ component = component, parameters = bound, migration_policy = "up" })
    if not result then return keeper_failure(install_err) end
    local setup_err = finish_setup(deps, setup_descriptors(plan))
    if setup_err then return fail(M.STATUS.UNPROCESSABLE, "SETUP_FAILED", setup_err) end
    return M.STATUS.OK, { success = true, status = "installed" }
end

-- deps: catalog(), inventory(), uninstall(args).
function M.uninstall(deps: any, body: any): (integer, any)
    local component, code, message = request_component(deps, body)
    if not component then return fail(M.STATUS.UNPROCESSABLE, code, message) end
    if not deps.catalog()[component].removable then
        return fail(M.STATUS.UNPROCESSABLE, "NOT_ALLOWED", component .. " is always included")
    end

    local result, err = deps.uninstall({ component = component, migration_policy = "leave" })
    if result then return M.STATUS.OK, { success = true, status = "removed" } end
    local code = M.error_of(err)
    if code == "DEPENDENCY_REQUIRED" then return M.STATUS.OK, { success = true, status = "kept" } end
    if code ~= "NOT_FOUND" then return keeper_failure(err) end
    -- NOT_FOUND means no install root names the component; it can still be
    -- present as a dependency of another root.
    local set, inventory_err = installed(deps)
    if not set then return keeper_failure(inventory_err) end
    return M.STATUS.OK, { success = true, status = set[component] and "kept" or "removed" }
end

return M
