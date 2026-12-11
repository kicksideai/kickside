-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local time = require("time")
local security = require("security")
local component = require("component")
local clock = require("clock")
local prune = require("prune")

local M = {}

-- Runs the Core event prune for the actor's Inbox thread with a cutoff past
-- every stored event, the state a thread reaches once its history window has
-- elapsed.
function M.run(): (any?, any?)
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
    return result, nil
end

return M
