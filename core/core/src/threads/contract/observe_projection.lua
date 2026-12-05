-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local uuid = require("uuid")
local codec = require("freshness_token")
local readers = require("projection_reader")
local freshness = require("freshness_common")

local MISSING_THREAD = "00000000-0000-4000-8000-000000000000"

local function observe_projection(args: any): (table?, error?)
    args = type(args) == "table" and args or {}
    local selected, address_err = freshness.address(args)
    if address_err then return nil, address_err end
    local valid_id = type(args.thread_id) == "string" and uuid.validate(args.thread_id)
    local thread_id = valid_id and args.thread_id or MISSING_THREAD

    local current, err = freshness.in_db(function(db: sql.DB): (table?, error?)
        return readers.freshness_snapshot(db, thread_id, selected :: table)
    end)
    if err then return nil, err end
    local access_err = freshness.read_access(current and current.component_id or thread_id)
    if access_err then return nil, access_err end
    if not valid_id or not current then return nil, freshness.denied() end
    if not current.cursor_id then
        return nil, errors.new({kind = errors.NOT_FOUND, message = "projection cursor not found"})
    end
    local claim = codec.position(current, tonumber(current.last_seq) :: number)
    claim.cursor_id, claim.generation = current.cursor_id, current.generation
    for key, value in pairs(selected :: table) do claim[key] = value end
    local token, seal_err = freshness.in_db(function(db: sql.DB): (string?, error?)
        local key, key_err = codec.prepare(db)
        if key_err then return nil, key_err end
        return codec.seal(claim, key :: table)
    end)
    if seal_err then return nil, seal_err end
    return {token = token}, nil
end

return {observe_projection = observe_projection}
