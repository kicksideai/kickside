-- Settings block catalog. A block is the unit of the Settings page's left-nav:
-- either a bespoke editor (component_tag) or the generic per-value_type form
-- scoped to one settings namespace. Blocks are declared as
-- kickside.settings:block registry entries; every settings namespace that has a
-- visible definition and is not already claimed by an explicit block gets an
-- auto-block so no namespace is unreachable from the UI.

local registry = require("registry")
local canonical_json = require("canonical_json")
local error_envelope = require("error_envelope")
local log = require("logger"):named("kickside.settings.blocks")

local M = {}

M.BLOCK_TYPE = "kickside.settings:block"

type Block = {
    key: string,
    title: string,
    icon: string?,
    order: number?,
    group: string?,
    component_tag: string?,
    namespace: string?,
    -- Extra namespaces this block owns beyond `namespace`. A bespoke block that
    -- consolidates several namespaces lists them here so none of them also gets
    -- a synthesized auto-block.
    namespaces: { string }?,
    -- Opaque config handed to a component_tag editor as its `config` attribute.
    -- Lets one bespoke component drive several blocks (e.g. per-provider).
    config: { [string]: any }?,
}

type Config = { [string]: any }
type MatchIds = { [string]: boolean }
type Selection = { entries: {registry.Entry}?, ids: MatchIds?, err: error? }
type CachedBlock = { block: Block, matches: MatchIds? }
type Diagnostics = { { [string]: any } }

local function text(value: any): string?
    return type(value) == "string" and value ~= "" and value or nil
end

local function selector(data: any): ({[string]: any}?, string?, string?)
    if type(data) ~= "table" then return nil, nil, "Settings block declaration requires a data table" end
    if data.select == nil and data.select_field == nil then return nil, nil, nil end
    if type(data.select) ~= "table" then
        return nil, nil, "settings block select must be a registry filter"
    end
    local field = text(data.select_field)
    if not field or not field:find("%S") then
        return nil, nil, "settings block select_field must name a descriptor field"
    end

    local filter = {}
    local has_meta = false
    for key, value in pairs(data.select) do
        if type(key) ~= "string" or not key:find("%S") then
            return nil, nil, "settings block select must be a registry filter with string keys"
        end
        if key:match("^meta%.[^%s%.]") then has_meta = true end
        filter[key] = value
    end
    if not has_meta then return nil, nil, "settings block select must name at least one meta field" end
    filter[".kind"] = "registry.entry"
    return filter, field, nil
end

