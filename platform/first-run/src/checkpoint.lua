-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The one durable record of setup progress that the owning APIs cannot
-- reconstruct: explicit skips or accepted defaults, the module roots the owner
-- chose, and required setup descriptors still to run for installed modules. It
-- lives in the owner's own profile, which only that account writes, and holds
-- no secrets.
local contract = require("contract")
local types = require("first_run_types")

local M = {}

local MAX_ROOTS = 24
local MAX_DESCRIPTORS = 8
local MAX_TEXT = 200
local COMPONENT = "^[%w][%w%._%-]*/[%w][%w%._%-]*$"
local DESCRIPTOR = "^[%w_%.%-]+:[%w_%.%-]+$"

local KNOWN_STEP: {[string]: boolean} = {}
for _, step in ipairs(types.STEPS) do KNOWN_STEP[step] = true end

local function invalid(message: string): error
    return errors.new({kind = errors.INVALID, message = message})
end

local function component(value: unknown): string?
    if type(value) ~= "string" or #value > MAX_TEXT or not value:match(COMPONENT) then return nil end
    return value
end

-- strings returns the array of strings at field, an empty array when it is
-- absent, or an error for any other shape.
local function strings(value: unknown, field: string): ({string}?, error?)
    if value == nil then return {}, nil end
    if type(value) ~= "table" then return nil, invalid(field .. " must be an array") end
    local out: {string} = {}
    local count = 0
    for key, item in pairs(value) do
        if type(key) ~= "number" or type(item) ~= "string" then return nil, invalid(field .. " must be an array of strings") end
        count = count + 1
    end
    for i = 1, count do
        local item = value[i]
        if type(item) ~= "string" then return nil, invalid(field .. " must be an array of strings") end
        out[i] = item
    end
    return out, nil
end

-- normalize returns the checkpoint a client may store, or the reason the body
-- is refused. Any malformed field refuses the whole body so a client never
-- loses progress silently.
function M.normalize(body: unknown): (types.Checkpoint?, error?)
    if type(body) ~= "table" then return nil, invalid("checkpoint must be an object") end

    local steps, steps_err = strings(body.skipped, "skipped")
    if steps_err then return nil, steps_err end
    local skipped: {string} = {}
    local seen: {[string]: boolean} = {}
    for _, step in ipairs(steps :: {string}) do
        if not KNOWN_STEP[step] then return nil, invalid("unknown step") end
        if not seen[step] then
            seen[step] = true
            skipped[#skipped + 1] = step
        end
    end

    local raw_roots, roots_err = strings(body.roots, "roots")
    if roots_err then return nil, roots_err end
    local roots: {string} = {}
    local root_seen: {[string]: boolean} = {}
    for _, raw in ipairs(raw_roots :: {string}) do
        local id = component(raw)
        if not id then return nil, invalid("invalid module root") end
        local key = id:lower()
        if not root_seen[key] then
            root_seen[key] = true
            roots[#roots + 1] = id
        end
    end
    if #roots > MAX_ROOTS then return nil, invalid("too many module roots") end

    local setups: {[string]: {string}} = {}
    local raw_setups = body.setups
    if raw_setups ~= nil and type(raw_setups) ~= "table" then return nil, invalid("setups must be an object") end
    local count = 0
    for raw, descriptors in pairs((raw_setups or {}) :: {[unknown]: unknown}) do
        local id = component(raw)
        if not id then return nil, invalid("invalid setup component") end
        local items, items_err = strings(descriptors, "setup descriptors")
        if items_err then return nil, items_err end
        local list = items :: {string}
        if #list == 0 or #list > MAX_DESCRIPTORS then return nil, invalid("invalid setup descriptors") end
        for _, descriptor in ipairs(list) do
            if #descriptor > MAX_TEXT or not descriptor:match(DESCRIPTOR) then
                return nil, invalid("invalid setup descriptor")
            end
        end
        count = count + 1
        if count > MAX_ROOTS then return nil, invalid("too many pending setups") end
        setups[id] = list
    end
    return {skipped = skipped, roots = roots, setups = setups}, nil
end

local function open(contract_id: string): (unknown, error?)
    local definition, err = contract.get(contract_id)
    if err then return nil, err end
    return definition:open()
end

local function refused(result: unknown, message: string): error
    local reason = type(result) == "table" and result.error ~= nil and tostring(result.error) or message
    return errors.new({kind = errors.INTERNAL, message = reason})
end

-- read returns the caller's stored checkpoint; a stored value that is not a
-- valid checkpoint is an error, never empty progress.
function M.read(): (types.Checkpoint?, error?)
    local profile, err = open(types.PROFILE)
    if err then return nil, err end
    local result, call_err = profile:get({namespace = types.CHECKPOINT_NS, key = types.CHECKPOINT_KEY})
    if call_err then return nil, call_err end
    if type(result) ~= "table" or not result.success then return nil, refused(result, "checkpoint read failed") end
    return M.normalize(result.value)
end

-- write stores checkpoint as the caller's own progress.
function M.write(checkpoint: types.Checkpoint): (types.Checkpoint?, error?)
    local profile, err = open(types.PROFILE)
    if err then return nil, err end
    local result, call_err = profile:set({namespace = types.CHECKPOINT_NS, key = types.CHECKPOINT_KEY, value = checkpoint})
    if call_err then return nil, call_err end
    if type(result) ~= "table" or not result.success then return nil, refused(result, "checkpoint write failed") end
    return checkpoint, nil
end

-- appearance reports which workspace settings the owner has saved: the
-- workspace name, and the logo or navigation layout.
function M.appearance(): (types.Appearance?, error?)
    local settings, err = open(types.SETTINGS)
    if err then return nil, err end
    local result, call_err = settings:get_namespace({namespace = "kickside.ui"})
    if call_err then return nil, call_err end
    if type(result) ~= "table" or not result.success then return nil, refused(result, "appearance read failed") end
    local saved: {[string]: boolean} = {}
    for _, key in ipairs(result.overridden or {}) do saved[tostring(key)] = true end
    return {title = saved.title == true, logo = saved.logo_url == true, layout = saved.layout == true}, nil
end

return M
