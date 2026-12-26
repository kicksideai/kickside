-- Generic channel-responder automation type: "when a message lands in this
-- channel, run this agent as me". Provider-neutral -- every provider's responder
-- binding (Discord, Slack, ...) points install/delete here; the binding only adds
-- provider-specific meta (icon, provider, inputs schema). The
-- automation ENGINE freezes the installer's execution identity onto the row;
-- kickside.channel:receive reads it back via runtime_reader at the execution
-- boundary. Receive routes using the connection and channel IDs in state.
local automations_lib = require("automations_lib")
local owner_gc = require("owner_gc")
local component = require("component")
local ctx = require("ctx")
local contract = require("contract")
local security = require("security")
local consts = require("channel_consts")
local responder_health = require("responder_health")

local function construct(dependencies: any): any
local M = {}

type Map = { [string]: any }

-- The shared conversation runtime's teardown step. Registered as this responder's
-- install rollback so uninstall (explicit or cascaded from a connection/user
-- deletion) drops the conversation session it owns.
local CLEANUP_TARGET = "kickside.channel:cleanup_conversation"
local THREADS_CONTRACT = "kickside.core:threads"
local RESPONDER_IMPL = "kickside.channel.responder:channel_responder"
local STATUS_CHANGED = "kickside.channel.responder.events:status.changed"

-- Per-responder conversation instruction the channel runtime applies at session
-- start. Configurable per responder (form field pending); this is the default when
-- an install omits one, so the transport no longer hardcodes it. Provider-neutral.
local DEFAULT_SYSTEM_PROMPT = "You are responding in a channel. Keep responses concise and direct. No emojis. If you need external information, use available capabilities or tools before answering."

type ResponderState = {
    connection_id: string,
    kind: string,
    channel_id: string,
    channel_name: string,
    agent_id: string,
    agent_name: string,
    title: string,
    paused: boolean,
    traits: { string },
    trait_contexts: Map,
    context: string,
    response_policy: Map,
    session_policy: Map,
    system_prompt: string,
}

local MAX_TRAITS = 40
local DEFAULT_LAZY_WAIT_SECONDS = 8
local DEFAULT_ASSESSOR_MODEL = "class:fast"
local DEFAULT_SESSION_IDLE_SECONDS = consts.DEFAULT_SESSION_IDLE_SECONDS
local DEFAULT_RUNTIME_IDLE_SECONDS = consts.DEFAULT_RUNTIME_IDLE_SECONDS

local trim = require("text_trim").trim

local function component_id(args: any): (string?, string?)
    local from_args = type(args) == "table" and (args :: Map).component_id or nil
    if type(from_args) == "string" and trim(from_args) ~= "" then return trim(from_args), nil end
    local id = ctx.get("component_id")
    if type(id) == "string" and trim(id) ~= "" then return trim(id), nil end
    return nil, "component_id not in scope"
end

