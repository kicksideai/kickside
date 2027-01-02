-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local request = require("request")
local fixture = require("fixture")
local list_workflows = require("list_workflows")

local ROWS = {
    { id = "flow-a", title = "First", published_version = 1 },
    { id = "flow-b", title = "Second", published_version = 2 },
    { id = "flow-c", title = "Third" },
}

local function list(parameters: any): any
    fixture.reset(ROWS)
    request.parameters = parameters
    list_workflows.handler()
    test.eq(request.status, 200)
    return request.body
end

local function define_tests()
    test.describe("Workflow list by id", function()
        test.it("reads one workflow when the request names its id", function()
            local body = list({ id = "flow-b", fields = "has_draft_changes" })
            test.eq(body.count, 1)
            test.eq(body.workflows[1].id, "flow-b")
            local stats: any = fixture.stats()
            test.eq(stats.repo_list_calls, 1)
            test.eq(stats.last_repo_list_args.id, "flow-b")
        end)

        test.it("keeps the published filter for a named workflow", function()
            test.eq(list({ id = "flow-b", published = "true" }).count, 1)
            test.eq(list({ id = "flow-c", published = "true" }).count, 0)
        end)

        test.it("answers an empty list for an id the caller cannot see", function()
            test.eq(list({ id = "flow-x" }).count, 0)
        end)

        test.it("lists every workflow without an id", function()
            test.eq(list({}).count, 3)
            test.eq(list({ id = "" }).count, 3)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
