-- In-memory override snapshots. A snapshot holds the complete override map and
-- its stored revision; a missing or unreadable snapshot is cold. Readers reload
-- cold snapshots through the canonical writer, which also replaces them after
-- writes and change propagation.

local store = require("store")
local json = require("json")
local settings_types = require("settings_types")

local STORE_ID = "kickside.settings:cache"
-- Existing snapshots may have dropped JSON nulls during a previous reload.
-- A new key makes the upgraded reader warm from the stored overrides.
local SNAPSHOT_KEY = "snapshot-v2"

local M = {}

type Snapshot = { revision: number, overrides: settings_types.OverrideMap }

-- The decoded snapshot of the stored text it came from. Readers share it and
-- never change it.
local cached_raw: string? = nil
local cached_snapshot: Snapshot? = nil

local function snapshot(): Snapshot?
    local s, err = store.get(STORE_ID)
    if err or not s then return nil end
    local raw = s:get(SNAPSHOT_KEY)
    s:release()
    if raw == nil then
        cached_raw, cached_snapshot = nil, nil
        return nil
    end
    local text = tostring(raw)
    if text == cached_raw then return cached_snapshot end
    local decoded, derr = json.decode_with_nulls(text)
    if derr or type(decoded) ~= "table" or type(decoded.revision) ~= "number"
        or type(decoded.overrides) ~= "table" then
        return nil
    end
    cached_raw, cached_snapshot = text, decoded :: Snapshot
    return cached_snapshot
end

-- read returns the override map, or nil when the cache is cold (never warmed or
-- evicted). Callers warm from the DB on nil.
function M.read(): settings_types.OverrideMap?
    local current = snapshot()
    return current and current.overrides or nil
end

-- revision returns the override revision the cache holds, or nil when cold.
function M.revision(): number?
    local current = snapshot()
    return current and current.revision or nil
end

-- replace publishes the complete map and revision, or returns (false, error).
-- Callers must report a failed replacement instead of claiming the cache is warm.
function M.replace(map: any, revision: number): (boolean, any?)
    local encoded, eerr = json.encode({ revision = revision, overrides = map })
    if eerr then return false, eerr end
    local s, err = store.get(STORE_ID)
    if err or not s then return false, err or "settings cache unavailable" end
    -- ttl 0 = never expire; settings persist until the next replacement.
    local _, serr = s:set(SNAPSHOT_KEY, encoded, 0)
    s:release()
    if serr then return false, serr end
    return true, nil
end

-- fill publishes a snapshot only into a cold cache. A cold read holds a revision
-- that may already be old, so it never overwrites a snapshot another reader,
-- writer or keeper published meanwhile. Returns true on a stored or kept snapshot.
function M.fill(map: any, revision: number): (boolean, any?)
    local encoded, eerr = json.encode({ revision = revision, overrides = map })
    if eerr then return false, eerr end
    local s, err = store.get(STORE_ID)
    if err or not s then return false, err or "settings cache unavailable" end
    local _, perr = s:put(SNAPSHOT_KEY, encoded, { only_if_absent = true })
    s:release()
    if perr and not errors.is(perr, errors.ALREADY_EXISTS) then return false, perr end
    return true, nil
end

return M
