-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local failure = require("failure")
local binding = require("binding")
local logger = require("logger")
local time = require("time")
local workspace_setup = require("workspace_setup")

local M = {}

M.MAX_MODULES = 20
M.DETAIL_LIMIT = 500
local SETUP_VISIBILITY_SECONDS = 30
local SETUP_BUILD_SECONDS = 600

local log = logger:named("kickside.hub.first_boot")

type Requirement = {
    name: string?,
    short_name: string?,
    full_id: string?,
    parameter_name: string?,
    value: unknown?,
    default: unknown?,
    missing: boolean?,
    invalid: boolean?,
}
type Plan = {
    requirements: { Requirement }?,
    missing_requirements: { string }?,
    applicable: boolean?,
    install_payload: table?,
}
type AppliedDependency = { component: string?, version: string? }
type InstallResult = {
    operation_id: string?,
    dependency: AppliedDependency?,
    plan: Plan?,
    success: boolean?,
    dry_run: boolean?,
}
type SetupResult = { success: boolean?, ready: boolean?, status: string? }
type Parameter = { name: string, value: unknown }
type Request = { version: string?, parameters: { Parameter }? }
type Item = {
    component: string,
    status: string,
    descriptors: { string }?,
    operation_id: string?,
    version: string?,
    setup_index: number?,
    setup_attempt: string?,
    visibility_until: number?,
    building_until: number?,
    code: string?,
    error_kind: string?,
    cause_code: string?,
    message: string?,
    attempts: number?,
    reinstall: boolean?,
    request: Request?,
    missing: { string }?,
    detail: string?,
}
type Seen = { status: string, code: string? }
type StatusItem = {
    component: string,
    status: string,
    code: string?,
    message: string?,
    descriptors: { string }?,
}
type Run = {
    id: string?,
    requested_by: string?,
    requested_at: string?,
    source: string?,
    status: string?,
    modules: { Item }?,
    retained: { Item }?,
    retryable: boolean?,
    message: string?,
    updated_at: string?,
}
type Dependencies = {
    env_modules: () -> (unknown, unknown?),
    read_state: () -> (table?, unknown?),
    write_state: (Run) -> (boolean, unknown?),
    installed: () -> ({ [string]: boolean }?, unknown?),
    plan: (table) -> (Plan?, unknown?),
    install: (table) -> (InstallResult?, unknown?),
    setup: (string, string) -> (SetupResult?, unknown?, unknown?),
    now: () -> number,
    stopping: (() -> boolean)?,
    requested: boolean?,
}

local function trim(value: unknown): string
    return tostring(value or ""):match("^%s*(.-)%s*$") or ""
end

local function valid_segment(value: string): boolean
    return #value >= 1 and #value <= 63 and value:match("^[a-z0-9][a-z0-9%-]*$") ~= nil
end

