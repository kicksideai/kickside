-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The one durable record of setup progress that the owning APIs cannot
-- reconstruct: explicit skips or accepted defaults, the module roots the owner
-- chose, and required setup descriptors still to run for installed modules. It
-- holds no secrets.
local contract = require("contract")

local M = {}

M.NAMESPACE = "kickside.first-run"
M.KEY = "checkpoint"
M.STEPS = {"workspace", "branding", "models", "instruments", "agent"}
local SETTINGS = "kickside.settings:settings"
local MAX_ROOTS = 24
local MAX_DESCRIPTORS = 8
local COMPONENT = "^[%w][%w%._%-]*/[%w][%w%._%-]*$"
local DESCRIPTOR = "^[%w_%.%-]+:[%w_%.%-]+$"

local KNOWN_STEP = {}
for _, step in ipairs(M.STEPS) do KNOWN_STEP[step] = true end

M._contract = nil

local function component(value: any): string?
    if type(value) ~= "string" or #value > 200 or not value:match(COMPONENT) then return nil end
    return value
end

local function list(value: any): {any}
    if type(value) ~= "table" then return {} end
    return value :: {any}
end

-- normalize returns the checkpoint a client may store, or nil and the reason the
-- body is refused. Unknown steps, malformed components and descriptors refuse
-- the whole body so a client never loses progress silently.
function M.normalize(body: any): (any?, string?)
    if type(body) ~= "table" then return nil, "checkpoint must be an object" end
    local skipped, seen = {}, {}
    for _, step in ipairs(list(body.skipped)) do
        if type(step) ~= "string" or not KNOWN_STEP[step] then return nil, "unknown step" end
        if not seen[step] then
            seen[step] = true
            skipped[#skipped + 1] = step
        end
    end

    local roots, root_seen = {}, {}
    for _, raw in ipairs(list(body.roots)) do
        local id = component(raw)
        if not id then return nil, "invalid module root" end
        local key = id:lower()
        if not root_seen[key] then
            root_seen[key] = true
            roots[#roots + 1] = id
        end
    end
    if #roots > MAX_ROOTS then return nil, "too many module roots" end

    local setups, count = {}, 0
    if body.setups ~= nil and type(body.setups) ~= "table" then return nil, "setups must be an object" end
    for raw, descriptors in pairs((body.setups or {}) :: {[any]: any}) do
        local id = component(raw)
        if not id then return nil, "invalid setup component" end
        local items = list(descriptors)
        if #items == 0 or #items > MAX_DESCRIPTORS then return nil, "invalid setup descriptors" end
        local out = {}
        for _, descriptor in ipairs(items) do
            if type(descriptor) ~= "string" or #descriptor > 200 or not descriptor:match(DESCRIPTOR) then
                return nil, "invalid setup descriptor"
            end
            out[#out + 1] = descriptor
        end
        count = count + 1
        if count > MAX_ROOTS then return nil, "too many pending setups" end
        setups[id] = out
    end
    return {skipped = skipped, roots = roots, setups = setups}, nil
end

local function settings()
    local definition, err = (M._contract or contract).get(SETTINGS)
    if err then return nil, err end
    return definition:open()
end

local function failed(result: any, fallback: string)
    return errors.new({kind = errors.INTERNAL, message = tostring(result and result.error or fallback)})
end

-- read returns the stored checkpoint for owner_id; a record another owner wrote
-- reads as empty.
function M.read(owner_id: string): (any?, any?)
    local service, err = settings()
    if err then return nil, err end
    local result = service:get({namespace = M.NAMESPACE, key = M.KEY})
    if not result or not result.success then return nil, failed(result, "checkpoint read failed") end
    local stored = result.value
    if type(stored) ~= "table" or stored.owner_id ~= owner_id then
        return {skipped = {}, roots = {}, setups = {}}, nil
    end
    local normalized = M.normalize(stored)
    return normalized or {skipped = {}, roots = {}, setups = {}}, nil
end

function M.write(owner_id: string, checkpoint: any): (any?, any?)
    local service, err = settings()
    if err then return nil, err end
    local value = {owner_id = owner_id, skipped = checkpoint.skipped, roots = checkpoint.roots, setups = checkpoint.setups}
    local result = service:set({namespace = M.NAMESPACE, key = M.KEY, value = value})
    if not result or not result.success then return nil, failed(result, "checkpoint write failed") end
    return checkpoint, nil
end

function M.clear(): (boolean?, any?)
    local service, err = settings()
    if err then return nil, err end
    local result = service:unset({namespace = M.NAMESPACE, key = M.KEY})
    if not result or not result.success then return nil, failed(result, "checkpoint removal failed") end
    return true, nil
end

-- appearance reports which workspace settings the owner has saved: the
-- workspace name, and the logo or navigation layout.
function M.appearance(): (any?, any?)
    local service, err = settings()
    if err then return nil, err end
    local result = service:get_namespace({namespace = "kickside.ui"})
    if not result or not result.success then return nil, failed(result, "appearance read failed") end
    local saved = {}
    for _, key in ipairs(result.overridden or {}) do saved[key] = true end
    return {title = saved.title == true, logo = saved.logo_url == true, layout = saved.layout == true}, nil
end

return M
