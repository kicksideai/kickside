-- Declaration validation of the automation engine: install-result shape,
-- rollback chains and the declared main source. Declared
-- schemas (public state, install input) are validated by engine_schema.
-- Pure: no store or registry access.

local automation_types = require("types")
local errors = require("errors")
local drive = require("drive")

local P = {}

type Map = { [string]: any }

-- The cadence types a declared schedule may name (CONTRACTS §19 cadence).
local CADENCE_TYPES: { [string]: boolean } = { interval = true, cron = true, once = true, ticker = true }

-- The main drive's source an install declares (A22): event (a source thread's
-- events, woken through the thread's wake key), collection (a pulled port),
-- timer, or none (no acquisition, so no slot).
local SOURCE_FIELDS: { [string]: { [string]: boolean } } = {
    event = { source_kind = true, source_ref = true, source_thread_id = true, wake_key = true, event_type = true, start = true,
        round = true, delivery = true },
    collection = { source_kind = true, source_ref = true, config = true, schedule = true, round = true, delivery = true,
        reconcile = true, scope_identity = true },
    timer = { source_kind = true, source_ref = true, schedule = true, round = true, delivery = true },
    manual = { source_kind = true, round = true, delivery = true },
    none = { source_kind = true },
}

local UUID_PATTERN = "^%x%x%x%x%x%x%x%x%-%x%x%x%x%-%x%x%x%x%-%x%x%x%x%-%x%x%x%x%x%x%x%x%x%x%x%x$"

local function source_error(message: string): any
    return errors.new({ message = "automation install result `source` " .. message, kind = errors.INVALID, retryable = false })
end

local function nonempty(value: any): boolean
    return type(value) == "string" and value ~= ""
end

