-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Answers computed from the registry, kept until the registry version changes.
-- A memo belongs to one Lua process and one security scope: reads made under
-- a scope that depends on the caller must not share a memo.

type Source = { current_version: () -> (any?, any?) }
type Memo = { get: (key: string, build: () -> (any?, any?)) -> (any?, any?) }

local M = {}

-- new(source?) -> memo; source defaults to the registry module.
function M.new(source: Source?): Memo
    local registry_source: Source = source or (require("registry") :: any)
    local held_version: string? = nil
    local held: { [string]: any } = {}

    -- get answers key from the memo, or from build() when the registry version
    -- changed or the key is new. Neither a version failure nor a build failure
    -- is kept: both are returned and the next call reads again.
    local function get(key: string, build: () -> (any?, any?)): (any?, any?)
        local version, version_err = registry_source.current_version()
        if version_err then return nil, version_err end
        if version == nil then
            return nil, errors.new({kind = errors.INTERNAL, retryable = true,
                message = "registry version unavailable"})
        end
        local version_id = tostring((version :: any):id())
        if version_id ~= held_version then
            held_version, held = version_id, {}
        end
        local known = held[key]
        if known ~= nil then return known.value, nil end
        local value, build_err = build()
        if build_err then return nil, build_err end
        held[key] = { value = value }
        return value, nil
    end

    return { get = get }
end

return M
