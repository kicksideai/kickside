-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local env = require("env")
local channel = require("channel")
local process = require("process")
local time = require("time")
local logger = require("logger")
local installer = require("installer")
local state = require("state")
local hub_service = require("hub_service")
local planner = require("planner")
local required_setup = require("required_setup")

local log = logger:named("kickside.hub.first_boot")

-- A run that ends "running" hit a failure that can pass. It is tried again
-- until it finishes, with a delay that doubles up to RETRY_MAX_SECONDS.
local RETRY_FIRST_SECONDS = 10
local RETRY_MAX_SECONDS = 300

local function main(): number
    local actor = "kickside.hub.first_boot:installer"
    local deps = {
        env_modules = function() return env.get("kickside.hub.first_boot:install_modules") end,
        read_state = function()
            local value, read_err = state.read()
            if read_err then error("first boot state read failed: " .. tostring(read_err)) end
            return value
        end,
        write_state = function(value)
            value.updated_at = time.now():utc():format_rfc3339()
            local _, write_err = state.write(value)
            if write_err then error("first boot state write failed: " .. tostring(write_err)) end
        end,
        installed = function()
            local inventory, list_err = hub_service.list_dependencies({ include_entries = false, include_migrations = false })
            if not inventory then return nil, list_err end
            local set = {}
            for _, dependency in ipairs(inventory.dependencies or {}) do
                if dependency.component then set[dependency.component] = true end
            end
            for _, module in ipairs(inventory.modules or {}) do
                if module.name then set[module.name] = true end
            end
            return set
        end,
        plan = function(args) return planner.plan_install(args) end,
        install = function(args) return hub_service.install(args, { actor_id = actor }) end,
        setup = function(descriptor, action) return required_setup.invoke(descriptor, action) end,
    }
    local lifecycle = process.events()
    local result, err = installer.run(deps)
    local delay = RETRY_FIRST_SECONDS
    while not err and result and result.status == "running" do
        log:warn("first boot module install will try again", { message = result.message, delay_seconds = delay })
        -- The supervisor sends CANCEL for both shutdown and graceful replacement.
        local retry = time.after(tostring(delay) .. "s")
        while true do
            local selected = channel.select({ lifecycle:case_receive(), retry:case_receive() })
            if not selected.ok then return 0 end
            if selected.channel == retry then break end
            local event = selected.value
            if type(event) == "table" and event.kind == process.event.CANCEL then return 0 end
        end
        delay = math.min(delay * 2, RETRY_MAX_SECONDS)
        result, err = installer.run(deps)
    end
    if err then
        log:warn("first boot module install did not finish", { error = err })
        error("first boot module install did not finish: " .. tostring(err))
    elseif result and result.status == "failed" then
        -- A process service retries runtime failures. Returning a numeric Lua
        -- value would only mark a clean terminal result, so surface the
        -- recorded failure after it has been persisted for the status view.
        local reason = result.message or "one or more modules failed to install"
        log:warn("first boot module install did not finish", { error = reason })
        error("first boot module install did not finish: " .. tostring(reason))
    elseif result and result.status ~= "none" then
        log:info("first boot module install finished", { status = result.status })
    end
    return 0
end

return { main = main }
