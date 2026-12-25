-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local registry = require("registry")
local security = require("security")
local test = require("test")
local uuid = require("uuid")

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

local function stranger_exec(): any
    local actor = assert(security.new_actor("wf-manager-stranger-" .. uuid.v7(), {}))
    local scope = assert(security.new_scope({ assert(security.policy("app:workflows_suite_policy")) }))
    return funcs.new():with_actor(actor):with_scope(scope)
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

        test.it("denies unknown workflow access and rejects invalid actions on flows_read and flows_manage", function()
            local exec = stranger_exec()
            local missing_id = uuid.v4()

            local r_out, r_err = exec:call(READ_TOOL, { action = "read", id = missing_id })
            test.is_nil(r_out)
            test.not_nil(r_err)

            local r_bad, r_bad_err = exec:call(READ_TOOL, { action = "nope" })
            test.is_nil(r_bad)
            test.not_nil(r_bad_err)

            local m_out, m_err = exec:call(MANAGE_TOOL, { action = "delete", id = missing_id })
            test.is_nil(m_out)
            test.not_nil(m_err)

            local m_bad, m_bad_err = exec:call(MANAGE_TOOL, { action = "create", title = "" })
            test.is_nil(m_bad)
            test.not_nil(m_bad_err)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
