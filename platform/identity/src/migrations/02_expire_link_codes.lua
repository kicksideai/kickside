-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local function expire_codes(db)
    local _, err = db:execute("DELETE FROM kickside_link_codes")
    if err then error(tostring(err)) end
end

return require("migration").define(function()
    migration("02 expire link codes", function()
        database("postgres", function()
            up(expire_codes)
            down(expire_codes)
        end)
        database("sqlite", function()
            up(expire_codes)
            down(expire_codes)
        end)
    end)
end)