function M.parse(raw: unknown): ({ string }?, string?)
    if type(raw) ~= "string" then return {}, nil end
    local out: { string } = {}
    local seen: { [string]: boolean } = {}
    for item in raw:gmatch("[^,]+") do
        local component = trim(item)
        if component ~= "" then
            local org, name = component:match("^([^/]+)/([^/]+)$")
            if not org or not name or not valid_segment(org) or not valid_segment(name) then
                return nil, "invalid module id: " .. component
            end
            -- Workspace setup follows Users' claim, even if it was listed in the signup selection.
            if component ~= workspace_setup.COMPONENT and not seen[component] then
                seen[component] = true
                out[#out + 1] = component
            end
        end
    end
    if #out > M.MAX_MODULES then return nil, "too many modules" end
    return out, nil
end

local function plan_descriptors(plan: Plan?): ({ string }?, string?, string?, { string }?)
    if type(plan) ~= "table" or type(plan.requirements) ~= "table"
        or (plan.missing_requirements ~= nil and type(plan.missing_requirements) ~= "table") then
        return nil, "INSTALL_PLAN_INVALID"
    end
    local requirements = plan.requirements
    local count = 0
    local length = #requirements
    for index in pairs(requirements) do
        if type(index) ~= "number" or index < 1 or index > length or index % 1 ~= 0 then
            return nil, "INSTALL_PLAN_INVALID"
        end
        count = count + 1
    end
    if count ~= length then return nil, "INSTALL_PLAN_INVALID" end
    local blocked: { string } = {}
    local names: { [string]: boolean } = {}
    local has_blockers = false
    local function block(id: unknown)
        has_blockers = true
        if type(id) == "string" and #blocked < 10 and #id <= 128 and id:match("^[%w_%.:%-]+$") and not names[id] then
            names[id] = true
            blocked[#blocked + 1] = id
        end
    end
    for _, id in pairs(plan.missing_requirements or {}) do block(id) end
    local descriptors: { string } = {}
    local seen: { [string]: boolean } = {}
    for _, requirement in ipairs(requirements) do
        if type(requirement) ~= "table" then return nil, "INSTALL_PLAN_INVALID" end
        if requirement.missing or requirement.invalid then
            block(requirement.full_id or requirement.parameter_name or requirement.name)
        elseif requirement.name == binding.REQUIREMENT or requirement.short_name == binding.REQUIREMENT then
            local descriptor, invalid = binding.descriptor(requirement.value, requirement.default)
            if not descriptor then return nil, invalid end
            if not seen[descriptor] then
                descriptors[#descriptors + 1] = descriptor
                seen[descriptor] = true
            end
        end
    end
    if has_blockers then
        local message = "Missing or invalid package settings"
        if #blocked > 0 then message = message .. ": " .. table.concat(blocked, ", ") end
        return nil, "REQUIREMENTS_MISSING", message, blocked
    end
    return descriptors, nil
end

local function bounded(text: string?): string?
    if type(text) ~= "string" or text == "" then return nil end
    return text:sub(1, M.DETAIL_LIMIT)
end

local function problem(item: Item, status: string, code: string, message: string, err: failure.Failure?)
    item.status = status
    item.code = (err and err.code) or code
    item.error_kind = err and err.kind or nil
    item.message = message
    item.detail = bounded(err and err.message)
end

local seen: { [Item]: Seen } = setmetatable({}, { __mode = "k" })

local function remember(state: Run)
    for _, list in ipairs({ state.modules or {}, state.retained or {} }) do
        for _, item in ipairs(list) do seen[item] = { status = item.status, code = item.code } end
    end
end

local function log_transitions(state: Run)
    for _, list in ipairs({ state.modules or {}, state.retained or {} }) do
        for _, item in ipairs(list) do
            local before = seen[item]
            if not before or before.status ~= item.status or before.code ~= item.code then
                seen[item] = { status = item.status, code = item.code }
                local fields = {
                    component = item.component, version = item.version,
                    from = before and before.status or "new", from_code = before and before.code or nil,
                    to = item.status, code = item.code, cause_code = item.cause_code, error_kind = item.error_kind,
                    message = item.message, attempt = item.attempts,
                }
                if item.status == "failed" then
                    log:warn("first boot module changed status", fields)
                else
                    log:info("first boot module changed status", fields)
                end
            end
        end
    end
end

local function step_started(item: Item, name: string, descriptor: string?): number
    log:info("first boot module step started",
        { component = item.component, step = name, descriptor = descriptor, attempt = item.attempts })
    return time.now():unix_nano()
end

local function step_finished(item: Item, name: string, started: number, err: unknown?, descriptor: string?)
    local fields: { [string]: unknown } = {
        component = item.component, step = name, descriptor = descriptor, attempt = item.attempts,
        duration_ms = math.floor((time.now():unix_nano() - started) / 1000000),
    }
    if err then
        local cause = failure.inspect(err)
        fields.error_kind, fields.code = cause.kind, cause.code
        log:warn("first boot module step failed", fields)
    else
        log:info("first boot module step finished", fields)
    end
end

local function log_summary(state: Run)
    local counts: { [string]: number } = {}
    for _, item in ipairs(state.modules or {}) do
        counts[item.status] = (counts[item.status] or 0) + 1
        if item.status == "failed" then
            log:warn("first boot module failed", {
                component = item.component, code = item.code, cause_code = item.cause_code,
                error_kind = item.error_kind, message = item.message, attempt = item.attempts,
            })
        end
    end
    local fields = {
        status = state.status, retryable = state.retryable, retained = #(state.retained or {}),
        installed = counts.installed or 0, installing = counts.installing or 0,
        pending = counts.pending or 0, failed = counts.failed or 0,
    }
    if state.status == "failed" then
        log:warn("first boot module install summary", fields)
    else
        log:info("first boot module install summary", fields)
    end
end

-- A requested run stays running while any module is pending or installing.
local function aggregate_requested(state: Run)
    local failed, open = false, false
    for _, item in ipairs(state.modules or {}) do
        if item.status == "failed" then
            failed = true
        elseif item.status ~= "installed" then
            open = true
        end
    end
    state.status = open and "running" or (failed and "failed" or "completed")
end

local function aggregate(state: Run)
    local failed, pending = false, false
    for _, item in ipairs(state.modules or {}) do
        if item.status == "failed" then
            failed = true
        elseif item.status ~= "installed" then
            pending = true
        end
    end
    state.retryable = pending
    if failed then
        state.status = "failed"
        state.message = "One or more modules need administrator review."
    elseif pending then
        state.status = "running"
        state.message = nil
    else
        state.status = "completed"
        state.message = nil
    end
end

local function settle(deps: Dependencies, state: Run)
    if deps.requested then aggregate_requested(state) else aggregate(state) end
end

local function save(deps: Dependencies, state: Run): unknown?
    settle(deps, state)
    log_transitions(state)
    local ok, err = deps.write_state(state)
    if ok == true and not err then return nil end
    return err or errors.new({ kind = errors.INTERNAL, message = "first-boot state write returned no acknowledgement" })
end

local function cancelled(deps: Dependencies): error?
    if deps.stopping and deps.stopping() then
        return errors.new({ kind = errors.CANCELED, message = "first boot is stopping" })
    end
    return nil
end

local function installed(item: Item)
    item.status, item.message, item.code, item.error_kind, item.cause_code = "installed", nil, nil, nil, nil
    item.detail, item.missing = nil, nil
    item.descriptors, item.setup_attempt, item.setup_index = nil, nil, nil
    item.visibility_until, item.building_until = nil, nil
end

local function has_install_intent(item: Item): boolean
    return item.operation_id ~= nil or item.descriptors ~= nil or item.status == "installing"
        or item.code == "INSTALL_UNCERTAIN" or item.code == "INSTALL_INTERRUPTED"
end

-- Keeper applies an install atomically, so an install without an operation id is resolved from the inventory,
-- whichever release wrote it. Only a failed reinstall stops for administrator review.
local function interrupted(item: Item): boolean
    if item.operation_id or item.code == "REINSTALL_FAILED" then return false end
    return item.status == "installing" or (item.status == "failed"
        and (item.code == "INSTALL_INTERRUPTED" or item.code == "INSTALL_UNCERTAIN"
            or (not item.code and item.descriptors ~= nil)))
end

local function new_run(previous: Run, modules: { string }, source: string): (Run, boolean)
    local prior: { [string]: Item } = {}
    for _, item in ipairs(previous.retained or {}) do prior[item.component] = item end
    for _, item in ipairs(previous.modules or {}) do prior[item.component] = item end
    local items: { Item } = {}
    local normalized = false
    for _, component in ipairs(modules) do
        local item = prior[component] or { component = component, status = "pending" }
        prior[component] = nil
        if interrupted(item) then
            problem(item, "installing", "INSTALL_INTERRUPTED", "Checking Keeper for an interrupted install.")
            normalized = true
        elseif item.status == "failed" and not item.code then
            item.status, item.message = "pending", nil
            normalized = true
        elseif previous.source ~= source and item.status == "installed" then
            item.status = "pending"
        end
        items[#items + 1] = item
    end
    local retained: { Item } = {}
    for _, item in pairs(prior) do
        if item.status ~= "installed" and has_install_intent(item) then retained[#retained + 1] = item end
    end
    table.sort(retained, function(a, b) return a.component < b.component end)
    return { source = source, modules = items, retained = #retained > 0 and retained or nil }, normalized
end

local function setup_attempt_status(state: Run, descriptor: string): string?
    local active = false
    for _, item in ipairs(state.modules or {}) do
        if item.setup_attempt == descriptor then
            if item.status ~= "installing" then return "failed" end
            active = true
        end
    end
    for _, item in ipairs(state.retained or {}) do
        if item.setup_attempt == descriptor then return "failed" end
    end
    return active and "installing" or nil
end

local function reconcile_shared_setup(peers: { Item }?, item: Item, descriptor: string)
    for _, peer in ipairs(peers or {}) do
        if peer ~= item then
            local attempted = peer.setup_attempt == descriptor
            if attempted then peer.setup_attempt = nil end
            local descriptors = peer.descriptors
            local index = peer.setup_index or 1
            if peer.operation_id and not peer.setup_attempt and descriptors and descriptors[index] == descriptor
                and (attempted or peer.status == "installing" or peer.code == "SETUP_APPLY_UNCERTAIN") then
                if index == #descriptors then
                    installed(peer)
                else
                    peer.setup_index, peer.building_until = index + 1, nil
                    peer.status, peer.code, peer.message, peer.error_kind, peer.cause_code = "installing", nil, nil, nil, nil
                end
            end
        end
    end
end

local function setup_error(item: Item, err: unknown, cause: unknown, now: number)
    local response = failure.inspect(err)
    local native = failure.inspect(cause)
    local absent = response.code == "SETUP_DESCRIPTOR_NOT_FOUND"
        and (cause == nil or native.kind == errors.NOT_FOUND)
    if (absent and now < (item.visibility_until or 0)) or failure.temporary(native)
        or (not absent and failure.temporary(response)) then
        problem(item, "installing", "SETUP_STATUS_UNAVAILABLE", "Waiting to verify required setup.", response)
    else
        problem(item, "failed", "SETUP_STATUS_FAILED", "Check the module's required setup.", response)
    end
    item.error_kind = native.kind or response.kind
    item.cause_code = native.code
end

local function valid_status(status: SetupResult?): boolean
    return type(status) == "table" and status.success == true and type(status.status) == "string"
        and status.status ~= "" and status.ready == (status.status == "ready")
end

local function setup_verified(state: Run, item: Item, descriptor: string, index: number)
    item.setup_index, item.setup_attempt, item.building_until = index + 1, nil, nil
    reconcile_shared_setup(state.modules, item, descriptor)
    reconcile_shared_setup(state.retained, item, descriptor)
end

local function setup_building(deps: Dependencies, item: Item, descriptor: string)
    local now = deps.now()
    item.setup_attempt = descriptor
    item.building_until = item.building_until or now + SETUP_BUILD_SECONDS
    if now >= item.building_until then
        problem(item, "failed", "SETUP_BUILD_STALLED", "Required setup is still building after ten minutes. Check its status.")
    else
        problem(item, "installing", "SETUP_BUILDING", "Required setup is still building.")
    end
end

-- A stored receipt identifies the applied plan. A fresh status can confirm
-- setup completed independently of first boot, without dispatching apply again.
local function observe_setup(deps: Dependencies, state: Run, item: Item): boolean
    local descriptors = item.descriptors
    local index = item.setup_index or 1
    local descriptor = descriptors and descriptors[index]
    if not item.operation_id or not descriptors or type(descriptor) ~= "string"
        or not binding.valid(descriptor) then return false end
    local started = step_started(item, "setup_status", descriptor)
    local status, err = deps.setup(descriptor, "status")
    step_finished(item, "setup_status", started, err, descriptor)
    if err or not status or not valid_status(status) or not status.ready then return false end
    setup_verified(state, item, descriptor, index)
    if index == #descriptors then
        installed(item)
    else
        problem(item, "installing", "SETUP_PENDING", "Verifying the remaining required setup.")
    end
    return true
end

local function can_observe_setup(item: Item): boolean
    local descriptor = item.descriptors and item.descriptors[item.setup_index or 1]
    return item.operation_id ~= nil and type(descriptor) == "string" and binding.valid(descriptor)
end

function M.needs_review(state: Run): boolean
    for _, item in ipairs(state.modules or {}) do
        if item.status == "failed" and (not has_install_intent(item) or can_observe_setup(item)) then return true end
    end
    for _, item in ipairs(state.retained or {}) do
        if can_observe_setup(item) then return true end
    end
    return false
end

local function finish_setup(deps: Dependencies, state: Run, item: Item): unknown?
    local descriptors = item.descriptors
    if type(descriptors) ~= "table" then
        problem(item, "failed", "INVALID_APPLIED_PLAN", "Keeper installed the module, but its required setup plan is unavailable.")
        return nil
    end
    local index = item.setup_index or 1
    while index <= #descriptors do
        local stop_err = cancelled(deps)
        if stop_err then return stop_err end
        local descriptor = descriptors[index]
        if type(descriptor) ~= "string" or not binding.valid(descriptor) then
            problem(item, "failed", "INVALID_SETUP_DESCRIPTOR", "Check the applied required setup descriptor.")
            return nil
        end
        local status_started = step_started(item, "setup_status", descriptor)
        local status, status_err, status_cause = deps.setup(descriptor, "status")
        step_finished(item, "setup_status", status_started, status_err, descriptor)
        if status_err or not status then
            setup_error(item, status_err, status_cause, deps.now())
            return nil
        elseif not valid_status(status) then
            problem(item, "failed", "SETUP_STATUS_INVALID", "Check the module's required setup result.")
            return nil
        elseif status.ready then
            setup_verified(state, item, descriptor, index)
            index = index + 1
            local progress_err = save(deps, state)
            if progress_err then return progress_err end
        elseif status.status == "building" then
            setup_building(deps, item, descriptor)
            return nil
        elseif item.setup_attempt then
            problem(item, "failed", "SETUP_APPLY_UNCERTAIN", "Check the previous required setup attempt before applying again.")
            return nil
        else
            local shared_attempt = setup_attempt_status(state, descriptor)
            if shared_attempt == "installing" then
                problem(item, "installing", "SETUP_WAITING", "Waiting to verify another module's required setup attempt.")
                return nil
            elseif shared_attempt then
                problem(item, "failed", "SETUP_APPLY_UNCERTAIN", "Check another module's required setup attempt before applying again.")
                return nil
            end
            item.setup_attempt = descriptor
            local checkpoint_err = save(deps, state)
            if checkpoint_err then return checkpoint_err end
            stop_err = cancelled(deps)
            if stop_err then
                item.setup_attempt = nil
                return save(deps, state) or stop_err
            end
            local apply_started = step_started(item, "setup_apply", descriptor)
            local applied, apply_err, apply_cause = deps.setup(descriptor, "apply")
            step_finished(item, "setup_apply", apply_started, apply_err, descriptor)
            if not apply_err and type(applied) == "table" and applied.success == true
                and applied.ready == false and applied.status == "building" then
                setup_building(deps, item, descriptor)
                return nil
            end
            local response = failure.inspect(apply_err)
            local native = failure.inspect(apply_cause)
            if response.code == "SETUP_CONTRACT_MISMATCH" or response.code == "INVALID_SETUP_DESCRIPTOR"
                or response.code == "INVALID_SETUP_ACTION" or native.kind == errors.PERMISSION_DENIED
                or native.kind == errors.INVALID then
                problem(item, "failed", "SETUP_APPLY_FAILED", "Check the required setup action.", response)
                item.error_kind = native.kind or response.kind
                item.cause_code = native.code
                return nil
            end
            -- Observe the authoritative postcondition before considering further action.
        end
    end
    installed(item)
    return nil
end

local function start_install(deps: Dependencies, state: Run, item: Item): unknown?
    local plan_started = step_started(item, "plan")
    local request = item.request or {}
    local preview, plan_err = deps.plan({ component = item.component, migration_policy = "up",
        version = request.version, parameters = request.parameters })
    step_finished(item, "plan", plan_started, plan_err)
    if not preview then
        local cause = failure.inspect(plan_err)
        local retry = failure.temporary(cause)
        problem(item, retry and "pending" or "failed", "INSTALL_PLAN_FAILED",
            retry and "Retrying the install plan." or "Check the module's install plan.", cause)
        return nil
    end
    local descriptors, descriptor_err, plan_message, blocked = plan_descriptors(preview)
    if not descriptors then
        problem(item, "failed", descriptor_err or "INSTALL_PLAN_INVALID",
            plan_message or "Check the install plan and required setup declarations.")
        item.missing = blocked
        return nil
    end
    local payload = preview.install_payload
    if preview.applicable ~= true or type(payload) ~= "table" then
        problem(item, "failed", "INSTALL_PLAN_INVALID", "Check the install plan Keeper returned for this module.")
        return nil
    end

    local pending_code = item.code
    item.status, item.descriptors, item.code, item.message = "installing", descriptors, nil, nil
    item.detail, item.missing = nil, nil
    item.operation_id, item.version = nil, nil
    item.error_kind, item.cause_code = nil, nil
    item.attempts = (item.attempts or 0) + 1
    local intent_err = save(deps, state)
    if intent_err then return intent_err end
    local stop_err = cancelled(deps)
    if stop_err then
        item.status, item.descriptors = "pending", nil
        item.code = pending_code
        return save(deps, state) or stop_err
    end
    local install_started = step_started(item, "install")
    local result, install_err = deps.install(payload)
    step_finished(item, "install", install_started, install_err)
    if install_err or not workspace_setup.install_confirmed(result, item.component) then
        local cause = failure.inspect(install_err or result)
        if type(install_err) == "userdata" and failure.restored_stale_selection(cause) then
            problem(item, "pending", "INSTALL_RETRY", "Retrying a Keeper install from preflight.", cause)
            item.descriptors = nil
        else
            if item.reinstall then
                problem(item, "failed", "REINSTALL_FAILED", "Inspect the Keeper reinstall before retrying.")
                item.error_kind, item.cause_code, item.detail = cause.kind, cause.code, bounded(cause.message)
            else
                problem(item, "failed", "INSTALL_UNCERTAIN", "Inspect the Keeper install before retrying.", cause)
            end
            local details = cause.details
            if details then
                local step = failure.inspect(details.migration_error or details.bootloader_error)
                item.cause_code = step.code or item.cause_code
            end
        end
        return nil
    end

    local dependency = result.dependency
    item.operation_id, item.reinstall, item.request = result.operation_id, nil, nil
    if type(dependency.version) == "string" and #dependency.version <= 128
        and dependency.version:match("^[%w_.+%-]+$") then
        item.version = dependency.version
    end
    item.visibility_until = deps.now() + SETUP_VISIBILITY_SECONDS
    item.descriptors, descriptor_err = plan_descriptors(result.plan)
    if not item.descriptors then
        problem(item, "failed", descriptor_err or "INVALID_APPLIED_PLAN",
            "Keeper installed the module, but its applied setup plan needs review.")
        return nil
    end
    local acknowledgement_err = save(deps, state)
    if acknowledgement_err then return acknowledgement_err end
    return finish_setup(deps, state, item)
end

-- One pass over the run's modules, recording each step. A requested run leaves failed modules as they are:
-- only the administrator retries them.
local function advance(deps: Dependencies, state: Run): unknown?
    local inventory: { [string]: boolean }? = nil
    local inventory_err: unknown? = nil
    local function load_inventory()
        if not inventory and not inventory_err then
            local started = time.now():unix_nano()
            inventory, inventory_err = deps.installed()
            if not inventory and not inventory_err then
                inventory_err = errors.new({ kind = errors.INTERNAL, message = "Keeper returned no inventory" })
            end
            local cause = failure.inspect(inventory_err)
            local fields = { duration_ms = math.floor((time.now():unix_nano() - started) / 1000000),
                error_kind = cause.kind, code = cause.code }
            if inventory_err then
                log:warn("first boot Keeper inventory read failed", fields)
            else
                log:info("first boot Keeper inventory read", fields)
            end
        end
    end
    for _, item in ipairs(state.modules :: { Item }) do
        local stop_err = cancelled(deps)
        if stop_err then return stop_err end
        local err: unknown? = nil
        local advanced = true
        if item.status == "pending" then
            if not item.code then load_inventory() end
            if not item.code and inventory_err then
                local cause = failure.inspect(inventory_err)
                local retry = failure.temporary(cause)
                problem(item :: Item, retry and "pending" or "failed", "INVENTORY_FAILED",
                    retry and "Waiting for Keeper inventory." or "Check Keeper inventory before installing.", cause)
                if retry then item.code = nil end
            elseif not item.code and inventory and inventory[item.component] then
                installed(item :: Item)
            else
                err = start_install(deps, state, item :: Item)
            end
        elseif item.status == "installing" and item.operation_id then
            err = finish_setup(deps, state, item :: Item)
        elseif item.status == "installing" and item.code == "INSTALL_INTERRUPTED" then
            load_inventory()
            if inventory_err then
                local cause = failure.inspect(inventory_err)
                if failure.temporary(cause) then
                    problem(item :: Item, "installing", "INSTALL_INTERRUPTED", "Waiting for Keeper inventory.")
                    item.detail = bounded(cause.message)
                else
                    problem(item :: Item, "failed", "INSTALL_INTERRUPTED", "Check Keeper inventory before resuming the install.")
                    item.error_kind, item.cause_code = cause.kind, cause.code
                end
            elseif inventory and inventory[item.component] then
                item.code, item.message = nil, nil
                item.visibility_until = item.visibility_until or deps.now() + SETUP_VISIBILITY_SECONDS
                err = finish_setup(deps, state, item :: Item)
            else
                item.status, item.code, item.message, item.descriptors = "pending", nil, nil, nil
                item.setup_index, item.setup_attempt, item.visibility_until, item.building_until = nil, nil, nil, nil
                item.reinstall = true
                err = start_install(deps, state, item :: Item)
            end
        elseif item.status == "failed" and not deps.requested then
            if not has_install_intent(item) then
                load_inventory()
                advanced = inventory ~= nil and inventory[item.component] == true
                if advanced then installed(item :: Item) end
            else
                advanced = can_observe_setup(item) and observe_setup(deps, state, item)
            end
        else
            advanced = false
        end
        if err then return err end
        if advanced then
            local checkpoint_err = save(deps, state)
            if checkpoint_err then return checkpoint_err end
        end
    end
    return nil
end

local function selection_error(err: unknown?): unknown?
    if err and failure.inspect(err).kind ~= errors.NOT_FOUND then return err end
    return nil
end

function M.readiness(raw: unknown, state: unknown, env_err: unknown?): string?
    if selection_error(env_err) then return "setup_failed" end
    local modules = M.parse(raw)
    if not modules then return "setup_failed" end
    if #modules == 0 then return nil end
    local stored = type(state) == "table" and state :: Run or {}
    if stored.source ~= table.concat(modules, ",") then return "installing_modules" end
    if stored.status == "completed" then return nil end
    if stored.status == "failed" then return "setup_failed" end
    return "installing_modules"
end

-- settling says whether first boot still installs its selection: one it has not recorded yet, or one with
-- modules it retries by itself. A failed module that waits for review does not count.
function M.settling(modules: { string }, stored: unknown): boolean
    local run = type(stored) == "table" and stored :: Run or {}
    return run.source ~= table.concat(modules, ",") or run.retryable == true
end

function M.status(raw: unknown, read_state: () -> (table?, unknown?), env_err: unknown?): (table?, unknown?)
    local read_err = selection_error(env_err)
    if read_err then return nil, read_err end
    local modules, parse_err = M.parse(raw)
    if not modules then
        return { success = true, configured = true, status = "failed",
            retryable = false, message = parse_err, modules = {} }
    end
    if #modules == 0 then return { success = true, configured = false, modules = {} } end
    local loaded, err = read_state()
    if err or not loaded then return nil, err or "missing first boot state" end
    local value = loaded :: Run
    local items: { StatusItem } = {}
    local current = value.source == table.concat(modules, ",")
    if current then
        for index, item in ipairs(value.modules or {}) do
            items[index] = {
                component = item.component, status = item.status, code = item.code, message = item.message,
                descriptors = item.descriptors,
            }
        end
    else
        for index, component in ipairs(modules) do items[index] = { component = component, status = "pending" } end
    end
    local result = {
        success = true, configured = true,
        status = current and value.status or "pending",
        message = current and value.message or nil,
        updated_at = current and value.updated_at or nil,
        modules = items,
    }
    if current then result.retryable = value.retryable end
    return result, nil
end

function M.run(deps: Dependencies): (Run?, unknown?)
    local raw, env_err = deps.env_modules()
    local selection_err = selection_error(env_err)
    if selection_err then return nil, selection_err end
    local modules, parse_err = M.parse(raw)
    if not modules then return { status = "failed", retryable = false, message = parse_err }, nil end
    if #modules == 0 then return { status = "none" }, nil end

    local source = table.concat(modules, ",")
    local stored, read_err = deps.read_state()
    if read_err or type(stored) ~= "table" then
        return nil, read_err or errors.new({ kind = errors.INTERNAL, message = "first-boot state read returned no record" })
    end
    local previous = stored :: Run
    local same_selection = previous.source == source
    if same_selection and previous.status == "completed" and not previous.retained then return previous, nil end
    remember(previous)
    local state, normalized = new_run(previous, modules, source)
    -- Stable review polls need no Settings write.
    local begin = not same_selection or normalized or previous.status == "running" or previous.status == "pending"
    local changed = #(previous.retained or {}) ~= #(state.retained or {})
    if begin then
        local begin_err = save(deps, state)
        if begin_err then return nil, begin_err end
    end

    local advance_err = advance(deps, state)
    if advance_err then return nil, advance_err end
    local retained: { Item } = {}
    for _, item in ipairs(state.retained or {}) do
        local stop_err = cancelled(deps)
        if stop_err then return nil, stop_err end
        if same_selection and item.status ~= "installed" and can_observe_setup(item)
            and observe_setup(deps, state, item) then changed = true end
        if item.status == "installed" then
            changed = true
        else
            retained[#retained + 1] = item
        end
    end
    state.retained = #retained > 0 and retained or nil
    if changed then
        local checkpoint_err = save(deps, state)
        if checkpoint_err then return nil, checkpoint_err end
    else
        aggregate(state)
    end
    log_summary(state)
    return state, nil
end

-- Requested runs (POST /hub/install-run) use the same per-module steps. Their worker is the only writer.

-- request_item builds a requested module's item. A previous item with a Keeper receipt resumes at its
-- required setup; any other starts pending and keeps the previous request when the new one names none.
function M.request_item(component: string, request: Request?, previous: Item?): Item
    if previous and previous.operation_id and type(previous.descriptors) == "table" then
        local item = previous
        item.status, item.code, item.message, item.detail, item.missing = "installing", nil, nil, nil, nil
        item.error_kind, item.cause_code, item.request = nil, nil, nil
        item.setup_attempt, item.building_until = nil, nil
        return item
    end
    return { component = component, status = "pending", request = request or (previous and previous.request) }
end

-- normalize prepares a requested run its worker takes over: an install that has no Keeper receipt yet is
-- checked against the inventory. It answers whether the record changed.
function M.normalize(state: Run): boolean
    remember(state)
    local changed = false
    for _, item in ipairs(state.modules or {}) do
        if item.status == "installing" and not item.operation_id and item.code ~= "INSTALL_INTERRUPTED" then
            problem(item, "installing", "INSTALL_INTERRUPTED", "Checking Keeper for an interrupted install.")
            changed = true
        end
    end
    return changed
end

function M.open(item: Item): boolean
    return item.status == "pending" or item.status == "installing"
end

-- waiting says whether an open module waits on a step with its own deadline: setup visibility, a build, or
-- another module's setup attempt, which has those deadlines.
function M.waiting(item: Item): boolean
    return item.code == "SETUP_BUILDING" or item.code == "SETUP_DESCRIPTOR_NOT_FOUND" or item.code == "SETUP_WAITING"
end

-- pass runs one pass over a requested run's open modules.
function M.pass(deps: Dependencies, state: Run): (Run?, unknown?)
    local err = advance(deps, state)
    if err then return nil, err end
    settle(deps, state)
    log_summary(state)
    return state, nil
end

-- fail records the given modules as failed and saves the run. A nil code keeps each module's own code; a module
-- waiting for Keeper's inventory has none and fails KEEPER_UNAVAILABLE.
function M.fail(deps: Dependencies, state: Run, items: { Item }, code: string?, message: string, detail: string?): unknown?
    for _, item in ipairs(items) do
        item.status, item.message, item.code = "failed", message, code or item.code or "KEEPER_UNAVAILABLE"
        item.detail = bounded(detail) or item.detail
    end
    return save(deps, state)
end

M.save = save

return M
