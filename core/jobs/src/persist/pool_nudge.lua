-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Smart zero-thundering-herd demand notification for per-node worker pools and
-- the cluster coordinator. Runs under Jobs service identities so producers need
-- no process messaging or process-group authority.

local process = require("process")
local ok_pg, pg_loaded = pcall(require, "pg")
local pg = ok_pg and pg_loaded or nil
local cfg = require("config")

local function member_pid(entry: any): string?
    if type(entry) == "string" and entry ~= "" then return entry end
    if type(entry) == "table" then
        local pid = (entry :: any).pid or (entry :: any).id
        if type(pid) == "string" and pid ~= "" then return pid end
    end
    return nil
end

local function construct(dependencies: any?): any
    local deps = dependencies or {}
    local proc = deps.process or process
    local pg_mod = deps.pg or pg
    local names = deps.registry or proc.registry
    local M = {}
    local rr_cursor = 0

    local function read_idle_members(): { string }
        if not pg_mod or type(pg_mod.open) ~= "function" then return {} end
        local ok, scope, open_err = pcall(pg_mod.open, cfg.IDLE_POOLS_SCOPE)
        if not ok or open_err or not scope then return {} end
        local members_ok, raw_members, members_err = pcall(function()
            return scope:get_members(cfg.IDLE_POOLS_GROUP)
        end)
        pcall(function() scope:release() end)
        if not members_ok or members_err or type(raw_members) ~= "table" then return {} end
        local out: { string } = {}
        local seen: { [string]: boolean } = {}
        for _, entry in ipairs(raw_members) do
            local pid = member_pid(entry)
            if pid and not seen[pid] then
                seen[pid] = true
                out[#out + 1] = pid
            end
        end
        table.sort(out)
        return out
    end

    local function send_wake(target_pid: string): (boolean, error?)
        local sent, send_err = proc.send(target_pid, cfg.WAKE_TOPIC, {})
        if send_err then
            if errors.is(send_err, errors.NOT_FOUND) then return false, nil end
            return false, errors.wrap(send_err, "worker pool nudge send failed")
        end
        return sent == true, nil
    end

    -- Wake up to `count` (default 1) idle pools in the cluster, skipping
    -- `exclude_pid` when given. Uses a rotating cursor so bursts spread evenly
    -- across headless worker nodes without broadcasting to every node.
    function M.wake_idle_pools(count: integer?, exclude_pid: string?): (integer, error?)
        local want = math.max(1, math.floor(tonumber(count) or 1))
        local members = read_idle_members()
        local candidates: { string } = {}
        for _, pid in ipairs(members) do
            if exclude_pid == nil or pid ~= exclude_pid then
                candidates[#candidates + 1] = pid
            end
        end
        if #candidates == 0 then return 0, nil end
        local start = (rr_cursor % #candidates) + 1
        local woken = 0
        local attempted = 0
        while woken < want and attempted < #candidates do
            local idx = ((start - 1 + attempted) % #candidates) + 1
            attempted = attempted + 1
            local ok, err = send_wake(candidates[idx])
            if err then return woken, err end
            if ok then woken = woken + 1 end
        end
        rr_cursor = (rr_cursor + math.max(1, woken)) % 1000000007
        return woken, nil
    end

    -- Notify the cluster coordinator so it refreshes its durable future/lease
    -- deadline timer. Absent coordinator leaves durable demand for boot recovery.
    function M.nudge_coordinator(): (integer, error?)
        if not names or type(names.lookup) ~= "function" then return 0, nil end
        local scope = names.CONSISTENT or process.registry.CONSISTENT
        local coord_pid, lookup_err = names.lookup(cfg.COORDINATOR_NAME, scope)
        if lookup_err then
            if errors.is(lookup_err, errors.NOT_FOUND) then return 0, nil end
            return 0, errors.wrap(lookup_err, "job coordinator lookup failed")
        end
        if not coord_pid then return 0, nil end
        local sent, send_err = proc.send(tostring(coord_pid), cfg.COORDINATOR_WAKE_TOPIC, {})
        if send_err then
            if errors.is(send_err, errors.NOT_FOUND) then return 0, nil end
            return 0, errors.wrap(send_err, "job coordinator nudge send failed")
        end
        return sent == true and 1 or 0, nil
    end

    -- Local-first wake with targeted idle peer spillover:
    -- 1. If the local node's pool has idle capacity, wake it directly (0 hops)
    --    and spill any remaining requested wakes (count - 1) to idle peers.
    -- 2. If the local pool is full or absent and peer pools are idle (e.g.
    --    headless worker nodes), pick up to `count` idle peers via rotating cursor.
    -- 3. If all pools are currently busy (or `force_local` is requested by a
    --    watchdog re-check after a peer wake failed to drain due work), send a
    --    coalesced local wake if a local pool exists; otherwise fall back to
    --    CONSISTENT lookup so isolated test probes registered on POOL_NAME keep
    --    working.
    function M.run(opts: table?): (integer, error?)
        if not names or type(names.lookup) ~= "function" then return 0, nil end
        local local_pid: string? = nil
        if names.LOCAL ~= nil then
            local found_local, local_err = names.lookup(cfg.POOL_NAME, names.LOCAL)
            if local_err then
                if not errors.is(local_err, errors.NOT_FOUND) then
                    return 0, errors.wrap(local_err, "local worker pool lookup failed")
                end
            elseif found_local then
                local_pid = tostring(found_local)
            end
        end

        local want = type(opts) == "table" and tonumber((opts :: any).count) or 1
        local want_count = math.max(1, math.floor(want :: number))
        local force_local = type(opts) == "table" and (opts :: any).force_local == true

        local members = read_idle_members()
        local local_is_idle = false
        if local_pid then
            for _, pid in ipairs(members) do
                if pid == local_pid then local_is_idle = true; break end
            end
        end

        local sent_count = 0
        if local_pid and local_is_idle then
            local ok, err = send_wake(local_pid)
            if err then return 0, err end
            if ok then sent_count = 1 end
            if want_count > sent_count then
                local spilled, spill_err = M.wake_idle_pools(want_count - sent_count, local_pid)
                if spill_err then return sent_count, spill_err end
                sent_count = sent_count + spilled
            end
        elseif #members > 0 then
            local woken, err = M.wake_idle_pools(want_count, local_pid)
            if err then return 0, err end
            sent_count = woken
            if (sent_count == 0 or force_local) and local_pid then
                local ok, local_send_err = send_wake(local_pid)
                if local_send_err then return sent_count, local_send_err end
                if ok then sent_count = sent_count + 1 end
            end
        elseif local_pid then
            local ok, err = send_wake(local_pid)
            if err then return 0, err end
            if ok then sent_count = 1 end
        elseif names.CONSISTENT ~= nil then
            local pool_pid, lookup_err = names.lookup(cfg.POOL_NAME, names.CONSISTENT)
            if lookup_err then
                if not errors.is(lookup_err, errors.NOT_FOUND) then
                    return 0, errors.wrap(lookup_err, "worker pool lookup failed")
                end
            elseif pool_pid then
                local ok, err = send_wake(tostring(pool_pid))
                if err then return 0, err end
                if ok then sent_count = 1 end
            end
        end

        if type(opts) == "table" and (opts :: any).future == true then
            local _, coord_err = M.nudge_coordinator()
            if coord_err then return sent_count, coord_err end
        end
        return sent_count, nil
    end

    M.new = construct
    return M
end

return construct()
