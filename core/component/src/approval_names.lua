-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Names the components a tool call refers to, for the card that asks a person
-- to approve it (meta.approval.names of wippy.agent:approval_meta). It runs
-- with the rights of the person who is asked and only reads: a component that
-- is gone or that the person can't read has no name in the answer.
local security = require("security")
local component = require("component")
local uuid = require("uuid")

local MAX_DEPTH = 4
local MAX_IDS = 20

type Request = { registry_id: string, args: any }

-- Collects the argument paths of every component id among `value`'s fields.
local function collect(value: any, prefix: string, depth: integer, paths: { [string]: string }, ids: { string })
    if type(value) ~= "table" or depth > MAX_DEPTH then return end
    for key, item in pairs(value :: { [any]: any }) do
        if type(key) == "string" then
            local path = prefix == "" and key or prefix .. "." .. key
            if type(item) == "string" then
                if #ids < MAX_IDS and uuid.validate(item) then
                    paths[path] = item
                    ids[#ids + 1] = item
                end
            else
                collect(item, path, depth + 1, paths, ids)
            end
        end
    end
end

local function names(request: Request): ({ [string]: string }?, error?)
    local paths: { [string]: string }, ids: { string } = {}, {}
    collect(request.args, "", 1, paths, ids)
    if #ids == 0 then return {}, nil end
    local actor = security.actor()
    if not actor then return {}, nil end
    local rows, err = component.query({ component_ids = ids, actor_id = actor:id(), include = { meta = true } })
    if err then return nil, err end
    local titles: { [string]: string } = {}
    for _, row in ipairs(rows or {}) do
        local meta = row.meta :: any
        if row.deleting_at == nil and type(meta) == "table" and type(meta.title) == "string" then titles[row.component_id] = meta.title end
    end
    local out: { [string]: string } = {}
    for path, id in pairs(paths) do out[path] = titles[id] end
    return out, nil
end

return { names = names }
