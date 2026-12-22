local test = require("test")
local harness = require("engine_harness")

type Map = { [string]: any }

local FEED = { thread_id = { picker = "wc-component-picker" } }

local function engine_fixture(failure: string?, config_schema: any): (any, Map)
    local opened: Map = {}
    local binding = { id = "fixture:source", kind = "contract.binding", meta = { class = { "fixture" } }, data = {
        contracts = { { contract = "kickside.trigger:source_schema", methods = { describe = "fixture:describe" } } } } }
    local r = {
        find = function(q: any): (any, any)
            if q[".kind"] == "contract.binding" then return { binding }, nil end
            return { { id = "fixture:events", meta = { type = "kickside.automation.port" }, data = {
                binding = "fixture:source", event = "fixture:received", config_schema = config_schema } } }, nil
        end,
        get = function(id: string): (any, any)
            if id == "fixture:source" then return binding, nil end
            return { data = { schema = { type = "object", properties = {} } } }, nil
        end,
    }
    local c = { get = function(id: string): (any, any)
        test.eq(id, "kickside.trigger:source_schema")
        local definition: any = {}
        definition.with_context = function(_self: any, context: any): any opened.context = context; return definition end
        definition.open = function(_self: any, target: string): (any, any)
            opened.binding = target
            return { describe = function(_self: any, _input: any): (any, any)
                if failure then return nil, failure end
                return { context_schema = { type = "object", properties = { email = { type = "string" } } } }, nil
            end }, nil
        end
        return definition, nil
    end }
    return harness.new({ registry = r, contract = c,
        security = { actor = function(): any return { id = function(): string return "somebody" end } end },
        autoinit = { component_id = function(actor_id: string, class: string): string return actor_id .. "/" .. class end } }), opened
end

local function define_tests()
    test.describe("selected source payload schema", function()
        test.it("reads the selected instance instead of the generic event face", function()
            local engine, opened = engine_fixture(nil, FEED)
            local schema, err = (engine :: any).source_schema("fixture:events", { thread_id = "selected-webhook" })
            test.is_nil(err, tostring(err))
            test.eq(schema.properties.email.type, "string")
            test.eq(opened.context.component_id, "selected-webhook")
            test.eq(opened.binding, "fixture:source")
        end)
        test.it("propagates a selected source schema failure", function()
            local engine = engine_fixture("schema read refused", FEED)
            local schema, err = (engine :: any).source_schema("fixture:events", { thread_id = "selected-webhook" })
            test.is_nil(schema)
            test.contains(tostring(err), "schema read refused")
        end)
        test.it("reads the instance from the picker that the source declares", function()
            local engine, opened = engine_fixture(nil, {
                board_id = { picker = "wc-component-picker", role = "primary" },
                owner = { picker = "wc-user-picker", role = "editor" },
            })
            local schema, err = (engine :: any).source_schema("fixture:events", { board_id = "selected-board", owner = "somebody" })
            test.is_nil(err, tostring(err))
            test.eq(schema.properties.email.type, "string")
            test.eq(opened.context.component_id, "selected-board")
            local missing, missing_err = (engine :: any).source_schema("fixture:events", { thread_id = "selected-board" })
            test.is_nil(missing)
            test.contains(tostring(missing_err), "board_id")
        end)
        test.it("reads the caller's one instance of a source that declares no picker", function()
            local engine, opened = engine_fixture(nil, { title = { type = "string" } })
            local schema, err = (engine :: any).source_schema("fixture:events", {})
            test.is_nil(err, tostring(err))
            test.eq(schema.properties.email.type, "string")
            test.eq(opened.context.component_id, "somebody/fixture")
        end)
        test.it("refuses a source that declares two instance pickers", function()
            local engine, opened = engine_fixture(nil, {
                board_id = { picker = "wc-component-picker" }, thread_id = { picker = "wc-component-picker" },
            })
            local schema, err = (engine :: any).source_schema("fixture:events", { board_id = "one", thread_id = "two" })
            test.is_nil(schema)
            test.contains(tostring(err), "fixture:events port config_schema declares more than one picker field")
            test.is_nil(opened.context)
        end)
        test.it("refuses an instance-schema source without a selected instance", function()
            local engine = engine_fixture(nil, FEED)
            local schema, err = (engine :: any).source_schema("fixture:events", {})
            test.is_nil(schema)
            test.contains(tostring(err), "thread_id")
        end)
    end)
end
local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
