-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Settings block catalog. A block is the unit of the Settings page's left-nav:
-- either a bespoke editor (component_tag) or the generic per-value_type form
-- scoped to one settings namespace. Blocks are declared as
-- kickside.settings:block registry entries; every settings namespace that has a
-- visible definition and is not already claimed by an explicit block gets an
-- auto-block so no namespace is unreachable from the UI.

local registry = require("registry")
local security = require("security")
local canonical_json = require("canonical_json")
local error_envelope = require("error_envelope")
local settings_types = require("settings_types")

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
type Descriptor = { id: string, data: any, meta: { [string]: any } }
type Selection = { entries: {Descriptor}?, err: error? }
type Diagnostics = { { [string]: any } }
type Declaration = { id: string, data: any, filter: {[string]: any}? }

local function text(value: any): string?
    return type(value) == "string" and value ~= "" and value or nil
end

local function reserved_descriptor(entry_type: any): boolean
    return entry_type == M.BLOCK_TYPE or entry_type == settings_types.DEFINITION_TYPE
end

local function selector(data: any): ({[string]: any}?, string?)
    if type(data) ~= "table" then return nil, "Settings block declaration requires a data table" end
    if data.select == nil and data.select_field == nil then return nil, nil end
    if type(data.select) ~= "table" then return nil, "Select must be a registry filter" end
    if data.select_field ~= nil and (type(data.select_field) ~= "string" or not data.select_field:find("%S")) then
        return nil, "Select field must name a descriptor field"
    end
    local filter: {[string]: any} = {}
    local has_meta = false
    for key, value in pairs(data.select) do
        if type(key) ~= "string" or not key:find("%S") then
            return nil, "Select must be a registry filter with string keys"
        end
        if key:match("^meta%.[^%s%.]") then has_meta = true end
        filter[key] = value
    end
    if not has_meta then return nil, "Select must name at least one meta field" end
    if filter[".kind"] ~= nil and filter[".kind"] ~= "registry.entry" then
        return nil, "Select .kind must be registry.entry"
    end
    if reserved_descriptor(filter["meta.type"]) then
        return nil, "Select cannot claim settings definitions or blocks"
    end
    filter[".kind"] = "registry.entry"
    return filter, nil
end

local function diagnose(diagnostics: Diagnostics, block_id: string, title: string?, reason: string,
    cause: error?, descriptor_id: string?)
    diagnostics[#diagnostics + 1] = error_envelope.encode(errors.new({
        kind = cause and cause:kind() or errors.INVALID,
        retryable = cause and cause:retryable() or false,
        message = reason,
        details = {
            block_id = block_id, block_title = title, descriptor_id = descriptor_id,
            cause = cause and error_envelope.encode(cause) or nil,
        },
    }))
end

