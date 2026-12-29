-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Runs one deterministic list-race scenario against the real recurring_tasks
-- handler inside a single Lua VM under a real authenticated actor.
local stub = require("stub")
local recurring_tasks = require("recurring_tasks")

local M = {}

function M.run(args)
    stub.reset(args.scenario or {})
    if args.call then
        local res, err = recurring_tasks.handler(args.call)
        if err then return nil, err end
        if args.with_queries then
            return { result = res, queries = stub.queries() }, nil
        end
        return res, nil
    end
    local pages = {}
    local cursor = args.initial_cursor
    local max_pages = args.max_pages or 10
    for _ = 1, max_pages do
        local page, err = recurring_tasks.handler({ action = "list", limit = args.limit, cursor = cursor })
        if err then return nil, err end
        pages[#pages + 1] = page
        cursor = page.next_cursor
        if cursor == nil then break end
    end
    return { pages = pages, queries = stub.queries() }, nil
end

return M
