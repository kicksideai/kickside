local ui_types = require("ui_types")
local nav = require("nav")
local error_envelope = require("error_envelope")

local M = {}

local REGISTRY_BINDING = ui_types.CONTRACT.REGISTRY_NAV_PROVIDER_BINDING

type Binding = { id: string, priority: number }
type Failure = { code: string, error: any }
type Attempt = { id: string, future: any?, response: any?, receive_case: any?, failure: Failure?, cancel_error: any?, resolved: boolean?, result: any? }
type Diagnostic = { provider: string, code: string, error: string? }
type Collected = {
    items: { nav.Item },
    categories: { nav.CategorySpec },
    dropped: { [string]: number },
    diagnostics: { Diagnostic },
}

local function by_priority(bindings: { Binding }): { Binding }
    local out: { Binding } = {}
    for _, b in ipairs(bindings) do
        local id = tostring(b.id or "")
        -- port.declared() already reads what the registry binding serves.
        if id ~= REGISTRY_BINDING then out[#out + 1] = { id = id, priority = tonumber(b.priority) or 0 } end
    end
    table.sort(out, function(a: Binding, b: Binding): boolean
        if a.priority ~= b.priority then return a.priority > b.priority end
        return a.id < b.id
    end)
    return out
end

local function count_dropped(dropped: { [string]: number }, binding_id: string, n: integer): ()
    if n <= 0 then return end
    dropped[binding_id] = (dropped[binding_id] or 0) + n
end

local function take_items(out: { nav.Item }, raw_items: any, binding_id: string): integer
    if type(raw_items) ~= "table" then return 0 end
    local cap = ui_types.NAV_LIMITS.ITEMS_PER_PROVIDER
    local taken = 0
    local dropped = 0
    for _, raw in ipairs(raw_items :: { any }) do
        if taken >= cap then
            dropped = dropped + 1
        else
            local source = binding_id == REGISTRY_BINDING
                and "declared" or "provider"
            local item = nav.normalize_provided(raw, binding_id, source)
            if item then
                out[#out + 1] = item
                taken = taken + 1
            else
                dropped = dropped + 1
            end
        end
    end
    return dropped
end

local function take_categories(out: { nav.CategorySpec }, raw_cats: any, binding_id: string): integer
    if type(raw_cats) ~= "table" then return 0 end
    local cap = ui_types.NAV_LIMITS.CATEGORIES_PER_PROVIDER
    local taken = 0
    local dropped = 0
    for _, raw in ipairs(raw_cats :: { any }) do
        if taken >= cap then
            dropped = dropped + 1
        else
            local spec = nav.normalize_category(raw)
            if spec then
                out[#out + 1] = spec
                taken = taken + 1
            else
                dropped = dropped + 1
            end
        end
    end
    return dropped
end

local function unavailable(message: string, code: string): any
    return errors.new({kind = errors.UNAVAILABLE, retryable = true, message = message, details = {code = code}})
end

-- Start all calls through the contract's native async method, then apply their
-- results in deterministic binding order. A future owns the underlying invocation:
-- the deadline cancels unresolved futures instead of leaving a waiting coroutine
-- behind after the request returns. Every provider ends with its own outcome: a
-- result, or a failure recorded on its attempt. Only a failing select, which
-- belongs to no provider, fails the call.
local function call_all(port: any, bindings: { Binding }, args: any): ({ [integer]: Attempt }?, any?)
    local attempts: { [integer]: Attempt } = {}
    local timeout_ms = ui_types.NAV_LIMITS.PROVIDER_TIMEOUT_MS
    local active = 0

    for index, binding in ipairs(bindings) do
        local id = binding.id
        local call_args: { [string]: any } = {}
        for k, v in pairs(type(args) == "table" and args or {}) do call_args[k] = v end
        call_args.timeout_ms = timeout_ms
        local attempt: Attempt = { id = id }
        attempts[index] = attempt

        -- The contract edge can raise before it returns a Future. Retain the
        -- original failure; the cancellation pass below still reaches every
        -- Future that was started.
        local started, future, start_err = pcall(port.start, id, call_args, timeout_ms)
        if not started then
            attempt.failure = { code = "nav_provider_start", error = future }
        elseif future == nil then
            attempt.failure = { code = "nav_provider_start",
                error = start_err or unavailable("nav provider did not start", "nav_provider_start") }
        else
            -- Retain a started Future before inspecting its response channel: a
            -- malformed/raising response() must still be cancelled during cleanup.
            attempt.future = future
            local response_ok, response = pcall(function() return (future :: any):response() end)
            if not response_ok or response == nil then
                attempt.failure = { code = "nav_provider_response_channel",
                    error = response or unavailable("nav provider response unavailable", "nav_provider_response_channel") }
            else
                local case_ok, receive_case = pcall(function() return (response :: any):case_receive() end)
                if not case_ok then
                    attempt.failure = { code = "nav_provider_response_channel", error = receive_case }
                else
                    attempt.response = response
                    attempt.receive_case = receive_case
                    active = active + 1
                end
            end
        end
    end

    local deadline = require("time").after(tostring(timeout_ms) .. "ms")
    local deadline_case = deadline:case_receive()
    local select_error: any = nil
    while active > 0 do
        -- A completed response channel stays ready after it closes. Only select
        -- unresolved attempts so it cannot starve other responses or the deadline.
        local cases: { any } = {}
        for _, attempt in ipairs(attempts) do
            if attempt.response and attempt.resolved ~= true then
                cases[#cases + 1] = attempt.receive_case
            end
        end
        cases[#cases + 1] = deadline_case
        local selected_ok, selected = pcall(channel.select, cases)
        if not selected_ok then
            select_error = selected
            break
        end
        if selected.channel == deadline then break end
        for _, attempt in ipairs(attempts) do
            if attempt.response == selected.channel and attempt.resolved ~= true then
                attempt.resolved = true
                if selected.ok == false or selected.value == nil then
                    attempt.failure = { code = "nav_provider_response_channel",
                        error = unavailable("nav provider response channel closed", "nav_provider_response_channel") }
                else
                    local payload: any = selected.value
                    local result_ok, result, result_err = pcall(function() return payload:data() end)
                    if not result_ok then
                        attempt.failure = { code = "nav_provider_error", error = result }
                    elseif result_err ~= nil then
                        attempt.failure = { code = "nav_provider_error", error = result_err }
                    elseif type(result) ~= "table" then
                        attempt.failure = { code = "nav_provider_response", error = errors.new({kind = errors.INVALID,
                            retryable = false, message = "nav provider returned " .. type(result),
                            details = {code = "nav_provider_response"}}) }
                    else
                        attempt.result = result
                    end
                end
                active = active - 1
                break
            end
        end
    end

    -- A provider still unresolved when the shared deadline ended misses only its
    -- own entries.
    for _, attempt in ipairs(attempts) do
        if attempt.failure == nil and attempt.resolved ~= true then
            attempt.failure = { code = "nav_provider_timeout",
                error = unavailable("nav provider deadline exceeded", "nav_provider_timeout") }
        end
    end

    -- Native cancellation bounds this request's wait and releases cancellable work.
    -- It is best-effort by runtime contract: installed in-process code that never
    -- yields cannot be force-preempted here.
    for _, attempt in ipairs(attempts) do
        if attempt.future and attempt.resolved ~= true then
            local cancel_ok, cancel_value, cancel_err = pcall(function()
                return (attempt.future :: any):cancel()
            end)
            if not cancel_ok then
                attempt.cancel_error = cancel_value
            elseif cancel_value == false then
                attempt.cancel_error = cancel_err or unavailable("nav provider cancellation returned false", "nav_provider_cancel")
            elseif cancel_err ~= nil then
                attempt.cancel_error = cancel_err
            end
        end
    end

    if select_error ~= nil then
        local primary: any = select_error
        for _, attempt in ipairs(attempts) do
            if attempt.cancel_error then
                primary = error_envelope.cleanup(function(): (any, error?)
                    return nil, attempt.cancel_error
                end, primary, "nav provider cancellation failed")
            end
        end
        return nil, primary
    end

    return attempts, nil
end

-- port.declared() reads the declared entries; its failure is the answer. They
-- come first, so they win route/path de-duplication over every provider.
-- Provider calls run together beneath one bounded request-path deadline; timeout_ms is
-- also passed to each provider as its cooperative budget. A provider that fails
-- or misses the deadline contributes nothing and is named in `diagnostics`; the
-- other providers' entries stay.
function M.collect(port: any, args: any): (Collected?, any?)
    if type(port) ~= "table" then
        return nil, errors.new({kind = errors.UNAVAILABLE, retryable = true,
            message = "nav provider port unavailable", details = {code = "nav_provider_port"}})
    end
    local p = port :: { declared: any, bindings: any, start: any }

    local declared, declared_err = p.declared()
    if declared_err then return nil, declared_err end

    local bindings_ok, bindings, berr = pcall(p.bindings)
    if not bindings_ok then
        return nil, bindings
    end
    if berr or type(bindings) ~= "table" then
        return nil, berr or errors.new({kind = errors.UNAVAILABLE, retryable = true,
            message = "nav providers returned no bindings", details = {code = "nav_provider_bindings"}})
    end

    local items: { nav.Item } = {}
    local categories: { nav.CategorySpec } = {}
    local dropped: { [string]: number } = {}
    local diagnostics: { Diagnostic } = {}
    count_dropped(dropped, REGISTRY_BINDING, take_items(items, declared.items, REGISTRY_BINDING))
    count_dropped(dropped, REGISTRY_BINDING, take_categories(categories, declared.categories, REGISTRY_BINDING))

    local ordered = by_priority(bindings :: { Binding })
    local selected: { Binding } = {}
    for index, binding in ipairs(ordered) do
        if index > ui_types.NAV_LIMITS.PROVIDERS then
            diagnostics[#diagnostics + 1] = { provider = "nav_providers", code = "provider_limit" }
            break
        end
        local id = tostring(binding.id or "")
        if id == "" then
            diagnostics[#diagnostics + 1] = { provider = "nav_providers", code = "invalid_binding" }
        else
            selected[#selected + 1] = { id = id, priority = binding.priority }
        end
    end

    local attempts, call_err = call_all(p, selected, args)
    if call_err then return nil, call_err end
    for _, attempt in ipairs(attempts) do
        local id = attempt.id :: string
        if attempt.failure then
            diagnostics[#diagnostics + 1] = { provider = id, code = attempt.failure.code,
                error = tostring(attempt.failure.error) }
        else
            local r = attempt.result :: { items: any, categories: any }
            count_dropped(dropped, id, take_items(items, r.items, id))
            count_dropped(dropped, id, take_categories(categories, r.categories, id))
        end
        if attempt.cancel_error then
            diagnostics[#diagnostics + 1] = { provider = id, code = "nav_provider_cancel",
                error = tostring(attempt.cancel_error) }
        end
    end

    return { items = items, categories = categories, dropped = dropped, diagnostics = diagnostics }, nil
end

M.Collected = Collected

return M
