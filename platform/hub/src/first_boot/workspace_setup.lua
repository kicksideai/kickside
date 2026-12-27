-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local registry = require("registry")

local M = { COMPONENT = "kickside/first-run" }
local CONFIG = "kickside.hub.first_boot:workspace_setup_config"
local SETUP_PAGE = "kickside.first-run.api:page.endpoint"

-- Keeper's direct install receipt carries the operation ID and root dependency.
-- The HTTP endpoint also adds a success flag.
function M.install_confirmed(result: unknown, component: string): boolean
    if type(result) ~= "table" then return false end
    return (result.success == nil or result.success == true)
        and (result.dry_run == nil or result.dry_run == false)
        and type(result.operation_id) == "string" and #result.operation_id <= 128
        and result.operation_id:match("^[%w_.:/%-]+$") ~= nil
        and type(result.dependency) == "table" and result.dependency.component == component
end

-- pending says whether the workspace-setup install may still be applying. The setup page's entry is visible
-- while the install that registers it is still running, so the entry alone does not tell it is over; the
-- first-boot service is finished once its status is not starting or running. A page state or a service read
-- that failed leaves the install unconfirmed, which counts as pending.
function M.pending(needed: boolean?, err: unknown?, read_service: () -> (unknown?, unknown?)): boolean
    if needed == true or err ~= nil then return true end
    local service, service_err = read_service()
    if service_err ~= nil then return true end
    local status = type(service) == "table" and (service :: {status: string?}).status or nil
    return status == "starting" or status == "running"
end

type BootstrapStatus = {state: string, claim: string?}

-- Users reports setup open while it waits for the first administrator or that
-- administrator holds the local claim, and ended once the claim is cleared.
-- A cleared claim never returns. A host without a bound status is neither.
function M.is_open(status: BootstrapStatus): boolean
    return status.state == "pending" or (status.state == "sealed" and status.claim == "local")
end

function M.is_ended(status: BootstrapStatus): boolean
    return status.state == "sealed" and status.claim == nil
end

local function bootstrap(answer: (BootstrapStatus) -> boolean): (boolean?, error?)
    local config, config_err = registry.get(CONFIG)
    if config_err then return nil, config_err end
    local status, status_err = funcs.call(config.meta.status)
    if status_err then return nil, status_err end
    return answer(status), nil
end

function M.needed(): (boolean?, error?)
    local page, page_err = registry.get(SETUP_PAGE)
    if page then return false, nil end
    if page_err and not errors.is(page_err, errors.NOT_FOUND) then return nil, page_err end

    return bootstrap(M.is_open)
end

function M.ended(): (boolean?, error?)
    return bootstrap(M.is_ended)
end

local function stopped(stopping: (() -> boolean)?): error?
    if stopping and stopping() then
        return errors.new({kind = errors.CANCELED, message = "first boot is stopping"})
    end
    return nil
end

function M.ensure(needed, plan, install, stopping): unknown?
    local stop_err = stopped(stopping)
    if stop_err then return stop_err end
    local missing, state_err = needed()
    if not missing then return state_err end

    stop_err = stopped(stopping)
    if stop_err then return stop_err end
    local preview, plan_err = plan({component = M.COMPONENT, migration_policy = "up"})
    if plan_err then return plan_err end
    if not preview or preview.applicable ~= true or type(preview.install_payload) ~= "table" then
        return errors.new({kind = errors.INVALID, message = "Keeper could not plan the first-run install"})
    end

    -- The claim can change while Keeper is fetching and planning the module.
    stop_err = stopped(stopping)
    if stop_err then return stop_err end
    missing, state_err = needed()
    if not missing then return state_err end
    stop_err = stopped(stopping)
    if stop_err then return stop_err end
    local result, install_err = install(preview.install_payload)
    if install_err then return install_err end
    if not M.install_confirmed(result, M.COMPONENT) then
        return errors.new({kind = errors.INTERNAL, message = "Keeper did not confirm the first-run install"})
    end
    return nil
end

-- remove uninstalls first-run through Keeper once setup has ended. The checklist
-- does the same on Finish and Skip; this covers a module left installed because
-- that request never reached Keeper or was refused.
function M.remove(ended, removable, uninstall, stopping): unknown?
    local stop_err = stopped(stopping)
    if stop_err then return stop_err end
    local over, state_err = ended()
    if not over then return state_err end
    stop_err = stopped(stopping)
    if stop_err then return stop_err end
    local root, inventory_err = removable(M.COMPONENT)
    if not root then return inventory_err end
    stop_err = stopped(stopping)
    if stop_err then return stop_err end
    local _, uninstall_err = uninstall({component = M.COMPONENT})
    return uninstall_err
end

return M
