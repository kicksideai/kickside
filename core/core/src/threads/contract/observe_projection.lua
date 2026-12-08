-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local codec = require("freshness_token")
local readers = require("projection_reader")
local freshness = require("freshness_common")

local MISSING_THREAD = "00000000-0000-4000-8000-000000000000"

local function observe(args: unknown, target_seq: number?, check_access: ((string) -> error?)?): (table?, error?, readers.Snapshot?)
    local request = type(args) == "table" and args or {}
    local through = request.through
    if through ~= nil and through ~= "head" then
        return nil, errors.new({kind = errors.INVALID, message = "through must be head"})
    end
    local selected, address_err = freshness.address(request)
    if address_err then return nil, address_err end
    local id, alias = freshness.thread_id(request.thread_id)
    local thread_id = id or MISSING_THREAD

    local current, err = freshness.in_db(function(db: sql.DB): (readers.Snapshot?, error?)
        return readers.freshness_snapshot(db, thread_id, selected :: table, alias)
    end)
    if err then return nil, err end
    local access_err = (check_access or freshness.read_access)(current and current.component_id or thread_id)
    if access_err then return nil, access_err end
    if not id or not current then return nil, freshness.denied() end
    if not current.cursor_id then
        return nil, errors.new({kind = errors.NOT_FOUND, message = "projection cursor not found"})
    end
    local head = tonumber(current.event_count) :: number
    if target_seq and target_seq > head then
        return nil, errors.new({kind = errors.INVALID, message = "target_seq exceeds the thread head"})
    end
    local seq = through == "head" and (target_seq or head) or tonumber(current.last_seq)
    local claim = codec.position(current, seq :: number)
    claim.through = through
    claim.cursor_id, claim.generation = current.cursor_id, current.generation
    for key, value in pairs(selected :: table) do claim[key] = value end
    local token, seal_err = freshness.in_db(function(db: sql.DB): (string?, error?)
        local key, key_err = codec.prepare(db)
        if key_err then return nil, key_err end
        return codec.seal(claim, key :: table)
    end)
    if seal_err then return nil, seal_err end
    return {token = token}, nil, current
end

local function observe_projection(args: unknown): (table?, error?)
    local result, err = observe(args)
    return result, err
end

return {observe_projection = observe_projection, observe = observe}
