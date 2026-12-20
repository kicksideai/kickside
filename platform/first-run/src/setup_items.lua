-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The Finish setup checklist: the state of each item, worked out from the data
-- its owner holds. The checklist page, the navigation entry and an agent-led
-- install all read it here. Every item is optional: it is done when its owner
-- shows a result, and until then the workspace runs on its defaults.
local contract = require("contract")
local funcs = require("funcs")
local registry = require("registry")
local hub_service = require("hub_service")
local required_setup = require("required_setup")
local mcp_tokens = require("mcp_tokens")

local M = {}

local SETTINGS = "kickside.settings:settings"
local PROFILE_TYPE = "kickside.hub:onboarding_profile"
-- Models is optional; where it is installed it answers which model the fast
-- class runs on.
local MODEL_READINESS = "kickside.models.catalog:fast_readiness"

M.ITEMS = {"workspace", "branding", "models", "instruments", "agent"}

type PendingSetup = {requirement: string, title: string}

type Facts = {
    appearance: {title: boolean, logo: boolean, layout: boolean},
    model_ready: boolean,
    included: integer,
    included_installed: integer,
    pending_setups: {PendingSetup},
    agent_tokens: integer,
    modules_reviewed: boolean,
}

type Item = {id: string, state: string}

type State = {items: {Item}, remaining: integer, facts: Facts}

M.State = State
M.Facts = Facts

local function settings(): (any?, error?)
    local def, def_err = contract.get(SETTINGS)
    if def_err then return nil, def_err end
    return def:open()
end

-- The workspace settings an administrator saved, as Settings reports them.
local function appearance(inst: any): ({title: boolean, logo: boolean, layout: boolean}?, error?)
    local read, read_err = inst:get_namespace({namespace = "kickside.ui"})
    if read_err then return nil, read_err end
    if not read or read.success ~= true then
        return nil, errors.new({kind = errors.INTERNAL, message = "the workspace settings could not be read: " .. tostring(read and read.error)})
    end
    local saved: {[string]: boolean} = {}
    for _, key in ipairs(read.overridden or {}) do saved[key] = true end
    return {title = saved.title == true, logo = saved.logo_url == true, layout = saved.layout == true}, nil
end

-- Whether the administrator went through the module picker; the included
-- modules are installed before setup starts, so the inventory alone cannot say it.
local function modules_reviewed(inst: any): (boolean?, error?)
    local read, read_err = inst:get({namespace = "kickside.first-run", key = "modules_reviewed"})
    if read_err then return nil, read_err end
    if not read or read.success ~= true then
        return nil, errors.new({kind = errors.INTERNAL, message = "the setup progress could not be read: " .. tostring(read and read.error)})
    end
    return read.value == true, nil
end

local function model_ready(): (boolean?, error?)
    local entry, entry_err = registry.get(MODEL_READINESS)
    if not entry then
        if entry_err and not errors.is(entry_err, errors.NOT_FOUND) then return nil, entry_err end
        return false, nil
    end
    local fast, err = funcs.call(MODEL_READINESS)
    if err then return nil, err end
    return fast ~= nil, nil
end

-- The components Keeper's inventory reports installed, lower case.
local function installed(): ({[string]: boolean}?, error?)
    local inventory, err = hub_service.list_dependencies({include_entries = false, include_migrations = false})
    if not inventory then return nil, err or errors.new({kind = errors.INTERNAL, message = "the installed modules could not be read"}) end
    local keys: {[string]: boolean} = {}
    for _, dependency in ipairs(inventory.dependencies or {}) do
        if dependency.installed ~= false and type(dependency.component) == "string" then keys[string.lower(dependency.component)] = true end
    end
    for _, module in ipairs(inventory.modules or {}) do
        if module.installed ~= false and type(module.name) == "string" then keys[string.lower(module.name)] = true end
    end
    return keys, nil
end

