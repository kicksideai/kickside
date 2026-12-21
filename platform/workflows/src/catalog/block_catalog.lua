-- Workflows projection of the canonical Block catalog. Workflows does not discover
-- registry functions or own executable declarations: kickside.blocks supplies the
-- unified explicit + virtual-tool descriptors used by both the compiler and editor.
local blocks = require("blocks")
local logger = require("logger")

local M = {}

type Map = { [string]: any }

M._blocks = blocks
M._log = logger:named("workflows.block_catalog")

local last_warned_signature: string? = nil

local function str(value: any): string
    return type(value) == "string" and value or ""
end

local function module_of_id(id: string): string
    return id:match("^([^:]+):") or "unknown"
end

local function map(value: any): Map
    return type(value) == "table" and (value :: Map) or {}
end

local function normalize(descriptor: Map): (Map?, string?)
    local d = descriptor :: Map
    local id = str(d.id)
    if id == "" then return nil, "Block descriptor id is required" end
    local presentation = map(d.presentation)
    local execution = map(d.execution)
    local ports: { any } = {}
    if type(d.ports) ~= "table" then return nil, "Block descriptor ports must be an array" end
    for _, raw_port in ipairs(d.ports :: { any }) do
        if type(raw_port) == "table" then
            local port: Map = {}
            for key, value in pairs(raw_port :: Map) do port[key] = value end
            if port.schema == nil then
                local port_id = str(port.id)
                if port_id == "failed" then port.schema = d.error
                elseif port_id == "result" then port.schema = d.output end
            end
            ports[#ports + 1] = port
        else
            ports[#ports + 1] = raw_port
        end
    end
    return {
        id = id,
        kind = "block",
        label = str(d.title) ~= "" and d.title or d.id,
        category = str(presentation.category) ~= "" and presentation.category or "Blocks",
        icon = str(presentation.icon) ~= "" and presentation.icon or "tabler:box",
        hue = str(presentation.hue) ~= "" and presentation.hue or "violet",
        blurb = str(presentation.blurb) ~= "" and presentation.blurb or d.description,
        waits = execution.kind == "wait",
        input_schema = d.input,
        config_schema = d.config,
        -- config_schema is the canvas-facing name; `config` is the canonical
        -- field the Blocks library validates a tool instance against, so it
        -- rides along the same way `declaration` does. Dropping it makes every
        -- tool-backed Block fail materialization with "schema is required".
        config = d.config,
        config_wc = presentation.config_wc,
        output_schema = d.output,
        error_schema = d.error,
        ports = ports,
        public = d.public == true,
        source_kind = str(d.source_kind) ~= "" and d.source_kind or "block",
        tool = d.tool == true or d.source_kind == "tool",
        execution = d.execution,
        -- Explicit Blocks lower from their canonical registry declaration so
        -- instance validation and execution policy have one source of truth.
        -- The public Blocks API deliberately omits this internal field.
        declaration = d.declaration,
    }, nil
end

-- catalog is keyed by exact Block id. A Flow node always freezes that id in
-- node.ref, so display labels and module-local presentation never become runtime
-- identity.
function M.catalog(): (Map?, error?, Map?)
    local entries, err, upstream_invalid = M._blocks.catalog()
    if err then return nil, err, nil end
    local out: Map = {}
    local invalid: Map = {}
    local has_invalid = false
    for id, record in pairs(type(upstream_invalid) == "table" and (upstream_invalid :: Map) or {}) do
        invalid[id] = record
        has_invalid = true
    end
    local local_records: { Map } = {}
    local local_signatures: { string } = {}
    for key, raw in pairs(type(entries) == "table" and entries or {}) do
        local source = map(raw)
        local descriptor, descriptor_err = normalize(source)
        if descriptor then
            out[str((descriptor :: Map).id)] = descriptor
        elseif descriptor_err then
            local id = str(source.id) ~= "" and str(source.id) or tostring(key)
            local mod = module_of_id(id)
            local reason = tostring(descriptor_err)
            local record: Map = {
                id = id,
                module = mod,
                reason = reason,
                source_kind = str(source.source_kind) ~= "" and str(source.source_kind) or "block",
                code = blocks.INVALID_BLOCK_CODE,
                message = "Block " .. id .. " from module " .. mod .. " is invalid: " .. reason,
            }
            invalid[id] = record
            local_records[#local_records + 1] = record
            local_signatures[#local_signatures + 1] = id .. ":" .. reason
            has_invalid = true
        end
    end
    if #local_records > 0 then
        table.sort(local_signatures)
        local signature = table.concat(local_signatures, "\n")
        if signature ~= last_warned_signature then
            last_warned_signature = signature
            M._log:warn("invalid Block descriptors skipped", {
                count = #local_records,
                invalid_blocks = local_records,
            })
        end
    else
        last_warned_signature = nil
    end
    return out, nil, has_invalid and invalid or nil
end

function M.resolve(block_id: any): (Map?, error?)
    local id = str(block_id)
    if id == "" then return nil, errors.new({ kind = errors.INVALID, message = "Block reference is required" }) end
    local catalog, err, invalid = M.catalog()
    if err then return nil, err end
    local descriptor = (catalog :: Map)[id]
    if type(descriptor) == "table" then return descriptor :: Map, nil end
    local bad = type(invalid) == "table" and (invalid :: Map)[id] or nil
    if type(bad) == "table" then return nil, M._blocks.invalid_error(bad :: Map) end
    return nil, errors.new({ kind = errors.NOT_FOUND, message = "Block not found: " .. id })
end

return M
