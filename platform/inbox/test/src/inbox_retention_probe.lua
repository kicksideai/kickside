-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local time = require("time")
local security = require("security")
local contract = require("contract")
local component = require("component")
local clock = require("clock")
local prune = require("prune")

local M = {}

-- Runs the Core event prune for the actor's Inbox thread with a cutoff past
-- every stored event, the state a thread reaches once its history window has
-- elapsed, and reports through the Threads contract whether each named item
-- still has its creation event.
function M.run(input: any): (any?, any?)
    local actor = security.actor()
    if not actor then return nil, "authenticated actor is required" end
    local thread_id = component.singleton_component_id(tostring(actor:id()), "kickside.inbox")
    if not thread_id then return nil, "inbox thread id is unavailable" end
    local db, db_err = sql.get("app:db")
    if db_err or not db then return nil, db_err or "database is unavailable" end
    local result, prune_err = prune.prune_thread(db, thread_id, {
        cutoff = clock.format(time.now():add(time.HOUR), db:type()),
        batch_size = prune.MAX_LOCK_BATCH,
        max_total = prune.BATCH_SIZE,
    })
    db:release()
    if prune_err then return nil, prune_err end
    local definition, definition_err = contract.get("kickside.core:threads")
    if definition_err or not definition then return nil, definition_err or "threads contract is unavailable" end
    local threads, open_err = (definition :: any):with_actor(actor):with_scope(security.scope()):open()
    if open_err or not threads then return nil, open_err or "threads contract did not open" end
    local created = {}
    for _, item_id in ipairs(type(input) == "table" and type(input.items) == "table" and input.items or {}) do
        local found, find_err = threads:find_event_by_external({
            thread_id = thread_id, event_type = "kickside.inbox.events:item.created",
            external_source = "kickside.inbox", external_id = "item:" .. tostring(item_id), external_version = "1",
        })
        if find_err then return nil, find_err end
        created[tostring(item_id)] = type(found) == "table" and found.event ~= nil
    end
    return { deleted = result.deleted, created = created }, nil
end

return M