-- validate_source checks the declared main source { source_kind, source_ref?,
-- source_thread_id?, wake_key?, event_type?, config?, schedule?, round?,
-- delivery?, reconcile?, scope_identity? } (round and delivery override the drive policy, §8;
-- a collection's reconcile = { pull_keys } adds its reconcile drive, A33; a
-- reconfigure omits pull_keys to keep the installed listing): each kind
-- names exactly its fields; an event source names its port, source thread and
-- start (A27: all or new; its wake key, when given, is the thread's); a collection names its port,
-- its pull config and its poll schedule; a timer names its schedule.
local function validate_source(raw: any, reconfigure: boolean?): any
    if type(raw) ~= "table" then return source_error("is required: { source_kind = event|collection|timer|manual|none, ... }") end
    local source = raw :: Map
    local allowed = SOURCE_FIELDS[tostring(source.source_kind)]
    if not allowed then return source_error("source_kind must be event, collection, timer, manual or none") end
    for field, _ in pairs(source) do
        if not allowed[field] then
            return source_error("field " .. tostring(field) .. " does not belong to a " .. tostring(source.source_kind) .. " source")
        end
    end
    if source.source_ref ~= nil and not nonempty(source.source_ref) then return source_error("source_ref must be a non-empty string") end
    if source.source_kind == "event" or source.source_kind == "collection" then
        if not nonempty(source.source_ref) then return source_error("of kind " .. tostring(source.source_kind) .. " requires source_ref") end
    end
    if source.source_kind == "collection" or source.source_kind == "timer" then
        local cadence = source.schedule
        if type(cadence) ~= "table" or not CADENCE_TYPES[tostring((cadence :: Map).type)]
            or not nonempty((cadence :: Map).expression) then
            return source_error("of kind " .. tostring(source.source_kind)
                .. " requires schedule = { type = interval|cron|once|ticker, expression }")
        end
    end
    if source.config ~= nil and type(source.config) ~= "table" then return source_error("config must be an object") end
    if source.scope_identity ~= nil and not nonempty(source.scope_identity) then
        return source_error("scope_identity must be a non-empty string")
    end
    if source.reconcile ~= nil then
        local reconcile = source.reconcile
        local keeps_installed = reconfigure == true and type(reconcile) == "table" and (reconcile :: Map).pull_keys == nil
        if type(reconcile) ~= "table" or not (keeps_installed or nonempty((reconcile :: Map).pull_keys)) then
            return source_error("reconcile must be { pull_keys } naming the source's key listing")
        end
        for field, _ in pairs(reconcile :: Map) do
            if field ~= "pull_keys" then return source_error("reconcile field " .. tostring(field) .. " is not declarable") end
        end
    end
    if source.round ~= nil and type(source.round) ~= "table" then return source_error("round must be an object of round overrides") end
    if source.delivery ~= nil and type(source.delivery) ~= "table" then return source_error("delivery must be an object of delivery overrides") end
    if source.event_type ~= nil and not nonempty(source.event_type) then return source_error("event_type must be a non-empty string") end
    if source.source_kind == "event" then
        if not nonempty(source.source_thread_id) then return source_error("of kind event requires source_thread_id") end
        if source.start ~= "all" and source.start ~= "new" then
            return source_error("of kind event requires start = all (the thread's history) or new (from its head)")
        end
        if not string.match(source.source_thread_id :: string, UUID_PATTERN) then
            return source_error("source_thread_id must be a thread UUID: " .. tostring(source.source_thread_id))
        end
        if source.wake_key ~= nil and source.wake_key ~= drive.wake_key(source.source_thread_id) then
            return source_error("wake_key must be the source thread's wake key " .. drive.wake_key(source.source_thread_id))
        end
    end
    return nil
end

-- trigger_overrides(trigger) -> round?, delivery?: a Trigger Spec v2's round
-- and delivery overrides of the drive policy (design v5 §8, A36): the poll
-- page size, unresolved item bound and pass bounds, and the per-item retry
-- delay (delivery.retry_after_ms).
local function trigger_overrides(trigger: any): (Map?, Map?)
    local spec = type(trigger) == "table" and (trigger :: Map) or {}
    local poll = type(spec.poll) == "table" and (spec.poll :: Map) or {}
    local round: Map = {}
    if poll.page_size ~= nil then round.page_size = poll.page_size end
    if poll.max_unresolved ~= nil then round.max_unresolved = poll.max_unresolved end
    if poll.max_pages_per_run ~= nil then round.max_pages = poll.max_pages_per_run end
    if poll.max_items_per_run ~= nil then round.max_items = poll.max_items_per_run end
    local declared = type(spec.delivery) == "table" and (spec.delivery :: Map) or {}
    local delivery: Map = {}
    if declared.retry_after_ms ~= nil then delivery.retry_after_ms = declared.retry_after_ms end
    return next(round) and round or nil, next(delivery) and delivery or nil
end

-- The fields an earlier Trigger Spec v2 carried that the current spec removes,
-- by trigger block. The per-item retry delay an earlier spec held at
-- poll.delivery.retry_after_ms has its current place at
-- delivery.retry_after_ms; the other fields have no current equivalent.
local REMOVED_TRIGGER_FIELDS: { { string } } = {
    { "poll", "continue_after_ms" },
    { "poll", "delivery" },
    { "schedule", "max_retries" },
    { "schedule", "timeout_seconds" },
}

-- upgrade_trigger(trigger) -> upgraded, changes: a stored trigger brought to
-- the current Trigger Spec v2. changes = { removed, retry_after_ms?,
-- superseded_retry_after_ms? }: removed lists the dotted paths it removed,
-- empty when the trigger is already current; retry_after_ms is the legacy
-- poll.delivery delay carried to delivery.retry_after_ms; superseded_retry_after_ms
-- is a legacy delay set aside because delivery.retry_after_ms already declares
-- one. A poll block left without fields is removed with them. The upgraded
-- trigger is a copy; the input stays as given.
local function upgrade_trigger(trigger: any): (any, Map)
    local removed: { string } = {}
    local changes: Map = { removed = removed }
    if type(trigger) ~= "table" then return trigger, changes end
    local out: Map = {}
    for key, value in pairs(trigger :: Map) do out[key] = value end
    local poll = type(out.poll) == "table" and (out.poll :: Map) or {}
    local legacy_delivery = type(poll.delivery) == "table" and (poll.delivery :: Map) or {}
    local legacy_retry = legacy_delivery.retry_after_ms
    for _, field in ipairs(REMOVED_TRIGGER_FIELDS) do
        local block_key, field_key = field[1], field[2]
        local block = out[block_key]
        if type(block) == "table" and (block :: Map)[field_key] ~= nil then
            local next_block: Map = {}
            for key, value in pairs(block :: Map) do
                if key ~= field_key then next_block[key] = value end
            end
            out[block_key] = next_block
            removed[#removed + 1] = "trigger." .. block_key .. "." .. field_key
        end
    end
    if #removed > 0 and type(out.poll) == "table" and next(out.poll :: Map) == nil then out.poll = nil end
    if legacy_retry ~= nil then
        local current = type(out.delivery) == "table" and (out.delivery :: Map) or {}
        if current.retry_after_ms == nil then
            local delivery: Map = {}
            for key, value in pairs(current) do delivery[key] = value end
            delivery.retry_after_ms = legacy_retry
            out.delivery = delivery
            changes.retry_after_ms = legacy_retry
        else
            changes.superseded_retry_after_ms = legacy_retry
        end
    end
    return out, changes
end

local function validate_result(result: any): any
    if type(result) ~= "table" then
        return errors.new({
            message = "automation install body must return a table",
            kind = errors.INTERNAL,
        })
    end
    if type(result.state) ~= "table" then
        return errors.new({
            message = "automation install body must return a `state` table",
            kind = errors.INTERNAL,
        })
    end
    if result.metadata ~= nil and type(result.metadata) ~= "table" then
        return errors.new({
            message = "automation install body `metadata` must be a table when set",
            kind = errors.INTERNAL,
        })
    end
    if result.public_state ~= nil and type(result.public_state) ~= "table" then
        return errors.new({
            message = "automation install body `public_state` must be a table when set",
            kind = errors.INTERNAL,
        })
    end
    -- `created` (optional) lists the public components an install produced as
    -- { kind, id } records, so callers (e.g. the knowledge UI) can act on the
    -- new resource without re-deriving it from opaque state.
    if result.created ~= nil and type(result.created) ~= "table" then
        return errors.new({
            message = "automation install body `created` must be an array when set",
            kind = errors.INTERNAL,
        })
    end
    if type(result.created) == "table" then
        local max_index: integer? = nil
        local count = 0
        for k, v in pairs(result.created :: Map) do
            if type(k) ~= "number" or k < 1 or k ~= math.floor(k) then
                return errors.new({
                    message = "automation install body `created` must be an array",
                    kind = errors.INTERNAL,
                })
            end
            if type(v) ~= "table" then
                return errors.new({
                    message = "automation install body `created` entries must be tables",
                    kind = errors.INTERNAL,
                })
            end
            count = count + 1
            if max_index == nil or k > max_index then max_index = k end
        end
        if max_index ~= nil and max_index ~= count then
            return errors.new({
                message = "automation install body `created` must not contain sparse indexes",
                kind = errors.INTERNAL,
            })
        end
    end
    if result.schedules ~= nil then
        return errors.new({ message = "scheduled methods are removed; declare a timer source", kind = errors.INVALID, retryable = false })
    end
    if result.source ~= nil then
        local source_err = validate_source(result.source)
        if source_err ~= nil then return source_err end
    end
    return nil
end

local function normalize_rollback_chain(raw: any): ({ automation_types.RollbackStep }?, automation_types.ErrorValue?)
    if raw == nil then
        return {}, nil
    end
    if type(raw) ~= "table" then
        return nil, errors.new({
            message = "automation install result `rollback` must be an array when set",
            kind = errors.INTERNAL,
        })
    end

    local out: { automation_types.RollbackStep } = {}
    local max_index: integer? = nil
    local count = 0
    for k, step in pairs(raw :: Map) do
        if type(k) ~= "number" or k < 1 or k ~= math.floor(k) then
            return nil, errors.new({
                message = "automation install result `rollback` must be an array",
                kind = errors.INTERNAL,
            })
        end
        if type(step) ~= "table" then
            return nil, errors.new({
                message = "automation install result `rollback` entries must be tables",
                kind = errors.INTERNAL,
            })
        end
        local s: any = step
        if type(s.target) ~= "string" or s.target == "" then
            return nil, errors.new({
                message = "automation install result `rollback` entries require target",
                kind = errors.INTERNAL,
            })
        end
        if s.args ~= nil and type(s.args) ~= "table" then
            return nil, errors.new({
                message = "automation install result `rollback` entry args must be a table",
                kind = errors.INTERNAL,
            })
        end
        out[k] = {
            target = s.target,
            args = type(s.args) == "table" and (s.args :: Map) or {},
        }
        count = count + 1
        if max_index == nil or k > max_index then max_index = k end
    end
    if max_index ~= nil and max_index ~= count then
        return nil, errors.new({
            message = "automation install result `rollback` must not contain sparse indexes",
            kind = errors.INTERNAL,
        })
    end
    return out, nil
end

-- Rollback targets of the trigger and schedule runtime the drive model
-- replaced. An automation installed under it holds them in its stored rollback
-- chain.
--   * The trigger service's install teardown detached the trigger mode's
--     registration: a poll or timer mode deleted its Cron schedule row, a poll
--     mode also dropped the owner's item ledger rows, and a watch mode removed
--     its trigger projection on the source thread and dropped the item ledger
--     rows.
--   * The schedule deletion removed a Cron schedule row.
-- Cron is retired together with that runtime: its rows run nothing. The
-- automation's owner delete removes its drives with their job slots and
-- retention pins and its item ledger rows, so the poll and timer teardown and
-- the schedule deletion are covered by it and leave the chain. The drive
-- model never reads a watch mode's trigger projection; the rollback upgrade
-- removes it from the source thread, and its teardown step then leaves the
-- chain.
local RETIRED_TRIGGER_TEARDOWN = "kickside.automation.trigger:trigger_service_install_rollback"
local RETIRED_SCHEDULE_DELETE = "kickside.automation.schedule:delete_schedule"
local COVERED_TRIGGER_MODES: { [string]: boolean } = { poll = true, timer = true }

local trimmed = require("text_trim").trim

-- watch_projection(step) -> { thread_id, projection_id }? for a retired
-- watch teardown step whose registration names its trigger projection.
local function watch_projection(step: any): Map?
    if type(step) ~= "table" or (step :: Map).target ~= RETIRED_TRIGGER_TEARDOWN then return nil end
    local args = type((step :: Map).args) == "table" and ((step :: Map).args :: Map) or {}
    if args.mode ~= "watch" then return nil end
    local registration = type(args.registration) == "table" and (args.registration :: Map) or {}
    local thread_id, projection_id = trimmed(registration.thread_id), trimmed(registration.projection_id)
    if thread_id == "" or projection_id == "" then return nil end
    return { thread_id = thread_id, projection_id = projection_id }
end

local function projection_key(projection: Map): string
    return tostring(projection.thread_id) .. "\0" .. tostring(projection.projection_id)
end

-- watch_projections(chain) -> the { thread_id, projection_id } of every
-- trigger projection the chain's watch teardown steps name, which the
-- rollback upgrade removes before the steps leave the chain.
local function watch_projections(chain: any): { Map }
    local out: { Map } = {}
    for _, step in ipairs(type(chain) == "table" and (chain :: { any }) or {}) do
        local projection = watch_projection(step)
        if projection then out[#out + 1] = projection end
    end
    return out
end

-- upgrade_rollback(chain, removed_projections?) -> upgraded, changes: a stored
-- rollback chain brought to the current cleanup targets. removed_projections
-- lists the { thread_id, projection_id } trigger projections confirmed absent
-- from their source threads; a watch teardown step leaves the chain once its
-- projection is among them, or when its registration names none. changes =
-- { removed, retained }: removed lists the targets of the steps it removed,
-- empty when the chain is already current; retained lists { target, mode,
-- thread_id?, projection_id? } for a retired step that stays. The upgraded
-- chain is a copy in the stored order; the input stays as given.
local function upgrade_rollback(chain: any, removed_projections: { Map }?): ({ automation_types.RollbackStep }, Map)
    local absent: { [string]: boolean } = {}
    for _, projection in ipairs(removed_projections or {}) do absent[projection_key(projection)] = true end
    local upgraded: { automation_types.RollbackStep } = {}
    local changes: Map = { removed = {}, retained = {} }
    for _, step in ipairs(type(chain) == "table" and (chain :: { any }) or {}) do
        local target = type(step) == "table" and (step :: Map).target or nil
        local args = type(step) == "table" and type((step :: Map).args) == "table" and ((step :: Map).args :: Map) or {}
        local remove = target == RETIRED_SCHEDULE_DELETE
            or target == RETIRED_TRIGGER_TEARDOWN and COVERED_TRIGGER_MODES[tostring(args.mode)] == true
        local projection = watch_projection(step)
        if target == RETIRED_TRIGGER_TEARDOWN and args.mode == "watch" then
            remove = projection == nil or absent[projection_key(projection :: Map)] == true
        end
        if remove then
            changes.removed[#changes.removed + 1] = target
        else
            if target == RETIRED_TRIGGER_TEARDOWN then
                changes.retained[#changes.retained + 1] = { target = target, mode = args.mode,
                    thread_id = projection and projection.thread_id or nil,
                    projection_id = projection and projection.projection_id or nil }
            end
            upgraded[#upgraded + 1] = step
        end
    end
    return upgraded, changes
end

P.normalize_rollback_chain = normalize_rollback_chain
P.upgrade_rollback = upgrade_rollback
P.watch_projections = watch_projections
P.trigger_overrides = trigger_overrides
P.upgrade_trigger = upgrade_trigger
P.validate_result = validate_result
P.validate_source = validate_source

return P
