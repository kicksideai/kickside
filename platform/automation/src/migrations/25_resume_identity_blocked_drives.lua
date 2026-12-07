-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local slot = require("slot")

-- An interrupted delivery stores the classified subject error on the drive.
-- Resume only setup-key refusals. Jobs reauthorizes the recorded owner before
-- any delivery and consumes the existing cursor and occurrence.
local function page(db, checkpoint, pg)
    local after = checkpoint and assert(json.decode(checkpoint)) or {}
    local subject = pg and "last_error_json::jsonb->>'error_kind'" or "json_extract(last_error_json,'$.error_kind')"
    local message = pg and "last_error_json::jsonb->>'message'" or "json_extract(last_error_json,'$.message')"
    local predicate = "phase='blocked_identity' AND enabled AND pending_command_id IS NULL AND job_id IS NOT NULL"
        .. " AND " .. subject .. "='subject' AND " .. message .. " IN ('credential not found','credential expired','credential revoked')"
    local rows = assert(db:query("SELECT automation_id,drive_key FROM kickside_automation_drive WHERE " .. predicate
        .. (checkpoint and " AND (automation_id,drive_key)>($1,$2)" or "") .. " ORDER BY automation_id,drive_key LIMIT 100",after))
    if #rows > 0 then
        local keys, params = {}, {}
        for i, row in ipairs(rows) do
            keys[i] = "($" .. (2*i-1) .. ",$" .. (2*i) .. ")"
            params[#params+1] = row.automation_id
            params[#params+1] = row.drive_key
        end
        -- Recheck the predicate during the write so a concurrent pause wins.
        assert(db:execute("UPDATE kickside_automation_drive SET phase='active',last_error_json=NULL,"
            .. "wake_generation=wake_generation+1,repair_next_at=NULL WHERE " .. predicate
            .. " AND (automation_id,drive_key) IN (" .. table.concat(keys,",") .. ")",params))
    end
    if #rows == 100 then
        local last = rows[#rows]
        return assert(json.encode({last.automation_id,last.drive_key}))
    end
    -- A crash after the write can leave an empty replay page with unserved
    -- demand. The dispatcher shares this indexed demand with normal controls.
    local pending = assert(db:query([[SELECT 1 FROM kickside_automation_drive
        WHERE wake_generation>wake_applied_generation LIMIT 1]]))
    if #pending > 0 then assert(slot.wake_dispatcher()) end
end

return require("migration").define(function()
    migration("25 resume credential-stopped drives", function()
        for _, dialect in ipairs({"postgres","sqlite"}) do
            database(dialect,function()
                up(function(db, checkpoint)
                    return page(db,checkpoint,dialect=="postgres")
                end,"external_batch")
                -- Keep the recorded dispatch demand on rollback.
                down(function() end)
            end)
        end
    end)
end)