-- Dedup a list of trait ids, dropping blanks, capped so a runaway input can't bloat
-- the row. Mirrors the agent invoke endpoint's trait handling.
local function string_list(value: any): { string }
    local out: { string } = {}
    local seen: { [string]: boolean } = {}
    if type(value) ~= "table" then return out end
    for _, v in ipairs(value :: { any }) do
        local id = trim(v)
        if id ~= "" and not seen[id] then
            seen[id] = true
            out[#out + 1] = id
            if #out >= MAX_TRAITS then break end
        end
    end
    return out
end

-- Per-trait context map, keeping only entries whose key is a selected trait and
-- whose value is an object (the trait's web_component config).
local function copy_contexts(value: any, selected: { string }): Map
    local out: Map = {}
    if type(value) ~= "table" then return out end
    local allowed: { [string]: boolean } = {}
    for _, id in ipairs(selected) do allowed[id] = true end
    for id, ctx in pairs(value :: Map) do
        if type(id) == "string" and allowed[id] and type(ctx) == "table" then out[id] = ctx end
    end
    return out
end

local function normalize_response_policy(value: any): (Map?, string?)
    if value ~= nil and type(value) ~= "table" then return nil, "response_policy must be an object" end
    local raw = value or {}
    local mode = raw.mode
    if mode == nil then mode = "immediate" end
    if mode ~= "lazy" and mode ~= "immediate" then return nil, "response_policy mode must be immediate or lazy" end
    local out: Map = { mode = mode }
    if mode == "lazy" then
        local wait = raw.wait_seconds
        if wait == nil then wait = DEFAULT_LAZY_WAIT_SECONDS end
        if type(wait) ~= "number" or wait ~= math.floor(wait) or wait < 1 or wait > 120 then
            return nil, "response_policy wait_seconds must be an integer from 1 to 120"
        end
        out.wait_seconds = wait
        out.prompt = trim(raw.prompt)
        local model = trim(raw.assessor_model)
        out.assessor_model = model ~= "" and model or DEFAULT_ASSESSOR_MODEL
    end
    return out
end

function M.session_policy(value: any): (Map?, string?)
    if value ~= nil and type(value) ~= "table" then return nil, "session_policy must be an object" end
    local raw = value or {}
    if raw.rotate_after_idle ~= nil and type(raw.rotate_after_idle) ~= "boolean" then
        return nil, "session_policy rotate_after_idle must be a boolean"
    end
    local out: Map = { rotate_after_idle = raw.rotate_after_idle ~= false }
    for field, range in pairs({ idle_seconds = { 60, 2592000, DEFAULT_SESSION_IDLE_SECONDS },
        runtime_idle_seconds = { 60, 86400, DEFAULT_RUNTIME_IDLE_SECONDS } }) do
        local duration = raw[field]
        if duration == nil then duration = range[3] end
        if type(duration) ~= "number" or duration ~= math.floor(duration) or duration < range[1] or duration > range[2] then
            return nil, "session_policy " .. field .. " must be an integer from " .. tostring(range[1]) .. " to " .. tostring(range[2])
        end
        out[field] = duration
    end
    if out.rotate_after_idle == false then out.idle_seconds = nil end
    return out
end

local function normalize_input(input: any): (ResponderState?, Map?, string?)
    if type(input) ~= "table" then return nil, nil, "input must be an object" end
    local i = input :: Map
    local connection_id = trim(i.connection_id)
    if connection_id == "" then return nil, nil, "connection_id is required" end
    local agent_id = trim(i.agent_id)
    if agent_id == "" then return nil, nil, "agent_id is required" end
    local kind = trim(i.target)
    if kind ~= "channel" then return nil, nil, "target must be channel" end
    local channel_id = trim(i.channel_id)
    if channel_id == "" then return nil, nil, "channel_id is required for a channel responder" end

    -- Display-only names captured from the install pickers; routing still keys on
    -- the ids. Empty optional display names render as ids.
    local channel_name = trim(i.channel_name)
    local agent_name = trim(i.agent_name)

    local title = trim(i.title)
    if title == "" then
        title = (channel_name ~= "" and channel_name or ("Channel " .. channel_id)) .. " responder"
    end

    local traits = string_list(i.traits)
    local trait_contexts = copy_contexts(i.trait_contexts, traits)
    local context = trim(i.context)
    local response_policy, response_err = normalize_response_policy(i.response_policy)
    if response_err then return nil, nil, response_err end
    local session_policy, session_err = M.session_policy(i.session_policy)
    if session_err then return nil, nil, session_err end
    local system_prompt = trim(i.system_prompt)
    if system_prompt == "" then system_prompt = DEFAULT_SYSTEM_PROMPT end

    local state: ResponderState = {
        connection_id = connection_id,
        kind = kind,
        channel_id = channel_id,
        channel_name = channel_name,
        agent_id = agent_id,
        agent_name = agent_name,
        title = title,
        paused = false,
        traits = traits,
        trait_contexts = trait_contexts,
        context = context,
        response_policy = response_policy,
        session_policy = session_policy,
        system_prompt = system_prompt,
    }
    -- connection_id/channel_id are promoted to public_state so the engine writes them
    -- into indexed component meta; kickside.channel:receive resolves the responder by a
    -- single with_meta lookup instead of scanning every installed automation.
    local public_state: Map = {
        status = "active",
        channel = channel_name ~= "" and channel_name or channel_id,
        agent = agent_name ~= "" and agent_name or agent_id,
        trait_count = tostring(#traits),
        connection_id = connection_id,
        channel_id = channel_id,
    }
    return state, public_state, nil
end

local function public_state_for(state: ResponderState): Map
    return {
        status = state.paused and "paused" or "active",
        channel = state.channel_name ~= "" and state.channel_name or state.channel_id,
        agent = state.agent_name ~= "" and state.agent_name or state.agent_id,
        trait_count = tostring(#state.traits),
        connection_id = state.connection_id,
        channel_id = state.channel_id,
    }
end

local function metadata_for(state: ResponderState): Map
    return {
        title = state.title,
        comment = "Replies in " .. (state.channel_name ~= "" and state.channel_name or state.channel_id)
            .. " as " .. (state.agent_name ~= "" and state.agent_name or state.agent_id),
    }
end

-- Resolve a connection component's provider from its meta. Captured at install so
-- the cleanup rollback works even after the connection itself is deleted.
local function provider_of(connection_id: string): (string?, any?)
    local rows, read_err = component.list_system({ component_ids = { connection_id }, include = { meta = true } })
    if read_err then return nil, read_err end
    if type(rows) == "table" and (rows :: { any })[1] then
        local meta = ((rows :: { any })[1] :: any).meta
        if type(meta) == "table" then return trim((meta :: any).provider) end
    end
    return ""
end

-- existing_responder returns the display name of a responder already covering this
-- (connection, channel), or "" when none does. The same indexed meta lookup routing
-- uses, so a duplicate is rejected at install rather than racing at receive.
local function existing_responder(connection_id: string, channel_id: string): (string?, any?)
    local rows, read_err = component.list_system({
        impl_ids = { RESPONDER_IMPL },
        meta = { connection_id = connection_id, channel_id = channel_id },
        include = { meta = true },
    })
    if read_err then return nil, read_err end
    if type(rows) ~= "table" or (rows :: { any })[1] == nil then return "" end
    local meta = ((rows :: { any })[1] :: any).meta
    local name = type(meta) == "table" and trim((meta :: any).title) or ""
    if name ~= "" then return name end
    return trim(((rows :: { any })[1] :: any).component_id)
end

-- install(input) -> ({ state, public_state, metadata, rollback }, nil) | (nil, err).
-- state is provider routing only; the engine adds the frozen execution identity. The
-- rollback chain carries one step -- delete the conversation session this responder owns
-- -- so uninstall (or a cascaded connection/user deletion) leaves no orphan session.
function M.install(input: any): (any, any)
    local state, public_state, input_err = normalize_input(input)
    if input_err then return nil, input_err end
    local s = state :: ResponderState

    -- One responder per (connection, channel): a second silently races routing (first
    -- by list order wins). Reject here, naming the incumbent. The component row for THIS
    -- responder is registered only after install returns, so it cannot match itself; two
    -- concurrent installs still race the check, an accepted small window.
    local incumbent, incumbent_err = existing_responder(s.connection_id, s.channel_id)
    if incumbent_err then return nil, incumbent_err end
    if incumbent ~= "" then
        return nil, errors.new({
            message = "channel " .. s.channel_id .. " is already covered by responder '" .. incumbent .. "'",
            kind = errors.CONFLICT,
            retryable = false,
        })
    end

    -- The channel runtime routes inbound messages to the responder itself; its
    -- main drive acquires from no source (A22), so it holds no slot.
    local result: Map = {
        source = { source_kind = "none" },
        state = s,
        public_state = public_state,
        metadata = metadata_for(s),
    }
    -- Resolve the connection's provider now, while it still exists, so the cleanup
    -- rollback works even after the connection is deleted. Fail closed: a responder
    -- with no resolvable provider has no teardown and would orphan its session.
    local provider, provider_err = provider_of(s.connection_id)
    if provider_err then return nil, provider_err end
    if provider == "" then
        return nil, errors.new({
            message = "connection " .. s.connection_id .. " has no provider; cannot install",
            kind = errors.INVALID,
            retryable = false,
        })
    end
    local connection, open_err = component.open(s.connection_id, component.ACCESS.READ, "kickside.connection:connection")
    if open_err or not connection then return nil, open_err end
    local validation, validation_err = connection:test_connection({ resource_id = s.channel_id })
    if validation_err then return nil, validation_err end
    if not validation or validation.success ~= true then
        return nil, errors.new({ message = tostring(validation and validation.error or "Connection validation returns no result"),
            kind = errors.INVALID, retryable = false,
            details = { reason = validation and validation.reason or "connection_validation_failed" } })
    end
    local warning = type(validation.warnings) == "table" and validation.warnings[1] or nil
    if type(warning) == "table" and type(warning.reason) == "string" then
        for k, v in pairs(responder_health.fields(warning.reason, warning.message, "warning")) do
            result.metadata[k] = v
        end
    end
    result.rollback = {
        { target = CLEANUP_TARGET, args = { provider = provider, external_id = s.channel_id } },
    }
    return result, nil
end

function M.delete(args: any): any
    local id = ctx.get("component_id")
    local rollback = ctx.get("_rollback")
    local result, err = owner_gc.delete(id, rollback, type(args) == "table" and args.options or nil)
    if err then return {success = false, error = err} end
    return {success = true, replayed = result.replayed, removed = result.removed, discarded = result.discarded}
end

function M.status(args: any): (any, any)
    local id, id_err = component_id(args)
    if not id then return nil, id_err end
    local state, err = automations_lib.read_public_state(id)
    if err then return nil, err end
    return state or {}, nil
end

function M.read_config(args: any): (any, any)
    local id, id_err = component_id(args)
    if not id then return nil, id_err end
    local state, err = automations_lib.read_state(id)
    if err then return nil, err end
    local public_state, public_err = automations_lib.read_public_state(id)
    if public_err then return nil, public_err end
    return { success = true, state = state or {}, public_state = public_state or {} }, nil
end

function M.configure(args: any): (any, any)
    local id, id_err = component_id(args)
    if not id then return nil, id_err end

    local current, read_err = automations_lib.read_state(id)
    if read_err then return nil, read_err end
    if type(current) ~= "table" then return nil, "responder state is missing" end
    local cur = current :: Map
    local input = type(args) == "table" and ((args :: Map).input or args) or {}
    if type(input) ~= "table" then return nil, "input must be an object" end
    local i = input :: Map

    -- The source channel owns rollback cleanup. Editing it is a resource move, not
    -- a state patch, so the manage action keeps routing fixed and edits behavior.
    local merged: Map = {}
    for k, v in pairs(i) do merged[k] = v end
    merged.connection_id = cur.connection_id
    merged.channel_id = cur.channel_id
    merged.channel_name = cur.channel_name
    merged.kind = "channel"
    merged.target = "channel"

    local state, _, input_err = normalize_input(merged)
    if input_err then return nil, input_err end
    local s = state :: ResponderState
    s.paused = cur.paused == true

    local public_state = public_state_for(s)
    local meta = metadata_for(s)
    for k, v in pairs(public_state) do meta[k] = v end
    local _, update_err = automations_lib.patch_state(id, s, { public_meta = meta })
    if update_err then return nil, update_err end

    return { success = true, state = s, public_state = public_state }, nil
end

local function emit_event(component_id: string, etype: string, body: Map): string?
    local actor = security.actor()
    if not actor then return "security actor is required to emit responder event" end
    local scope = security.scope()
    if not scope then return "security scope is required to emit responder event" end

    local def, gerr = contract.get(THREADS_CONTRACT)
    if gerr or not def then return "threads contract unavailable: " .. tostring(gerr) end
    local inst, oerr = (def :: any):with_actor(actor):with_scope(scope):open()
    if oerr or not inst then return "threads open failed: " .. tostring(oerr) end
    local _, err = inst:emit({
        component_id = component_id,
        type = etype,
        body = body,
        impl_id = RESPONDER_IMPL,
        thread_class = consts.RESPONDER_THREAD_CLASS,
    })
    if err then return tostring(err) end
    return nil
end
local selected_emit_event = dependencies.emit_event or emit_event

local function set_paused(args: any, paused: boolean): (any, any)
    local id, id_err = component_id(args)
    if not id then return nil, id_err end

    local _, private_err = automations_lib.patch_state(id, { paused = paused })
    if private_err then return nil, private_err end

    local status = paused and "paused" or "active"
    local emit_err = selected_emit_event(id, STATUS_CHANGED, { paused = paused, status = status })
    if emit_err then return nil, emit_err end

    return { success = true, status = status, paused = paused }, nil
end

function M.pause(args: any): (any, any)
    return set_paused(args, true)
end

function M.resume(args: any): (any, any)
    return set_paused(args, false)
end

M.new = construct
return M
end

return construct({})
