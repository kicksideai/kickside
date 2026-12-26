-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Enable SQLite incremental auto_vacuum so sweeper.reclaim_sqlite_pages
-- (PRAGMA incremental_vacuum) actually returns freelist pages to the OS.
-- Guarded behind page_count <= 4096 (~16 MiB) so large pre-existing SQLite
-- databases are never stalled by VACUUM at boot.

return require("migration").define(function()
    migration("26 sqlite incremental auto_vacuum", function()
        database("postgres", function()
            up(function(_db) end)
            down(function(_db) end)
        end)

        database("sqlite", function()
            up(function(db)
                local rows, av_err = db:query("SELECT auto_vacuum FROM pragma_auto_vacuum")
                if av_err then error(av_err) end
                if type(rows) == "table" and type(rows[1]) == "table"
                    and tonumber(rows[1].auto_vacuum) == 2 then
                    return nil
                end
                local pages, page_err = db:query("SELECT page_count FROM pragma_page_count")
                if page_err then error(page_err) end
                local page_count = type(pages) == "table" and type(pages[1]) == "table"
                    and tonumber(pages[1].page_count) or 0
                if page_count > 4096 then return nil end
                local _, err = db:execute("PRAGMA auto_vacuum = INCREMENTAL; VACUUM")
                if err then error(err) end
                return nil
            end, "external_batch")
            down(function(_db) end)
        end)
    end)
end)
