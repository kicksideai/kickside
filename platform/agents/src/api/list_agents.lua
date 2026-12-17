local http = require("http")
local security = require("security")
local funcs = require("funcs")
local registry = require("registry")
local contract = require("contract")
local component = require("component")
local agent_types = require("agent_types")
local query_params = require("query_params")
local agent_ref = require("agent_ref")

local function new(dependencies: any?): any
local deps = dependencies or {}
local http = deps.http or http
local security = deps.security or security
local funcs = deps.funcs or funcs
local registry = deps.registry or registry
local contract = deps.contract or contract
local component = deps.component or component

local PACK_TOKEN = "kickside.agents.api:pack_start_token"
local AGENT_RESOLVER_CONTRACT = "wippy.agent:resolver"
local SETTINGS_CONTRACT = "kickside.settings:settings"

local function start_screen_profile(surface: string): (any, any?)
    local def = contract.get(SETTINGS_CONTRACT)
    if not def then return {}, nil end
    local settings, open_err = def:open()
    if open_err or not settings then return nil, open_err or "settings unavailable" end
    local result, err = settings:get({ namespace = "kickside.ui", key = "chat_appearance" })
    -- An older UI module has no declaration for this setting.
    if not err and result and not result.success and result.error == "undeclared setting" then
        return {}, nil
    end
    if err or not result or not result.success then return nil, err or "settings unavailable" end
    local appearance = result.value
    return (type(appearance) == "table" and appearance[surface]) or {}, nil
end
local MAX_PICKER_LIMIT = 100

-- Pack a start token via the isolated pack_start_token function (separate pool),
-- keeping the session token chain out of this handler's import closure.
local function pack_token(agent, model, kind)
    local r, call_err = funcs.call(PACK_TOKEN, { agent = agent, model = model, kind = kind })
    if call_err then return nil, call_err end
    if not r then return nil, "token packing failed" end
    return r.token, r.error
end

local function open_start_resolver(actor)
    local scope = security.scope()
    if not scope then
        return nil, "authorization scope unavailable"
    end
    local def, err = contract.get(AGENT_RESOLVER_CONTRACT)
    if err or not def then
        return nil, err or "agent resolver contract not found"
    end
    local resolver, open_err = (def :: any):with_actor(actor):with_scope(scope):open()
    if open_err or not resolver then
        return nil, open_err or "agent resolver open failed"
    end
    return resolver, nil
end

local function can_start(resolver, agent_id)
    local spec, err = resolver:resolve({ agent_id = agent_id })
    if err then return false, err end
    return spec ~= nil, nil
end

local AGENT_TYPE = "agent.gen1"
local DEFAULT_CLASS = "public"
local DEFAULT_ORDER = 500
local DEFAULT_GROUP = "Agents"
local DEFAULT_KIND = "default"
local USER_AGENT_GROUP = "Custom Agents"

local function as_list(value, fallback)
    if type(value) == "table" then
        return value
    end
    if value == nil or value == "" then
        return { fallback }
    end
    return { value }
end

local function contains(list, expected)
    for _, value in ipairs(list or {}) do
        if value == expected then return true end
    end
    return false
end

local function order_value(value)
    return tonumber(value) or DEFAULT_ORDER
end

local function system_agent_visible(meta, required_class)
    -- Discovery is private-by-default. `meta.public` is the canonical visibility
    -- declaration; class is only a grouping tag and cannot grant visibility.
    if type(meta) ~= "table" or meta.public ~= true or meta.private == true then
        return false
    end
    local classes = as_list(meta.class, DEFAULT_CLASS)
    return contains(classes, required_class or DEFAULT_CLASS)
end

local function enabled_flag(value)
    return value == true or value == 1 or value == "true"
end

local function palette_metadata(meta)
    meta = type(meta) == "table" and meta or {}
    return {
        palette_hidden = enabled_flag(meta.palette_hidden),
        environment = meta.environment,
    }
end

