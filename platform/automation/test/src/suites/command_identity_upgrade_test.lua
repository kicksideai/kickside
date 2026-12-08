-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local command = require("command")
local funcs = require("funcs")
local json = require("json")
local sql = require("sql")
local test = require("test")
local uuid = require("uuid")

return test.run_cases(function()
    test.describe("pending automation identity upgrade", function()
        test.it("restores both command actors and preserves the admitted input and replay fence", function()
            local id, request, ledger = uuid.v7(), uuid.v7(), uuid.v7()
            local function prior(owner: string): any
                return {version=2,principal={kind="user",id=owner},authorized_by={kind="user",id="admin"},
                    credential_id=uuid.v7(),component_id=id,link_id="linked",captured_at="2026-11-23T11:15:45Z"}
            end
            local input = '{"operator_identity":' .. assert(json.encode(prior("operator"))) ..
                ',"subject_identity":' .. assert(json.encode(prior("subject"))) ..
                ',"writer_args":{"credential_id":"user-data","entries":[],"large":9223372036854775807}}'
            local db = assert(sql.get("app:db"))
            assert(db:execute([[CREATE TABLE IF NOT EXISTS kickside_mcp_credentials
                (credential_id TEXT PRIMARY KEY, actor_id TEXT NOT NULL, whitelist_json TEXT NOT NULL)]]))
            assert(db:execute([[INSERT INTO kickside_automation_command
                (automation_id,generation,pending_request_id,pending_digest,pending_kind,pending_input_json,pending_drives_json,pending_step)
                VALUES ($1,3,$2,'original','install',$3,'["main"]','apply')]], {id,request,input}))
            assert(db:release())
            local result = assert(funcs.call("kickside.automation.migrations:23_command_workload_identity",
                {database_id="app:db",id=ledger}))
            test.eq(result.status,"complete",tostring(result.error))
            local reverted = assert(funcs.call("kickside.automation.migrations:23_command_workload_identity",
                {database_id="app:db",id=ledger,direction="down"}))
            test.eq(reverted.status,"complete",tostring(reverted.error))
            db = assert(sql.get("app:db"))
            local pending = assert(command.pending(db,id))
            local raw = assert(db:query("SELECT pending_input_json FROM kickside_automation_command WHERE automation_id=$1",{id}))[1]
            assert(db:execute("DELETE FROM kickside_automation_command WHERE automation_id=$1",{id}))
            assert(db:execute("DELETE FROM _migrations WHERE id=$1",{ledger}))
            assert(db:release())
            test.eq(pending.request_id,request)
            test.eq(pending.generation,3)
            test.eq(pending.digest,"original")
            for _, name in ipairs({"operator","subject"}) do
                local restored = pending.input[name .. "_identity"]
                test.is_nil(restored.credential_id)
                test.eq(restored.principal.id,name)
                test.eq(restored.authorized_by.id,"admin")
                test.eq(restored.link_id,"linked")
            end
            test.eq(pending.input.writer_args.credential_id,"user-data")
            test.not_nil(raw.pending_input_json:find("9223372036854775807",1,true))
            test.not_nil(raw.pending_input_json:match('"entries"%s*:%s*%[%]'))
        end)
    end)
end)
