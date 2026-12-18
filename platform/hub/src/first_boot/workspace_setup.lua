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

function M.needed(): (boolean?, error?)
    local page, page_err = registry.get(SETUP_PAGE)
    if page then return false, nil end
    if page_err and not errors.is(page_err, errors.NOT_FOUND) then return nil, page_err end

    local config, config_err = registry.get(CONFIG)
    if config_err then return nil, config_err end
    local status, status_err = funcs.call(config.meta.status)
    if status_err then return nil, status_err end
    return status.state == "pending" or (status.state == "sealed" and status.claim == "local"), nil
end

function M.ensure(needed, plan, install): unknown?
    local missing, state_err = needed()
    if not missing then return state_err end

    local preview, plan_err = plan({component = M.COMPONENT, run_migrations = true})
    if plan_err then return plan_err end
    if not preview or preview.applicable ~= true or type(preview.install_payload) ~= "table" then
        return errors.new({kind = errors.INVALID, message = "Keeper could not plan the first-run install"})
    end

    -- The claim can change while Keeper is fetching and planning the module.
    missing, state_err = needed()
    if not missing then return state_err end
    local result, install_err = install(preview.install_payload)
    if install_err then return install_err end
    if not M.install_confirmed(result, M.COMPONENT) then
        return errors.new({kind = errors.INTERNAL, message = "Keeper did not confirm the first-run install"})
    end
    return nil
end

return M
