-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local scratch = require("migration_scratch")

return { run = test.run_cases(function()
    test.describe("SQLite incremental auto_vacuum migration", function()
        test.after_each(function() scratch.drop() end)

        test.it("enables auto_vacuum = INCREMENTAL (2) on fresh SQLite databases and is a safe no-op on PostgreSQL", function()
            scratch.reset()
            scratch.migrate("kickside.core.migrations:26_sqlite_auto_vacuum")
            if not scratch.postgres() then
                local rows = scratch.query("SELECT auto_vacuum FROM pragma_auto_vacuum")
                test.eq(tonumber(rows[1].auto_vacuum), 2)
            end
        end)
    end)
end) }
