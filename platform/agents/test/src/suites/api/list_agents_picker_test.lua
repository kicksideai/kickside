-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local test = require("test")
local sql = require("sql")
local uuid_v4 = require("uuid").v4
local funcs = require("funcs")
local security = require("security")

local LIST_PROBE = "app:list_agents_probe"
local PROC_SCOPE = "wippy.security:process"
local AGENTS_NS = "kickside.agents.registry"

local function new_executor(user_id: string): any
    local actor: any = security.new_actor(user_id, {})
    local scope: any = security.named_scope(PROC_SCOPE)
    return funcs.new():with_actor(actor):with_scope(scope)
end

local function define_tests()
    test.describe("chat-start agent list", function()
        local db: any
        local owner = "picker_test_owner"
        local created: { string } = {}

        test.before_all(function()
            db = sql.get("app:db")
            test.not_nil(db)
        end)

        test.after_all(function()
            if db then
                for _, cid in ipairs(created) do
                    db:execute("DELETE FROM kickside_component_access WHERE component_id = $1", { cid })
                    db:execute("DELETE FROM kickside_component_meta WHERE component_id = $1", { cid })
                    db:execute("DELETE FROM kickside_components WHERE component_id = $1", { cid })
                end
                db:release()
            end
        end)

        local function create_agent(): string
            local reg, err = new_executor(owner):call(AGENTS_NS .. ":a_create", {
                name = "picker_agent_" .. uuid_v4():sub(1, 8),
                prompt = "Picker probe.",
                model = "class:fast",
            })
            test.is_nil(err, "a_create: " .. tostring(err))
            test.not_nil(reg)
            local cid = reg.component_id :: string
            created[#created + 1] = cid
            return cid
        end

        local function offered(cid: string): boolean
            local probe, err = new_executor(owner):call(LIST_PROBE, {})
            test.is_nil(err, "probe: " .. tostring(err))
            test.eq(probe.status, 200)
            test.is_true(probe.body.success)
            for _, agent in ipairs(probe.body.agents or {}) do
                if agent.name == "user_agent:" .. cid then return true end
            end
            return false
        end

        test.it("offers an agent that can start", function()
            test.is_true(offered(create_agent()))
        end)

        test.it("does not offer an agent whose deletion has started", function()
            local cid = create_agent()
            test.is_true(offered(cid))
            local _, err = db:execute("UPDATE kickside_components SET deleting_at = $1 WHERE component_id = $2",
                { "2026-01-01T00:00:00Z", cid })
            test.is_nil(err, "mark deleting: " .. tostring(err))
            test.is_false(offered(cid))
        end)
    end)
end

return { run = test.run_cases(define_tests) }