-- The packages of every onboarding profile placed as included in every workspace, lower case.
local function included(): ({string}?, error?)
    local entries, err = registry.find({[".kind"] = "registry.entry", ["meta.type"] = PROFILE_TYPE})
    if err then return nil, err end
    local seen: {[string]: boolean} = {}
    local out: {string} = {}
    for _, entry in ipairs(entries or {}) do
        local meta = type(entry.meta) == "table" and entry.meta or {}
        local data = type(entry.data) == "table" and entry.data or {}
        if meta.private ~= true and data.enabled ~= false and data.placement == "included" then
            for _, raw in ipairs(type(data.packages) == "table" and data.packages or {}) do
                local component = type(raw) == "string" and raw or (type(raw) == "table" and raw.component or nil)
                if type(component) == "string" and component:match("^[%w][%w._-]*/[%w][%w._-]*$") then
                    local key = string.lower(component)
                    if not seen[key] then
                        seen[key] = true
                        out[#out + 1] = key
                    end
                end
            end
        end
    end
    return out, nil
end

-- The required setup of installed modules the Hub reports as not ready.
local function pending_setups(): ({PendingSetup}?, error?)
    local rows, failure, cause = required_setup.installed()
    if not rows then
        return nil, cause or errors.new({kind = errors.INTERNAL, message = tostring(failure and failure.error or "the required setup status could not be read")})
    end
    local out: {PendingSetup} = {}
    for _, row in ipairs(rows) do
        if row.ready ~= true then out[#out + 1] = {requirement = tostring(row.requirement), title = tostring(row.title or row.requirement)} end
    end
    return out, nil
end

-- How many MCP tokens Keeper has issued for external agents.
local function agent_tokens(): (integer?, error?)
    local tokens, err = mcp_tokens.list()
    if err then return nil, errors.new({kind = errors.INTERNAL, message = tostring(err)}) end
    return #(tokens or {}), nil
end

function M.item_state(id: string, facts: Facts): string
    if id == "workspace" then return facts.appearance.title and "done" or "optional" end
    if id == "branding" then return (facts.appearance.logo or facts.appearance.layout) and "done" or "optional" end
    if id == "models" then return facts.model_ready and "done" or "optional" end
    if id == "instruments" then
        if #facts.pending_setups > 0 then return "attention" end
        return (facts.modules_reviewed and facts.included_installed == facts.included) and "done" or "optional"
    end
    return facts.agent_tokens > 0 and "done" or "optional"
end

-- summary answers each item's state and how many are not done yet.
function M.summary(facts: Facts): State
    local items: {Item} = {}
    local remaining = 0
    for _, id in ipairs(M.ITEMS) do
        local state = M.item_state(id, facts)
        if state ~= "done" then remaining = remaining + 1 end
        items[#items + 1] = {id = id, state = state}
    end
    return {items = items, remaining = remaining, facts = facts}
end

-- read answers each item's state and the facts it derives from. A source that
-- cannot be read fails the read: an unreadable fact is never an empty or
-- completed one.
function M.read(): (State?, error?)
    local inst, inst_err = settings()
    if inst_err then return nil, inst_err end
    local saved, appearance_err = appearance(inst)
    if appearance_err then return nil, appearance_err end
    local reviewed, reviewed_err = modules_reviewed(inst)
    if reviewed_err then return nil, reviewed_err end
    local ready, ready_err = model_ready()
    if ready_err then return nil, ready_err end
    local keys, installed_err = installed()
    if installed_err then return nil, installed_err end
    local packages, included_err = included()
    if included_err then return nil, included_err end
    local pending, pending_err = pending_setups()
    if pending_err then return nil, pending_err end
    local tokens, tokens_err = agent_tokens()
    if tokens_err then return nil, tokens_err end

    local present = 0
    for _, key in ipairs(packages :: {string}) do
        if (keys :: {[string]: boolean})[key] then present = present + 1 end
    end
    local facts: Facts = {
        appearance = saved :: {title: boolean, logo: boolean, layout: boolean},
        model_ready = ready == true,
        included = #(packages :: {string}),
        included_installed = present,
        pending_setups = pending :: {PendingSetup},
        agent_tokens = tokens :: integer,
        modules_reviewed = reviewed == true,
    }
    return M.summary(facts), nil
end

return M
