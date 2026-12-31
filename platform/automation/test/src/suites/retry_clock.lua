-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A standing clock and a retry delay of half a second for the retry deadline
-- cases: a deadline is stored one whole second after the standing instant.
local time = require("time")
local drive = require("drive")
local runtime_policy = require("runtime_policy")

type Map = { [string]: any }

local M = {}
local RETRY_MS = 500
local utc_now, utc_after, retry_deadline = drive.utc_now, drive.utc_after, drive.retry_deadline

local function after(at: string, ms: integer): string
    return assert(time.parse(time.RFC3339, at)):utc():add(ms * time.MILLISECOND):format(time.RFC3339)
end

-- fix(at) stops the drive clock at a stored timestamp until release().
function M.fix(at: string): ()
    drive.utc_now = function(): string return at end
    drive.utc_after = function(ms: integer): string return after(at, ms) end
    drive.retry_deadline = function(ms: integer, from: string?): string return retry_deadline(ms, from or at) end
end

function M.release(): ()
    drive.utc_now, drive.utc_after, drive.retry_deadline = utc_now, utc_after, retry_deadline
end

function M.next_second(at: string): string return after(at, 1000) end

-- policy() -> the runtime policy whose commands and rounds retry after half a second.
function M.policy(): Map
    local short: Map = {}
    for name, value in pairs(runtime_policy) do short[name] = value end
    short.policy = function(): (Map?, any)
        local resolved, err = runtime_policy.policy()
        if err or not resolved then return nil, err end
        local out: Map = {}
        for name, value in pairs(resolved) do out[name] = value end
        out.command_retry_after_ms, out.command_max_delay_ms, out.round_retry_after_ms = RETRY_MS, RETRY_MS, RETRY_MS
        return out, nil
    end
    return short
end

return M
