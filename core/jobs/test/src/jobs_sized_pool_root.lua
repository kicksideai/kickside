-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The real jobs worker pool on the test database, sized by its argument.
local sql = require("sql")
local worker_pool = require("worker_pool")
local config = require("config")

local function run(general_slots: integer): (any?, error?)
    return worker_pool.new({
        sql_get = function(): (any?, error?) return sql.get("app:db") end,
        policy = function(): (any?, error?)
            local policy, err = config.policy()
            if err or not policy then return nil, err end
            policy.worker_count_sqlite = general_slots
            policy.worker_count_postgres = general_slots
            return policy, nil
        end,
    }).main()
end

return { run = run }