local function diagnose(diagnostics: Diagnostics, block_id: string, reason: string)
    local diagnostic = error_envelope.encode(errors.new({kind = errors.INVALID, retryable = false,
        message = reason, details = {block_id = block_id}}))
    diagnostics[#diagnostics + 1] = diagnostic
    log:warn("Invalid Settings block declaration", {block_id = block_id, reason = reason})
end

local function resolve_namespaces(data: any, matches: any?, field: string?, block_id: string,
    diagnostics: Diagnostics): ({string}?, Config?)
    local list: {string} = {}
    if type(data.namespaces) == "table" then
        for _, value in ipairs(data.namespaces) do
            local namespace = text(value)
            if namespace then list[#list + 1] = namespace end
        end
    end
    local config = type(data.config) == "table" and data.config or nil
    if not field then return #list > 0 and list or nil, config end

    local seen: { [string]: boolean } = {}
    local primary = text(data.namespace)
    if primary then seen[primary] = true end
    for _, namespace in ipairs(list) do seen[namespace] = true end
    local selected: {string} = {}
    for _, match in ipairs(matches) do
        if type(match.data) ~= "table" then
            diagnose(diagnostics, block_id, "Selected descriptor " .. match.id .. " requires a data table")
        else
            local namespace = text(match.data[field])
            if namespace and not seen[namespace] then
                seen[namespace] = true
                selected[#selected + 1] = namespace
            end
        end
    end
    table.sort(selected)
    for _, namespace in ipairs(selected) do list[#list + 1] = namespace end

    local merged: Config = {}
    for key, value in pairs(config or {}) do merged[key] = value end
    local editor_namespaces: {string} = {}
    if primary then editor_namespaces[1] = primary end
    for _, namespace in ipairs(list) do editor_namespaces[#editor_namespaces + 1] = namespace end
    merged.namespaces = editor_namespaces
    return #list > 0 and list or nil, merged
end

-- Last-resort title for a namespace with no declared block: drop a leading
-- "kickside." segment, split on separators, capitalize each token. Modules that
-- want a real title/group declare a kickside.settings:block instead of relying
-- on this.
function M.humanize(ns: string): string
    local base = ns:gsub("^kickside%.", "")
    local words: { string } = {}
    for token in base:gmatch("[^%._%-]+") do
        words[#words + 1] = token:sub(1, 1):upper() .. token:sub(2)
    end
    if #words == 0 then return ns end
    return table.concat(words, " ")
end

local cached_version: integer? = nil
local cached: { [string]: CachedBlock } = {}

local function same_matches(a: MatchIds?, b: MatchIds?): boolean
    if rawequal(a, b) then return true end
    if not a or not b then return false end
    for id in pairs(a) do
        if not b[id] then return false end
    end
    for id in pairs(b) do
        if not a[id] then return false end
    end
    return true
end

-- Reuse resolved blocks for the current registry version. Snapshot queries
-- retain the caller's access checks, including on cache hits.
function M.declared(): ({Block}?, error?, Diagnostics?)
    local snapshot, snapshot_err = registry.snapshot()
    if snapshot_err then return nil, snapshot_err end
    local version = snapshot:version():id()
    if cached_version ~= version then
        cached_version = version
        cached = {}
    end
    local entries, err = snapshot:find({ [".kind"] = "registry.entry", ["meta.type"] = M.BLOCK_TYPE })
    if err then return nil, err end

    local queries: { [string]: Selection } = {}
    local diagnostics: Diagnostics = {}
    local out: { Block } = {}
    for _, entry in ipairs(entries) do
        local e = entry.data
        local filter, field, invalid = selector(e)
        local selection: Selection? = nil
        if filter then
            local query, encode_err = canonical_json.encode(filter)
            if encode_err then
                invalid = encode_err:message()
            else
                local query_key = query :: string
                selection = queries[query_key]
                if not selection then
                    local matches, find_err = snapshot:find(filter)
                    local ids: MatchIds = {}
                    for _, match in ipairs(matches or {}) do ids[match.id] = true end
                    selection = {entries = matches, ids = ids, err = find_err}
                    queries[query_key] = selection
                end
                local find_err = selection.err
                if find_err then
                    if not errors.is(find_err, errors.INVALID) then return nil, find_err end
                    invalid = find_err:message()
                end
            end
        end
        if invalid then
            diagnose(diagnostics, entry.id, invalid)
        else
            local key = text(e.key)
            if key then
                local ids = selection and selection.ids or nil
                local record = cached[entry.id]
                if not record or not same_matches(record.matches, ids) then
                    local before = #diagnostics
                    local namespaces, config = resolve_namespaces(e, selection and selection.entries or nil, field,
                        entry.id, diagnostics)
                    record = { matches = ids, block = {
                        key = key,
                        title = text(e.title) or key,
                        icon = (type(e.icon) == "string") and (e.icon :: string) or nil,
                        order = tonumber(e.order),
                        group = text(e.group),
                        component_tag = text(e.component_tag),
                        namespace = text(e.namespace),
                        namespaces = namespaces,
                        config = config,
                    } }
                    if #diagnostics == before then cached[entry.id] = record end
                end
                out[#out + 1] = record.block
            end
        end
    end
    return out, nil, #diagnostics > 0 and diagnostics or nil
end

-- Order blocks by (group, order, title). Ungrouped blocks sort after grouped
-- ones so declared sections lead and auto-blocks trail.
local UNGROUPED = "\255"
function M.sort(blocks: { Block })
    table.sort(blocks, function(a: Block, b: Block): boolean
        local ga = a.group or UNGROUPED
        local gb = b.group or UNGROUPED
        if ga ~= gb then return ga < gb end
        local oa = a.order or 100
        local ob = b.order or 100
        if oa ~= ob then return oa < ob end
        return a.title < b.title
    end)
end

-- Compose the ordered catalog: the declared blocks plus an auto-block for every
-- visible namespace not already claimed by an explicit block's namespace. An
-- explicit block always wins over the auto-block for the same namespace.
function M.build(declared: { Block }, visible_ns: { [string]: boolean }): { Block }
    local covered: { [string]: boolean } = {}
    local out: { Block } = {}
    for _, b in ipairs(declared) do
        out[#out + 1] = b
        if type(b.namespace) == "string" then covered[b.namespace :: string] = true end
        if type(b.namespaces) == "table" then
            for _, ns in ipairs(b.namespaces :: { string }) do covered[ns] = true end
        end
    end

    local names: { string } = {}
    for ns in pairs(visible_ns) do
        if not covered[ns] then names[#names + 1] = ns end
    end
    table.sort(names)
    for _, ns in ipairs(names) do
        out[#out + 1] = { key = ns, title = M.humanize(ns), namespace = ns }
    end

    M.sort(out)
    return out
end

return M
