-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local env = require("env")
local consts = require("consts")

local function seal_established(db)
    local group_id, group_err = env.get(consts.ENV_IDS.ADMIN_GROUP_ID)
    if group_err then error(tostring(group_err)) end
    if type(group_id) ~= "string" or group_id == "" then error("Admin group is unavailable") end

    local _, err = db:execute([[
        UPDATE app_bootstrap SET state = 'sealed', claim = NULL
        WHERE id = 1 AND state = 'pending'
          AND EXISTS (SELECT 1 FROM app_user_groups WHERE group_id = $1)
    ]], {group_id})
    if err then error(tostring(err)) end
end

return require("migration").define(function()
    migration("22 seal pending bootstrap for established administrators", function()
        for _, engine in ipairs({"postgres", "sqlite"}) do
            database(engine, function()
                up(seal_established)
                down(function()
                    -- Established administrators retain their sealed bootstrap.
                end)
            end)
        end
    end)
end)
