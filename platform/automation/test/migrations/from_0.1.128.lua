-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Delivery history rows written before source_url existed keep every stored field with a NULL source_url.
-- from: 0.1.128
-- covers: kickside.automation.migrations:26_delivery_history_source_url
-- with: kickside/component@0.2.5 kickside/contract@0.2.4 kickside/core@0.2.6 kickside/execution@0.2.3 kickside/jobs@0.1.55
local test = require("test")

local function execute(db, statement)
    local _, err = db:execute(statement)
    test.is_nil(err, statement)
end

local function one(db, from)
    local rows, err = db:query("SELECT COUNT(*) AS n FROM " .. from)
    test.is_nil(err, from)
    test.eq(tonumber(rows[1].n), 1, from)
end

return {
    seed = function(db)
        execute(db, "INSERT INTO kickside_automation_delivery_history "
            .. "(automation_id,drive_key,round_token,source_port,item_key,identity_key,state,execution_identity_json,error_json,round_at,expires_at) "
            .. "VALUES ('compat-source-url','main','published-round','source','published-delivery','delivery-identity','resolved',"
            .. "'{\"identity\":{\"version\":2,\"principal\":{\"kind\":\"user\",\"id\":\"compat:actor\"},\"authorized_by\":{\"kind\":\"user\",\"id\":\"compat:actor\"},\"captured_at\":\"2026-11-20T15:59:00Z\"},\"generation\":1,\"prepared_key\":\"published-prepared\"}',"
            .. "'{\"attempts\":1}','2026-11-20T16:00:00Z','2027-01-20T16:00:00Z')")
        execute(db, "INSERT INTO kickside_automation_delivery_history "
            .. "(automation_id,drive_key,round_token,source_port,item_key,identity_key,state,execution_identity_json,error_json,round_at,expires_at) "
            .. "VALUES ('compat-source-url','main','published-round','source','published-failure','failure-identity','dead',"
            .. "NULL,'{\"code\":\"delivery_failed\",\"attempts\":2}','2026-11-20T16:00:00Z','2027-01-20T16:00:00Z')")
    end,
    check = function(db)
        one(db, "kickside_automation_delivery_history WHERE automation_id='compat-source-url' AND drive_key='main'"
            .. " AND round_token='published-round' AND source_port='source' AND item_key='published-delivery'"
            .. " AND identity_key='delivery-identity' AND state='resolved'"
            .. " AND error_json='{\"attempts\":1}' AND round_at='2026-11-20T16:00:00Z' AND expires_at='2027-01-20T16:00:00Z'")
        one(db, "kickside_automation_delivery_history WHERE automation_id='compat-source-url' AND drive_key='main'"
            .. " AND round_token='published-round' AND source_port='source' AND item_key='published-failure'"
            .. " AND identity_key='failure-identity' AND state='dead' AND execution_identity_json IS NULL"
            .. " AND error_json='{\"code\":\"delivery_failed\",\"attempts\":2}' AND round_at='2026-11-20T16:00:00Z'"
            .. " AND expires_at='2027-01-20T16:00:00Z'")
    end,
    upgraded = function(db)
        local rows, err = db:query("SELECT COUNT(*) AS n FROM kickside_automation_delivery_history"
            .. " WHERE automation_id='compat-source-url' AND drive_key='main' AND round_token='published-round'"
            .. " AND source_port='source' AND source_url IS NULL")
        test.is_nil(err)
        test.eq(tonumber(rows[1].n), 2)
    end,
}
