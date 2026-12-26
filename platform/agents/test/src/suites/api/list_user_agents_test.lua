local test = require("test")
local list_user_agents = require("list_user_agents")

local function define_tests()
    test.describe("list_user_agents payload", function()
        test.it("surfaces flat public meta status and delegate count", function()
            local agent = list_user_agents.agent_payload({
                component_id = "agent-1",
                meta = {
                    title = "Research Agent",
                    comment = "Does research",
                    icon = "tabler:robot",
                    status = "paused",
                    model = "class:fast",
                    delegate_count = "2",
                },
                created_at = "2026-01-01T00:00:00Z",
                updated_at = "2026-01-01T00:00:00Z",
                access_level = 3,
            }, false)

            test.eq(agent.status, "paused")
            test.eq(agent.delegate_count, "2")
            test.is_false(agent.public)
        end)

        test.it("surfaces exact public metadata to the authorized management UI", function()
            local public = list_user_agents.agent_payload({ component_id = "agent-public", meta = { public = true } }, false)
            local persisted = list_user_agents.agent_payload({ component_id = "agent-persisted", meta = { public = "true" } }, false)
            local malformed = list_user_agents.agent_payload({ component_id = "agent-malformed", meta = { public = 1 } }, false)
            test.is_true(public.public)
            test.is_true(persisted.public)
            test.is_false(malformed.public)
        end)

        test.it("lists an agent without a model and issues no start token for it", function()
            local agent = list_user_agents.agent_payload({
                component_id = "agent-no-model",
                meta = { title = "Unfinished", model = "" },
            }, true)
            test.not_nil(agent)
            test.eq(agent.model, "")
            test.is_nil(agent.start_token)
        end)

        test.it("defaults status without calling get_status", function()
            local agent = list_user_agents.agent_payload({
                component_id = "agent-1",
                meta = {},
            }, false)

            test.eq(agent.status, "active")
        end)

        test.it("attaches service-only ENCRYPTION_KEY policy exclusively to pack_start_token", function()
            local registry = require("registry")
            local security = require("security")
            local policy = assert(security.policy("kickside.agents.api:start_token_key_access"))
            local member = assert(security.new_actor("agent-member", {}))
            test.eq(policy:evaluate(member, "env.get", "ENCRYPTION_KEY"), "allow")
            test.eq(policy:evaluate(member, "env.get", "OPENAI_API_KEY"), "undefined")
            local entry, err = registry.get("kickside.agents.api:pack_start_token")
            test.is_nil(err)
            test.not_nil(entry)
            local policies = entry.data and entry.data.security and entry.data.security.policies or {}
            local attached = false
            for _, p in ipairs(policies) do
                if p == "kickside.agents.api:start_token_key_access" then attached = true end
            end
            test.is_true(attached, "pack_start_token must attach start_token_key_access so members can list/start agents")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
