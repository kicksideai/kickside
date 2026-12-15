-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local agent_traits = require("agent_traits")
local bridge_support = require("bridge_support")
local curator_specs = require("curator_specs")

local CONVERSATION = "kickside.channel.traits:conversation"
local MASTER = "kickside.agents.traits:trait_master"
local DISCORD = "kickside.discord.traits:discord_manager"
local AGENT = "user_agent:main"

local function ids(traits: { any }): string
    local out: { string } = {}
    for _, trait in ipairs(traits) do
        out[#out + 1] = type(trait) == "table" and (trait :: any).id or trait
    end
    return table.concat(out, ",")
end

local function find(traits: { any }, id: string): any
    for _, trait in ipairs(traits) do
        if type(trait) == "table" and (trait :: any).id == id then return trait end
    end
    return nil
end

local function define_tests()
    test.describe("conversation traits", function()
        test.it("publishes a private trait that explains how an answer is delivered", function()
            local entry = assert(registry.get(CONVERSATION))
            test.eq(entry.meta.type, "agent.trait")
            test.is_true(entry.meta.private)
            test.is_nil(entry.meta.public)
            local trait = assert(agent_traits.get_by_id(CONVERSATION))
            test.contains(trait.prompt, "delivered to this conversation automatically")
        end)

        test.it("adds the conversation trait to an agent without responder traits", function()
            test.eq(ids(bridge_support.conversation_traits({ "example:own" }, {}, {}, AGENT)), "example:own," .. CONVERSATION)
            test.eq(ids(bridge_support.conversation_traits({}, {}, {}, AGENT)), CONVERSATION)
        end)

        test.it("keeps conversation and responder traits when the agent activates a capability", function()
            local own = curator_specs.seed({ MASTER }, AGENT)
            local contexts = { ["example:notes"] = { notebook = "n-1" } }
            local traits = bridge_support.conversation_traits(own, { "example:notes" }, contexts, AGENT)
            local context = find(traits, MASTER).context
            local activated = curator_specs.build(context.base_traits, { DISCORD }, context.trait_contexts, context.self_id)
            test.eq(ids(activated), table.concat({ MASTER, CONVERSATION, "example:notes", DISCORD }, ","))
            test.eq(find(activated, "example:notes").context.notebook, "n-1")
            test.eq(find(activated, MASTER).context.self_id, AGENT)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
