local json = require("json")
local component_registry = require("component_registry")
local page_registry = require("page_registry")
local bundled_meta = require("bundled_meta")

-- The live catalog appended to the Artifacts capability prompt. Each approved
-- component tag is listed with a one-line description and its props (name,
-- type, meaning) and a tiny example call, read from the same projected
-- metadata CreateArtifact validates props against, so the model can use a
-- component correctly. Component and page packages stay identifier-only.
-- Text comes from installed modules' declarations and is bounded per line and
-- in total.

local MAX_ITEMS = 50
local MAX_PROMPT_BYTES = 12000
local MAX_DESCRIPTION_BYTES = 160
local MAX_PROP_BYTES = 120
local MAX_PROPS = 6

local function safe_id(value)
    return type(value) == "string"
        and #value > 0
        and #value <= 160
        and value:match("^[%w%._:/%-]+$") ~= nil
end

local function safe_tag(value)
    return type(value) == "string"
        and #value <= 120
        and value:match("^[a-z][a-z0-9]*%-[a-z0-9%-]+$") ~= nil
end

local function sorted_unique(values)
    local seen = {}
    local result = {}
    for _, value in ipairs(values) do
        if not seen[value] then
            seen[value] = true
            table.insert(result, value)
        end
    end
    table.sort(result)
    return result
end

local function append_bounded(lines, values)
    local count = 0
    local bytes = #table.concat(lines, "\n")
    for _, value in ipairs(values) do
        if count >= MAX_ITEMS or bytes + #value + 1 > MAX_PROMPT_BYTES then break end
        table.insert(lines, value)
        bytes = bytes + #value + 1
        count = count + 1
    end
    if #values > count then
        table.insert(lines, "(catalog truncated; use only identifiers shown above)")
    elseif count == 0 then
        table.insert(lines, "(none registered)")
    end
end

-- One line of declared text: whitespace collapsed, backticks dropped, cut to `limit` bytes.
local function plain(value, limit)
    if type(value) ~= "string" then return nil end
    local text = value:gsub("[%c%s]+", " "):gsub("`", ""):match("^%s*(.-)%s*$")
    if text == "" then return nil end
    if #text <= limit then return text end
    local kept = {}
    local bytes = 3
    for character in text:gmatch("[\1-\127\194-\244][\128-\191]*") do
        if bytes + #character > limit then break end
        kept[#kept + 1] = character
        bytes = bytes + #character
    end
    return table.concat(kept) .. "..."
end

local function sorted_keys(map)
    local keys = {}
    for key in pairs(map) do
        if type(key) == "string" and key:match("^[A-Za-z_][A-Za-z0-9_.:%-]*$") then table.insert(keys, key) end
    end
    table.sort(keys)
    return keys
end

local EXAMPLE_VALUES = { string = "...", number = 1, integer = 1, boolean = true }

-- The catalog entry of an auto-registered tag: description, props and a tiny example.
local function describe_tag(component)
    local meta, meta_err = bundled_meta.fetch_for_component(component)
    if meta_err then return nil, meta_err end
    local projected, project_err = bundled_meta.project_component_response(meta, component, component_registry.resolve_base_url(component))
    if project_err then return nil, project_err end
    local wippy = type(projected) == "table" and projected.wippy or {}
    local schema = type(wippy.props) == "table" and wippy.props or {}
    local properties = type(schema.properties) == "table" and schema.properties or {}

    local summary = plain(component.description, MAX_DESCRIPTION_BYTES) or plain(component.title, MAX_DESCRIPTION_BYTES)
        or plain(projected and projected.description, MAX_DESCRIPTION_BYTES)
    local line = "- tag_name=`" .. component.tag_name .. "`" .. (summary and (": " .. summary) or "")
    local props, example = {}, {}
    for _, name in ipairs(sorted_keys(properties)) do
        if #props >= MAX_PROPS then break end
        local property = type(properties[name]) == "table" and properties[name] or {}
        local kind = type(property.type) == "string" and property.type or "any"
        local meaning = plain(property.description, MAX_PROP_BYTES)
        table.insert(props, "`" .. name .. "` (" .. kind .. ")" .. (meaning and (" " .. meaning) or ""))
        if next(example) == nil and EXAMPLE_VALUES[kind] ~= nil then example[name] = EXAMPLE_VALUES[kind] end
    end
    if #props > 0 then
        line = line .. "\n  props: " .. table.concat(props, "; ")
        local encoded = json.encode({ tag_name = component.tag_name, props = example })
        if encoded then line = line .. "\n  example: `" .. encoded .. "`" end
    else
        line = line .. "\n  props: none"
    end
    return line, nil
end

local function execute(_base_prompt: string?, _ctx: any?): any
    local components, component_err = component_registry.find_all()
    if component_err then return nil, component_err end
    if not components then return nil, "component catalog did not return entries" end

    local tag_lines = {}
    local component_lines = {}
    for _, component in ipairs(components) do
        if component.announced and not component.secure and safe_id(component.id) then
            local tag_name = component.tag_name
            if safe_tag(tag_name) then
                if component.auto_register then
                    local line, describe_err = describe_tag(component)
                    if describe_err then return nil, describe_err end
                    table.insert(tag_lines, line)
                else
                    table.insert(component_lines, "- resource_kind=`component`, resource_id=`" .. component.id .. "`, tag=`" .. tag_name .. "`")
                end
            end
        end
    end

    local page_lines = {}
    local pages, page_err = page_registry.find_all()
    if page_err then return nil, page_err end
    if not pages then return nil, "page catalog did not return entries" end
    for _, page in ipairs(pages) do
        if page.announced and page.kind == "component" and not page.secure and safe_id(page.id) then
            table.insert(page_lines, "- resource_kind=`page`, resource_id=`" .. page.id .. "`")
        end
    end

    local lines = {
        "## Approved artifact resources",
        "",
        "CreateArtifact is the only artifact-authoring path. Never fabricate component or artifact tags. When a successful CreateArtifact call supplies a system-generated artifact tag instruction, copy that exact tag into the reply.",
        "Only use tag names and resource IDs listed below, with only the props listed for them. Package JSON is constructed and validated by the tool; never supply package JSON yourself.",
        "Component and page packages do not render in a chat protected by tool approval; use an approved component tag, Markdown, a chart or HTML there.",
        "",
        "### Component tags",
    }
    append_bounded(lines, sorted_unique(tag_lines))
    table.insert(lines, "")
    table.insert(lines, "### Component packages")
    append_bounded(lines, sorted_unique(component_lines))
    table.insert(lines, "")
    table.insert(lines, "### Page packages")
    append_bounded(lines, sorted_unique(page_lines))

    return { prompt = table.concat(lines, "\n") }
end

return { execute = execute }
