-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local json = require("json")
local registry = require("registry")

-- An agent asks before it creates, changes or deletes work that runs later without a person.
-- Such work is not checked when it runs, so the question belongs here.
local MARKED: {[string]: {string}} = {
    ["kickside.workflows.agent:flows_manage"] = { "publish", "delete" },
}

local function define_tests()
    test.describe("Tools that ask for approval", function()
        test.it("ask for exactly these actions, all of them real", function()
            for id, actions in pairs(MARKED) do
                local meta = assert(registry.get(id)).meta :: any
                test.eq(meta.approval.required, true, id)
                test.not_nil(registry.get(meta.approval.names), id)
                local asked = meta.approval.when.action
                test.eq(table.concat(asked, ","), table.concat(actions, ","), id)
                local known: {[string]: boolean} = {}
                for _, action in ipairs(assert(json.decode(meta.input_schema)).properties.action.enum) do known[action] = true end
                for _, action in ipairs(asked) do
                    test.is_true(known[action], id .. ": " .. action)
                    for _, field in ipairs({ "title", "summary", "note" }) do
                        test.eq(type(meta.approval[field][action]), "string", id .. ": " .. field .. " of " .. action)
                    end
                end
            end
        end)

        test.it("say what a workflow run does without making every run ask", function()
            local approval = assert(registry.get("kickside.workflows.agent:flow_run_tool")).meta.approval :: any
            test.eq(approval.summary, "Run a published workflow with these values")
            test.is_nil(approval.required)
            test.is_nil(approval.when)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