local function selected_namespaces(matches: {Descriptor}, visible_ns: {[string]: boolean}?,
    declaration: Declaration, title: string, diagnostics: Diagnostics): {string}
    -- Released block declarations can specify the descriptor field explicitly.
    local field = text(declaration.data.select_field) or "settings_ns"
    local selected: {string} = {}
    for _, match in ipairs(matches) do
        local namespace = type(match.data) == "table" and text(match.data[field]) or nil
        local owner = registry.parse_id(match.id).ns
        local reason: string? = nil
        if reserved_descriptor(match.meta.type) then
            reason = "Select cannot claim settings definitions or blocks"
        elseif not namespace or not namespace:find("%S") or registry.parse_id(namespace .. ":setting").ns ~= namespace then
            reason = "Selected descriptor requires a " .. field .. " namespace"
        elseif owner == "" or (namespace ~= owner and namespace:sub(1, #owner + 1) ~= owner .. ".") then
            -- Registry package addresses include the root and its dotted child namespaces.
            reason = "Selected descriptor claims a settings namespace outside its own package"
        elseif not visible_ns or visible_ns[namespace] then
            selected[#selected + 1] = namespace
        end
        if reason then diagnose(diagnostics, declaration.id, title, reason, nil, match.id) end
    end
    table.sort(selected)
    return selected
end

local function resolve_namespaces(block: Block, declaration: Declaration, selected: {string},
    owners: {[string]: Block}, diagnostics: Diagnostics)
    local data = declaration.data
    local seen: {[string]: boolean} = {}
    local primary = block.namespace
    if primary then seen[primary] = true end
    local extras: {string} = {}
    local function claim(namespace: string?): string?
        if not namespace or seen[namespace] then return nil end
        seen[namespace] = true
        local owner = owners[namespace]
        if owner then
            diagnose(diagnostics, declaration.id, block.title,
                "Settings namespace " .. namespace .. " is already claimed by " .. owner.title)
            return nil
        end
        owners[namespace] = block
        return namespace
    end

    local candidates = type(data.namespaces) == "table" and data.namespaces or {}
    for _, value in ipairs(candidates) do
        local namespace = claim(text(value))
        if namespace then extras[#extras + 1] = namespace end
    end
    for _, value in ipairs(selected) do
        local namespace = claim(value)
        if namespace then extras[#extras + 1] = namespace end
    end
    block.namespaces = #extras > 0 and extras or nil

    local config: Config? = type(data.config) == "table" and data.config or nil
    if data.namespace ~= nil or data.namespaces ~= nil or declaration.filter then
        local merged: Config = {}
        for key, value in pairs(config or {}) do merged[key] = value end
        local namespaces: {string} = {}
        if primary then namespaces[1] = primary end
        for _, namespace in ipairs(extras) do namespaces[#namespaces + 1] = namespace end
        merged.namespaces = namespaces
        config = merged
    end
    block.config = config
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

local function visible_block(data: unknown): boolean
    -- Malformed declarations still receive the catalog's normal diagnostics.
    if type(data) ~= "table" or data.access == nil then return true end
    local access = data.access
    return type(access) == "string" and access ~= "" and security.can("access", access)
end

-- Resolve block declarations from one registry snapshot.
function M.declared(visible_ns: {[string]: boolean}?): ({Block}?, error?, Diagnostics?)
    local snapshot, snapshot_err = registry.snapshot()
    if snapshot_err then return nil, snapshot_err end
    local entries, err = snapshot:find({ [".kind"] = "registry.entry", ["meta.type"] = M.BLOCK_TYPE })
    if err then return nil, err end

    local diagnostics: Diagnostics = {}
    local out: {Block} = {}
    local declarations: {[Block]: Declaration} = {}
    for _, entry in ipairs(entries) do
        local data = entry.data
        if visible_block(data) then
            local key = type(data) == "table" and text(data.key) or nil
            local title = type(data) == "table" and text(data.title) or nil
            local filter, invalid = selector(data)
            if invalid or not key then
                diagnose(diagnostics, entry.id, title or key, invalid or "Settings block requires a key")
            else
                local block: Block = {
                    key = key,
                    title = title or key,
                    icon = text(data.icon),
                    order = tonumber(data.order),
                    group = text(data.group),
                    component_tag = text(data.component_tag),
                    namespace = text(data.namespace),
                }
                out[#out + 1] = block
                declarations[block] = {id = entry.id, data = data, filter = filter}
            end
        end
    end

    M.sort(out)
    local queries: {[string]: Selection} = {}
    local owners: {[string]: Block} = {}
    for _, block in ipairs(out) do
        local primary = block.namespace
        if primary and not owners[primary] then owners[primary] = block end
    end
    for _, block in ipairs(out) do
        local declaration = declarations[block]
        local selected: {string} = {}
        local filter = declaration.filter
        if filter then
            local query, encode_err = canonical_json.encode(filter)
            if encode_err then
                diagnose(diagnostics, declaration.id, block.title, "Select filter could not be encoded", encode_err)
            else
                local query_key = query :: string
                local selection = queries[query_key]
                if not selection then
                    local matches, find_err = snapshot:find(filter)
                    selection = {entries = matches :: {Descriptor}?, err = find_err}
                    queries[query_key] = selection
                end
                if selection.err then
                    diagnose(diagnostics, declaration.id, block.title, "Settings selector could not be read", selection.err)
                else
                    selected = selected_namespaces(selection.entries or {}, visible_ns, declaration, block.title, diagnostics)
                end
            end
        end
        resolve_namespaces(block, declaration, selected, owners, diagnostics)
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
        if a.title ~= b.title then return a.title < b.title end
        return a.key < b.key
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
