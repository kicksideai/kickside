-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local registry = require("registry")
local test = require("test")

local READER_TRAIT = "kickside.workflows.traits:reader"
local MANAGER_TRAIT = "kickside.workflows.traits:manager"
local READ_TOOL = "kickside.workflows.agent:flows_read"
local MANAGE_TOOL = "kickside.workflows.agent:flows_manage"

local function has_item(list: any, expected: string): boolean
    for _, item in ipairs(list or {}) do
        if item == expected then return true end
    end
    return false
end

local function define_tests()
    test.describe("Workflows manager and reader agent traits", function()
        test.it("grants flows_read and flows_manage to manager while keeping reader read-only", function()
            local reader = assert(registry.get(READER_TRAIT))
            local manager = assert(registry.get(MANAGER_TRAIT))

            test.eq(reader.meta.type, "agent.trait")
            test.eq(manager.meta.type, "agent.trait")
            test.is_true(reader.meta.public)
            test.is_true(manager.meta.public)

            test.eq(#reader.data.tools, 1)
            test.eq(reader.data.tools[1], READ_TOOL)

            test.eq(#manager.data.tools, 2)
            test.is_true(has_item(manager.data.tools, READ_TOOL))
            test.is_true(has_item(manager.data.tools, MANAGE_TOOL))
        end)

        test.it("separates MCP required_scopes between flows_read and flows_manage", function()
            local read_entry = assert(registry.get(READ_TOOL))
            local manage_entry = assert(registry.get(MANAGE_TOOL))

            test.is_true(has_item(read_entry.meta.mcp.required_scopes, "state.read"))
            test.is_false(has_item(read_entry.meta.mcp.required_scopes, "state.write"))
            test.is_true(has_item(manage_entry.meta.mcp.required_scopes, "state.write"))
        end)

        test.it("fails closed when flows_read or flows_manage is invoked without an actor", function()
            local r_out, r_err = funcs.new():call(READ_TOOL, { action = "list" })
            test.is_true(r_err ~= nil or (type(r_out) == "table" and r_out.success == false))

            local m_out, m_err = funcs.new():call(MANAGE_TOOL, { action = "create", title = "Denied" })
            test.is_true(m_err ~= nil or (type(m_out) == "table" and m_out.success == false))
        end)
    end)
end

return { run = test.run_cases(define_tests) }
