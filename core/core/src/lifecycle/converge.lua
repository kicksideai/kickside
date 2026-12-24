-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- converge: the one convergence path of the system lifecycle. The resident
-- boot process and the migrations_applied entry both run it. Passes are
-- serialized under a registered name, so a second caller waits for the
-- running pass.

local process = require("process")
local time = require("time")
local security = require("security")
local provision = require("provision")
local autoinit = require("autoinit")
local canonical_json = require("canonical_json")
local logger = require("logger"):named("kickside.lifecycle")
local consts = require("lifecycle_consts")
local error_envelope = require("error_envelope")
local proc_supervisor = require("proc_supervisor")

local M = {}

local EXCLUSION_NAME = "kickside.core.lifecycle:convergence"
local EXCLUSION_POLL = "25ms"
local RAFT_READY_POLL = "100ms"
local RAFT_READY_MAX_ATTEMPTS = 150

local function is_transient_raft_error(err: error): boolean
    if errors.is(err, errors.UNAVAILABLE) or errors.is(err, errors.TIMEOUT) then
        return true
    end
    return err:retryable() == true
end

function M.response_error(field: string): error
    return errors.new({kind = errors.INTERNAL, retryable = false, message = "lifecycle boot response is invalid",
        details = {code = "lifecycle_boot_response", field = field}})
end

local function run_page(actor: any, scope: any, continuation: table?): (table?, error?)
    local summary, err = provision.converge(actor, scope, continuation)
    if type(summary) ~= "table" then return nil, err or M.response_error("converge") end
    local skipped = type(summary.skipped) == "table" and #(summary.skipped :: { any }) or 0
    local deferred = tonumber(summary.deferred) or 0
    if (tonumber(summary.healed) or 0) > 0 or skipped > 0 or deferred > 0 then
        logger:info("declared-thread convergence", {checked = summary.checked, healed = summary.healed, deferred = deferred, skipped = skipped})
        for _, entry in ipairs((summary.skipped :: { any }) or {}) do
            local details = (entry.error or {}).details or {}
            logger:error("declared thread not convergeable", {
                component_id = entry.component_id, impl_id = entry.impl_id, reason = entry.reason,
                code = details.code, thread_id = details.thread_id, projection_id = details.projection_id,
                projection_kind = details.projection_kind, projection_key = details.projection_key,
                cursor_key = details.cursor_key,
            })
        end
    end
    return summary.continuation, err
end

function M.report(err: error)
    logger:error("system lifecycle convergence failed", {reason = tostring(err), error_native = error_envelope.encode(err)})
end

local function run_state(): (integer?, error?, table?)
    local actor = security.new_actor(consts.SYSTEM_ACTOR, {
        system = true,
        groups = { "system", "lifecycle" },
    })
    if not actor then
        return nil, M.response_error("actor"), nil
    end

    local scope, scope_err = security.named_scope(consts.SYSTEM_SCOPE)
    if scope_err then return nil, errors.wrap(scope_err, "system lifecycle scope unavailable"), nil end
    if not scope then return nil, M.response_error("scope"), nil end

    local ids, err = provision.ensure_system(actor, scope)
    if err then
        return nil, err, nil
    end

    if type(ids) ~= "table" then return nil, M.response_error("provision"), nil end
    logger:info("system lifecycle provisioned", { count = #ids })

    local continuation, converge_err = run_page(actor, scope)
    if converge_err then return #ids, converge_err, nil end
    return #ids, nil, continuation and {actor = actor, scope = scope, continuation = continuation} or nil
end


-- Runs fn while holding the convergence name; waits while another process holds it
-- or while Raft is completing initial leader election during concurrent cold boot.
local function exclusive(fn: any): (any, any, any)
    local raft_attempts = 0
    while true do
        local claimed, owner, claim_err = proc_supervisor.claim_or_owner(EXCLUSION_NAME, {process = process})
        if claim_err then
            if is_transient_raft_error(claim_err) and raft_attempts < RAFT_READY_MAX_ATTEMPTS then
                raft_attempts = raft_attempts + 1
                time.sleep(RAFT_READY_POLL)
            else
                return nil, claim_err, nil
            end
        elseif claimed then
            break
        else
            time.sleep(EXCLUSION_POLL)
        end
    end
    local a, b, c = fn()
    process.registry.unregister(EXCLUSION_NAME, process.registry.CONSISTENT)
    return a, b, c
end

local function sort_by_impl_id(left: { [string]: any }, right: { [string]: any }): boolean
    return tostring(left.impl_id or "") < tostring(right.impl_id or "")
end

-- Computes a deterministic hash over every registry declaration that affects
-- system provisioning or declared-thread convergence. Used by the resident boot
-- loop to detect hot-installed or updated modules on registry.commit without
-- running convergence for unrelated commits (scopes, settings, agents, ...).
function M.declaration_signature(): (string?, error?)
    local system: { { [string]: any } } = {}
    for _, decl in ipairs(autoinit.declarations()) do
        if decl.scope == autoinit.SCOPE.SYSTEM then
            system[#system + 1] = {
                impl_id = decl.impl_id,
                class = decl.class,
                title = decl.title,
                icon = decl.icon,
                retention = decl.retention,
                grants = decl.grants,
                projections = decl.projections,
            }
        end
    end
    table.sort(system, sort_by_impl_id)

    local kinds: { { [string]: any } } = {}
    for _, kind in ipairs(autoinit.declared_kinds()) do
        kinds[#kinds + 1] = {
            impl_id = kind.impl_id,
            component_impl_id = kind.component_impl_id,
            class = kind.class,
            projections = kind.projections,
        }
    end
    table.sort(kinds, sort_by_impl_id)

    return canonical_json.hash({ system = system, kinds = kinds })
end

-- Provisions the system components and converges the first page: (count, error, pending).
function M.state(): (integer?, error?, table?)
    return exclusive(run_state)
end

-- Converges one further page of a pending convergence: (continuation, error).
function M.page(actor: any, scope: any, continuation: table?): (table?, error?)
    local next_page, err = exclusive(function() return run_page(actor, scope, continuation) end)
    return next_page, err
end

-- Runs a whole convergence to its last page: (count, error). The count is nil
-- when provisioning failed. A failed page is reported and ends the run.
function M.run(): (integer?, error?)
    local count, err, pending = M.state()
    while not err and pending do
        local continuation, page_err = M.page(pending.actor, pending.scope, pending.continuation)
        err = page_err
        if continuation then pending.continuation = continuation else pending = nil end
    end
    if err then M.report(err) end
    return count, err
end

return M