local function handler()
    local res = http.response()
    local req = http.request()
    if not res or not req then
        return
    end

    res:set_content_type(http.CONTENT.JSON)
    res:set_header("Cache-Control", "no-store")

    local actor = security.actor()
    if not actor then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "authentication required" })
        return
    end

    -- Optional ?class=<tag> narrows system agents to a specific surface
    -- (e.g. agent_manager for the agent-management page). User agents are
    -- always merged regardless of this filter.
    local required_class = req:query("class")
    if not required_class or required_class == "" then
        required_class = DEFAULT_CLASS
    end

    -- Selection mode: the shared multi-select resolves chips via ?ids=<refs> and
    -- searches via ?q=&limit=. In either mode we return the same agent shape but
    -- skip start-token packing (a picker never launches a session), so a chip
    -- resolves its real title from the canonical id with no per-agent token cost.
    local ids_param = req:query("ids")
    local want_ids: { [string]: boolean }? = nil
    local wanted_user_ids: { string } = {}
    local wanted_user_seen: { [string]: boolean } = {}
    -- Only chip resolution (?ids=) still names an agent whose deletion has started.
    local resolving_chips = type(ids_param) == "string" and ids_param ~= ""
    if type(ids_param) == "string" and ids_param ~= "" then
        local parsed_want: { [string]: boolean } = {}
        for id in string.gmatch(ids_param, "([^,]+)") do
            local trimmed = agent_ref.trim(id)
            if trimmed ~= "" then
                parsed_want[trimmed] = true
                local user_id = agent_ref.user_component_id(trimmed)
                if user_id and not wanted_user_seen[user_id] then
                    wanted_user_seen[user_id] = true
                    wanted_user_ids[#wanted_user_ids + 1] = user_id
                end
            end
        end
        want_ids = parsed_want
    end
    local q = req:query("q")
    if type(q) == "string" and q ~= "" then q = string.lower(q) else q = nil end
    -- A picker call carries ids (resolve chips), q (search), or limit (browse).
    -- Only the bare, param-less call is the chat host's launch list, which is the
    -- one mode that needs start tokens — pickers never launch a session, so they
    -- skip token packing (and the silent per-agent drop on a pack failure).
    local raw_limit = req:query("limit")
    local has_limit = type(raw_limit) == "string" and raw_limit ~= ""
    local resolve_mode = want_ids ~= nil or q ~= nil or has_limit
    local limit = nil
    if want_ids == nil then
        local parsed_limit, limit_err = query_params.query_int(req, "limit", nil, { min = 1, max = MAX_PICKER_LIMIT })
        if limit_err then
            query_params.bad_request(res, limit_err)
            return
        end
        if parsed_limit ~= nil then
            limit = parsed_limit
        elseif q ~= nil then
            limit = 20
        end
    end

    local function id_wanted(name)
        return want_ids == nil or want_ids[name] == true
    end
    local function q_match(title, comment)
        if q == nil then return true end
        return string.find(string.lower(title or ""), q, 1, true) ~= nil
            or string.find(string.lower(comment or ""), q, 1, true) ~= nil
    end

    local surface = req:query("surface")
    local profile: any = nil
    if surface and surface ~= "" then
        if (surface ~= "sessions" and surface ~= "sidebar") or resolve_mode then
            query_params.bad_request(res, "Invalid chat start surface")
            return
        end
        local profile_err
        profile, profile_err = start_screen_profile(surface)
        if profile_err then
            res:set_status(http.STATUS.SERVICE_UNAVAILABLE)
            res:write_json({ success = false, error = "Chat settings unavailable" })
            return
        end
        if profile.show_agent_picker == false or type(profile.allowed_agents) == "table" then
            local ids = profile.allowed_agents or {}
            if profile.show_agent_picker == false then ids = { profile.default_agent } end
            local allowed: { [string]: boolean } = {}
            for _, id in ipairs(ids) do
                allowed[id] = true
                local user_id = agent_ref.user_component_id(id)
                if user_id then wanted_user_ids[#wanted_user_ids + 1] = user_id end
            end
            want_ids = allowed
        end
    end

    local start_resolver = nil
    if not resolve_mode then
        local resolver, resolver_err = open_start_resolver(actor)
        if not resolver then
            res:set_status(http.STATUS.INTERNAL_ERROR)
            res:write_json({ success = false, error = "Failed to open agent resolver: " .. tostring(resolver_err) })
            return
        end
        start_resolver = resolver
    end

    local entries, err = registry.find({
        [".kind"] = "registry.entry",
        ["meta.type"] = AGENT_TYPE
    })

    if err then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write_json({ success = false, error = err })
        return
    end

    local agents = {}
    for _, entry in ipairs(entries) do
        if not system_agent_visible(entry.meta, required_class) then
            goto continue
        end
        local classes = as_list(entry.meta.class, DEFAULT_CLASS)

        local model = entry.meta.model or (entry.data and entry.data.model)
        local kind = entry.meta.session_kind or DEFAULT_KIND

        local group = entry.meta.group
        if not group or (type(group) == "table" and #group == 0) then
            group = { DEFAULT_GROUP }
        elseif type(group) ~= "table" then
            group = { group }
        end

        local agent = {
            name = entry.id or "",
            title = entry.meta.title or "",
            comment = entry.meta.comment or "",
            group = group,
            order = order_value(entry.meta.order),
            icon = entry.meta.icon or "",
            class = classes,
            model = model,
            source = "system",
            public = true,
        }
        for key, value in pairs(palette_metadata(entry.meta)) do agent[key] = value end

        if not id_wanted(agent.name) or not q_match(agent.title, agent.comment) then
            goto continue
        end

        if not resolve_mode then
            local startable, start_err = can_start(start_resolver, agent.name)
            if not startable then
                goto continue
            end
            local token, token_err = pack_token(entry.id or "", model, kind)
            if not token then
                res:set_status(http.STATUS.INTERNAL_ERROR)
                res:write_json({
                    success = false,
                    error = "Failed to generate start token for " .. (agent.name or "unknown") .. ": " .. (token_err or "unknown error")
                })
                return
            end
            agent.start_token = token
        end

        table.insert(agents, agent)

        ::continue::
    end

    -- Merge user-created agents from the component service
    local service, svc_err = component.get_service()
    if service and not svc_err then
        local user_components = {}
        if want_ids ~= nil then
            if #wanted_user_ids > 0 then
                local rows, _ = component.query({
                    component_ids = wanted_user_ids,
                    impl_ids = { agent_types.USER_AGENT_IMPL },
                    include = { meta = true, access = true },
                    limit = #wanted_user_ids,
                    offset = 0,
                })
                user_components = rows or {}
            end
        else
            local user_result, _ = service:list({
                filters = {
                    impl_ids = { agent_types.USER_AGENT_IMPL },
                },
                pagination = { limit = 100, offset = 0 },
            })
            if user_result and user_result.success then
                user_components = user_result.components or {}
            end
        end

        for _, comp in ipairs(user_components) do
            local component_id = type(comp.component_id) == "string" and comp.component_id or ""
            if component_id == "" or (comp.deleting_at ~= nil and not resolving_chips) then
                goto continue_user_component
            end
            -- Every agent the caller can read lists; meta.public governs
            -- discovery by other subjects, not the caller's own picker.
            local meta = comp.meta or {}
            -- Surface the agent's own model (meta.model, written on create/update).
            -- No silent default: substituting one here would pack a start token for a
            -- different LLM than the agent is configured for. A blank model (corrupt
            -- record) flows through as-is, exactly like the system-agent path above.
            local model = meta.model

            -- The agent's resolvable id matches the session/start-token ref
            -- ("user_agent:<id>"), like a system agent's registry id, so the
            -- chat host resolves a real name instead of the raw ref.
            local name = agent_ref.user(component_id)
            local title = meta.title or "Custom Agent"
            local comment = meta.comment or ""

            if id_wanted(name) and q_match(title, comment) then
                local agent = {
                    name = name,
                    title = title,
                    comment = comment,
                    group = { USER_AGENT_GROUP },
                    order = DEFAULT_ORDER + 100,
                    icon = meta.icon or "tabler:robot",
                    class = { DEFAULT_CLASS },
                    model = model,
                    source = "user",
                    public = true,
                }
                for key, value in pairs(palette_metadata(meta)) do agent[key] = value end
                if resolve_mode then
                    table.insert(agents, agent)
                else
                    local startable, _ = can_start(start_resolver, name)
                    if not startable then
                        goto continue_user_component
                    end
                    local token, _ = pack_token(name, model, DEFAULT_KIND)
                    if token then
                        agent.start_token = token
                        table.insert(agents, agent)
                    end
                end
            end
            ::continue_user_component::
        end
    end

    table.sort(agents, function(a, b)
        -- The user's own agents lead, so a limited picker browse always surfaces
        -- them ahead of the system catalog instead of trimming them off the tail.
        if a.source ~= b.source then
            return a.source == "user"
        end
        if a.order == b.order then
            return (a.title or "") < (b.title or "")
        end
        return a.order < b.order
    end)

    if limit and #agents > limit then
        local trimmed = {}
        for i = 1, limit do trimmed[#trimmed + 1] = agents[i] end
        agents = trimmed
    end

    local groups = {}
    local group_map = {}

    for _, agent in ipairs(agents) do
        for _, group_name in ipairs(agent.group) do
            if not group_map[group_name] then
                group_map[group_name] = {
                    name = group_name,
                    title = group_name,
                    order = DEFAULT_ORDER,
                    agents = {}
                }
                table.insert(groups, group_map[group_name])
            end
            table.insert(group_map[group_name].agents, agent)
        end
    end

    table.sort(groups, function(a, b)
        if a.order == b.order then
            return (a.title or "") < (b.title or "")
        end
        return a.order < b.order
    end)

    res:set_status(http.STATUS.OK)
    local screen = nil
    if profile then
        local default_agent = nil
        for _, agent in ipairs(agents) do
            if agent.name == profile.default_agent then
                default_agent = agent.name
                break
            end
        end
        screen = {
            intro = profile.intro or "default",
            markdown = profile.intro == "markdown" and profile.markdown or "",
            markdown_alignment = profile.markdown_alignment or "left",
            show_message = (profile.show_message == true) or (profile.show_message == nil and surface == "sessions"),
            show_agent_picker = profile.show_agent_picker ~= false,
            default_agent = default_agent,
        }
    end
    res:write_json({
        success = true,
        count = #agents,
        agents = agents,
        grouped = groups,
        chat_screen = screen
    })
end

return {
    handler = handler,
    system_agent_visible = system_agent_visible,
    user_agent_visible = agent_types.component_is_public,
    palette_metadata = palette_metadata,
}
end

local default = new()
default.new = new
return default
