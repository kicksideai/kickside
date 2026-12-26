-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Health over real installed automations that a release before drives
-- installed: each holds its stored trigger and progress and no drive.
local test = require("test")
local json = require("json")
local uuid = require("uuid")
local funcs = require("funcs")
local security = require("security")
local h = require("round_harness")
local control = require("control_fixture")

type Map = { [string]: any }

local READ = "kickside.automation.agent:automations_read"
local MANAGE = "kickside.automation.agent:automations_manage"
local KIND = "kickside.automation.agent.fixture:automation_type"
local MARKER = "kickside.automation.migrations:08_trigger_delivery_identity"

local function caller(user_id: string): any
    return funcs.new():with_actor(security.new_actor(user_id, {})):with_scope(security.named_scope("wippy.security:process"))
end

local function call(executor: any, tool: string, args: Map): Map
    local result, err = executor:call(tool, args)
    test.is_nil(err, tostring(err))
    test.is_true((result :: Map).success, tostring((result :: Map).error))
    return result :: Map
end

local function install(executor: any, title: string): string
    return call(executor, MANAGE, { action = "install", type = KIND, input = { title = title } }).id
end

-- retain(id, phase, progress) gives the automation the state an install before
-- drives stores.
local function retain(id: string, phase: string, progress: string): ()
    local raw = h.query("SELECT private_context FROM kickside_components WHERE component_id=$1", { id })[1].private_context
    local context = (type(raw) == "table" and raw or json.decode(tostring(raw))) :: Map
    context._trigger = { v = 2, mode = "poll", phase = phase,
        spec = { source = "fixture:records", schedule = { type = "interval", expression = "1h" }, backfill = "all" } }
    context._trigger_progress = { phase = progress, cursor = { skip = 0 } }
    h.exec("UPDATE kickside_components SET private_context=$1, context_revision=context_revision+1 WHERE component_id=$2",
        { json.encode(context), id })
    h.exec("DELETE FROM kickside_automation_drive WHERE automation_id=$1", { id })
end

local function health(executor: any): Map
    return call(executor, READ, { action = "health" }).health
end

local function issue(report: Map): Map?
    for _, entry in ipairs(report.issues) do
        if entry.code == "awaiting_adoption" then return entry :: Map end
    end
    return nil
end

local function define_tests()
    test.describe("health of automations installed before drives", function()
        local added = false

        test.before_all(function()
            if #h.query("SELECT id FROM _migrations WHERE id=$1", { MARKER }) == 0 then
                h.exec("INSERT INTO _migrations (id) VALUES ($1)", { MARKER })
                added = true
            end
        end)

        test.after_all(function()
            if added then h.exec("DELETE FROM _migrations WHERE id=$1", { MARKER }) end
        end)

        test.it("reports a running automation that holds no drive", function()
            local owner = caller("pre-drive-" .. uuid.v7())
            install(owner, "Current")
            test.is_true(health(owner).healthy)
            local id = install(owner, "Retained")
            retain(id, "live", "live")

            local report = health(owner)
            test.is_false(report.healthy)
            test.eq(report.awaiting_adoption, 1)
            local found = issue(report)
            test.not_nil(found)
            test.eq((found :: Map).count, 1)
            test.eq(#(found :: Map).automation_ids, 1)
            test.eq((found :: Map).automation_ids[1], id)
            test.contains((found :: Map).message, "do not run")
            test.eq(call(owner, READ, { action = "status", id = id }).legacy_adoption.state, "awaiting_adoption")
        end)

        test.it("reports only automations the caller can read", function()
            local owner = caller("pre-drive-" .. uuid.v7())
            retain(install(owner, "Private"), "live", "live")
            local report = health(caller("pre-drive-" .. uuid.v7()))
            test.is_true(report.healthy)
            test.eq(report.awaiting_adoption, 0)
        end)

        test.it("stays healthy for a paused trigger and a finished one-time import", function()
            local owner = caller("pre-drive-" .. uuid.v7())
            retain(install(owner, "Paused"), "paused", "live")
            retain(install(owner, "Finished"), "live", "completed")
            local report = health(owner)
            test.is_true(report.healthy)
            test.eq(report.awaiting_adoption, 0)
            test.is_nil(issue(report))
        end)

        test.it("installs a running replacement from the exported declaration", function()
            local owner = caller("pre-drive-" .. uuid.v7())
            local id = install(owner, "Replaced")
            retain(id, "live", "live")
            local artifact = call(owner, READ, { action = "export", id = id }).artifact
            local replacement = call(owner, MANAGE, { action = "import", artifact = artifact }).id
            test.is_true(replacement ~= id)
            test.is_true(#call(owner, READ, { action = "status", id = replacement }).drives > 0)
            test.eq((issue(health(owner)) :: Map).count, 1)
        end)

        test.it("reads the retained state in chunks and names a bounded sample", function()
            local rows: { Map } = {}
            for index = 1, 450 do
                rows[index] = { component_id = string.format("retained-%s-%03d", uuid.v7(), index) }
            end
            local component = control.component_stub({ sets = {}, access = {} }, {}, {
                query = function(args: Map): (any?, any)
                    return args.offset == 0 and rows or {}, nil
                end,
            })
            local reads: { integer } = {}
            component.list_system = function(filter: Map): (any?, any)
                reads[#reads + 1] = #filter.component_ids
                local out: { Map } = {}
                for _, id in ipairs(filter.component_ids) do
                    out[#out + 1] = { component_id = id, private_context = { _trigger = { v = 2, mode = "watch",
                        phase = "live", spec = { source = "fixture:records" } } } }
                end
                return out, nil
            end
            local engine = control.engine_with("reader", component, { registry = { find = function(): (any?, any)
                return { { id = "fixture:automation", kind = "contract.binding", meta = { type = "kickside.automation" } } }, nil
            end } })
            local report, err = engine.health()
            test.is_nil(err, tostring(err))
            test.eq(table.concat(reads, ","), "200,200,50")
            test.eq(report.awaiting_adoption, 450)
            test.eq((issue(report) :: Map).count, 450)
            test.eq(#(issue(report) :: Map).automation_ids, 20)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

return { run = function(options: any): any return run_cases(options) end }
