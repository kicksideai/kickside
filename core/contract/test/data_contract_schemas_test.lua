-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local json = require("json")

local TARGET = "example:records"
local COLUMN = '{"name":"name","type":"string","nullable":false}'
local QUERY = '{"from":{"target":"example:records"},"select":[{"expr":{"col":"name"},"as":"name"}]}'
local DEFINE_INPUT = '{"code":"records","title":"Records","columns":[{"name":"name","type":"text"}]}'
local DEFINE_OUTPUT = '{"target":"example:records","created":true,"planned":false,"component_id":"component-1",'
    .. '"changes":[{"action":"target_created"}]}'
local LOAD_DESCRIPTION = '{"columns":[' .. COLUMN .. '],"key":["name"],"columns_version":"schema-1",'
    .. '"limits":{"max_batch_rows":100,"max_period_in":12,"abandon_after_ms":60000},'
    .. '"supports":{"replace_scope":true,"expect":true,"allow_shrink":true,"multi_target":true}}'
local READ_DESCRIPTION = '{"target":"example:records","title":"Records","loadable":true,"columns":[' .. COLUMN .. '],'
    .. '"key":["name"],"unique":[["name"]],"columns_version":"schema-1","relations":[],"pseudo_columns":["@run_id"],'
    .. '"data_version":"data-1","capabilities":{"aggregate":true,"join":"none","derived":false,'
    .. '"filtered_aggregates":false,"window":[],"buckets":[],"text":[],"lineage":{"run_id":true},'
    .. '"row_ids":false,"period_latest":false,"render":false},'
    .. '"limits":{"max_rows":10,"default_rows":10,"max_groups":10,"max_joins":10,"max_in_values":10,'
    .. '"max_lookup_keys":10,"max_period_in":10,"max_depth":10,"max_nodes":10,"max_select":10}}'
local RESULT = '{"targets":[{"target":"example:records","result":"replaced","inserted":1,"deleted":1,'
    .. '"data_version":"data-2"}]}'

-- contract -> method -> { request, response }
local EXAMPLES: { [string]: { [string]: { string } } } = {
    definable = {
        types = { "{}", '{"types":[{"name":"text","title":"Text","coerces_to":"string"}]}' },
        define = { DEFINE_INPUT, DEFINE_OUTPUT },
        remove = { '{"target":"example:records"}', "{}" },
    },
    loadable = {
        list = { '{"query":"Records"}', '{"targets":[{"id":"example:records","title":"Records"}]}' },
        describe = { '{"target":"example:records"}', LOAD_DESCRIPTION },
        describe_scope = { '{"target":"example:records","period_in":["2026-01"]}',
            '{"rows":1,"owners":[],"data_version":"data-1"}' },
        begin = { '{"run":{"run_id":"run-1","source":{"kind":"file"}},'
            .. '"targets":[{"target":"example:records","columns_version":"schema-1"}]}', '{"load_id":"load-1"}' },
        append = { '{"load_id":"load-1","target":"example:records","batch_index":1,"rows":[{"name":"sample"}]}',
            '{"staged":1}' },
        commit = { '{"load_id":"load-1","targets":[{"target":"example:records",'
            .. '"replace_scope":{"period_in":["2026-01"]},'
            .. '"expect":{"data_version":"data-1","owners":[{"period":"2026-01","run_ids":[]}]}}]}', RESULT },
        rehearse = { '{"load_id":"load-1","targets":[{"target":"example:records","replace_scope":{"all":true},'
            .. '"expect":{"owners":[{"run_ids":[]}]}}]}', RESULT },
        discard = { '{"load_id":"load-1"}', "{}" },
    },
    readable = {
        list = { "{}", '{"targets":[{"id":"example:records","title":"Records","loadable":true}]}' },
        describe = { '{"target":"example:records"}', READ_DESCRIPTION },
        plan = { QUERY, '{"columns":[' .. COLUMN .. '],"targets":[{"target":"example:records",'
            .. '"columns_version":"schema-1","data_version":"data-1","loadable":true}],'
            .. '"canonical":"records-query","uses":[],"warnings":[]}' },
        query = { QUERY, '{"columns":[' .. COLUMN .. '],"rows":[{"name":"sample"}],'
            .. '"page":{"total":1,"filtered":1,"offset":0,"limit":10,"returned":1},'
            .. '"data_versions":{"example:records":"data-1"},"columns_versions":{"example:records":"schema-1"},'
            .. '"stats":{"duration_ms":1}}' },
        lookup = { '{"target":"example:records","keys":[{"name":"sample"}]}',
            '{"key":["name"],"found":[{"key":{"name":"sample"},"run_id":null}],"missing":[],"data_version":"data-1"}' },
    },
}

local function decode(text: string): any
    local value, err = json.decode(text)
    test.is_nil(err, tostring(err))
    return value
end

local function encode(value: any): string
    if type(value) == "table" and next(value) == nil then return "{}" end
    return assert(json.encode(value))
end

local function merged(base: any, patch: any): any
    local out = {}
    for key, value in pairs(base) do out[key] = value end
    for key, value in pairs(patch) do out[key] = value end
    return out
end

local function without(base: any, name: string): any
    local out = merged(base, {})
    out[name] = nil
    return out
end

local function example_text(contract: string, method: string, index: number): string
    local contract_examples = EXAMPLES[contract]
    test.not_nil(contract_examples, contract)
    if not contract_examples then error("missing examples for " .. contract) end
    local pair = contract_examples[method]
    test.not_nil(pair, contract .. "." .. method)
    if not pair then error("missing example for " .. contract .. "." .. method) end
    local text = pair[index]
    test.not_nil(text, contract .. "." .. method .. "[" .. index .. "]")
    if not text then error("missing example text for " .. contract .. "." .. method) end
    return text
end

local function methods_of(contract: string): { [string]: any }
    local entry, err = registry.get("kickside.data:" .. contract)
    test.is_nil(err, tostring(err))
    test.eq(entry.kind, "contract.definition", contract)
    local out = {}
    for _, method in ipairs((entry :: any).methods or (entry :: any).data.methods) do
        out[method.name] = method
    end
    return out
end

local function definition(method: any, side: string): string
    test.eq(#method[side], 1)
    test.eq(method[side][1].format, "application/schema+json")
    return method[side][1].definition
end

local function each_schema(visit: (string, string, string, string) -> ())
    for contract, examples in pairs(EXAMPLES) do
        local methods = methods_of(contract)
        for name in pairs(methods) do test.not_nil(examples[name], contract .. " has no example for " .. name) end
        for name in pairs(examples) do
            test.not_nil(methods[name], contract .. " declares no " .. name)
            for _, side in ipairs({ "input_schemas", "output_schemas" }) do
                visit(contract, name, side, definition(methods[name], side))
            end
        end
    end
end

local function accepts(schema: string, value: any, label: string)
    local ok, err = json.validate_string(schema, encode(value))
    test.is_true(ok, label .. ": " .. tostring(err))
end

local function refuses(schema: string, value: any, label: string)
    local ok = json.validate_string(schema, encode(value))
    test.is_false(ok, label .. ": accepted invalid input")
end

local function check_closed(node: any, root: any, properties: any, closed: boolean, label: string)
    if type(node) ~= "table" then return end
    if node.type ~= nil then properties, closed = {}, false end
    properties = merged(properties or {}, node.properties or {})
    if node.additionalProperties ~= nil then closed = node.additionalProperties == false end
    if closed then
        for _, key in ipairs(node.required or {}) do
            test.not_nil(properties[key], label .. ": required " .. tostring(key) .. " is not declared")
        end
    end
    local ref = node["$ref"]
    if ref ~= nil then
        test.eq(ref:sub(1, 2), "#/", label)
        local target = root
        for part in ref:sub(3):gmatch("[^/]+") do
            local key = part:gsub("~1", "/"):gsub("~0", "~")
            target = target[key]
        end
        test.not_nil(target, label .. ": " .. ref)
    end
    for _, keyword in ipairs({ "allOf", "anyOf", "oneOf" }) do
        for _, branch in ipairs(node[keyword] or {}) do check_closed(branch, root, properties, closed, label) end
    end
    for _, keyword in ipairs({ "if", "then", "else", "not" }) do
        check_closed(node[keyword], root, properties, closed, label)
    end
    for _, keyword in ipairs({ "properties", "$defs", "patternProperties" }) do
        for _, child in pairs(node[keyword] or {}) do check_closed(child, root, nil, false, label) end
    end
    for _, keyword in ipairs({ "items", "additionalProperties", "propertyNames" }) do
        check_closed(node[keyword], root, nil, false, label)
    end
end

local function define_tests()
    test.describe("data contract schemas and documented refusals", function()
        test.it("are well formed and declare the required fields of closed objects", function()
            each_schema(function(contract, method, side, text)
                local label = contract .. "." .. method .. " " .. side
                local schema = decode(text)
                test.eq(schema["$schema"], "https://json-schema.org/draft/2020-12/schema", label)
                local _, err = json.validate_string(text, "null")
                test.is_false(tostring(err):find("compil", 1, true) ~= nil, label .. ": " .. tostring(err))
                check_closed(schema, schema, nil, false, label)
                test.eq(schema.additionalProperties, false, label)
            end)
        end)

        test.it("accept the examples and reject missing required and extra fields", function()
            each_schema(function(contract, method, side, text)
                local label = contract .. "." .. method .. " " .. side
                local schema = decode(text)
                local example = decode(example_text(contract, method, side == "input_schemas" and 1 or 2))
                if side == "output_schemas" then example = merged(example, { success = true }) end
                accepts(text, example, label)
                refuses(text, merged(example, { unexpected = true }), label .. " with an extra field")
                local required = {}
                for _, key in ipairs(schema.required or {}) do required[key] = true end
                if side == "output_schemas" then
                    for _, key in ipairs(schema.allOf[1]["then"].required or {}) do required[key] = true end
                end
                for key in pairs(required) do
                    refuses(text, without(example, key), label .. " without " .. key)
                end
            end)
        end)

        test.it("validate refusals and their retry classification", function()
            each_schema(function(contract, method, side, text)
                if side ~= "output_schemas" then return end
                local label = contract .. "." .. method
                local codes = decode(text)["$defs"].DataError.properties.code.enum
                for _, code in ipairs(codes) do
                    local reasons = code == "provider_unavailable" and { "infrastructure", "timeout" } or { false }
                    for _, reason in ipairs(reasons) do
                        for _, retriable in ipairs({ false, true }) do
                            local failure = { code = code, message = "Refused", scope = "flow", retriable = retriable }
                            if reason then failure.details = { reason = reason } end
                            local refusal = { success = false, error = failure }
                            local allowed = code == "rate_limited" or code == "stalled" or reason == "infrastructure"
                            local case = label .. " " .. code .. " " .. tostring(reason) .. " " .. tostring(retriable)
                            if retriable and not allowed then
                                refuses(text, refusal, case)
                            else
                                accepts(text, refusal, case)
                            end
                        end
                    end
                end
                local failure = { code = "not_found", message = "Unknown target", scope = "flow", retriable = false }
                for key in pairs(failure) do
                    refuses(text, { success = false, error = without(failure, key) }, label .. " error without " .. key)
                end
                local invalid = {
                    { success = false },
                    { success = true, error = failure },
                    { success = false, error = merged(failure, { unexpected = true }) },
                    { success = false, error = merged(failure, { code = "provider_unavailable" }) },
                    { success = false, error = merged(failure,
                        { code = "provider_unavailable", details = { reason = "query_failed" } }) },
                }
                for index, payload in ipairs(invalid) do refuses(text, payload, label .. " payload " .. index) end
                for key, value in pairs(decode(example_text(contract, method, 2))) do
                    refuses(text, { success = false, error = failure, [key] = value }, label .. " refusal with " .. key)
                end
            end)
        end)

        test.it("require coercion for a column type exactly when it is bulk writable", function()
            local text = definition(methods_of("definable").types, "output_schemas")
            for _, bulk in ipairs({ "unset", true, false }) do
                for _, coercion in ipairs({ "unset", "string" }) do
                    local column_type: any = { name = "text", title = "Text" }
                    if bulk ~= "unset" then column_type.bulk_writable = bulk end
                    if coercion ~= "unset" then column_type.coerces_to = coercion end
                    local payload = { success = true, types = { column_type } }
                    local case = "bulk " .. tostring(bulk) .. ", coercion " .. coercion
                    if (bulk == false) == (coercion == "unset") then
                        accepts(text, payload, case)
                    else
                        refuses(text, payload, case)
                    end
                end
            end
        end)

        test.it("distinguish plans, writes and requests for an existing target", function()
            local method = methods_of("definable").define
            local request = definition(method, "input_schemas")
            local response = definition(method, "output_schemas")
            accepts(request, { target = TARGET, description = "Updated description", dry_run = true }, "dry run")
            refuses(request, { target = TARGET }, "target alone")
            refuses(request, { code = "records", title = "Records" }, "code and title alone")
            refuses(request, merged(decode(DEFINE_INPUT), { target = TARGET }), "target beside code")
            local planned = without(merged(decode(DEFINE_OUTPUT), { success = true, planned = true }), "component_id")
            accepts(response, planned, "plan")
            refuses(response, merged(planned, { component_id = "component-1" }), "plan with a component")
            refuses(response, merged(planned, { planned = false }), "write without a component")
        end)

        test.it("conceal missing and invisible joined targets as query problems", function()
            for _, name in ipairs({ "plan", "query" }) do
                local method = methods_of("readable")[name]
                local description = method.description:gsub("%s+", " ")
                test.not_nil(description:find("a joined target that does not exist or is not visible", 1, true), name)
                test.not_nil(description:find("unknown_target problem in details.problems", 1, true), name)
                accepts(definition(method, "output_schemas"), { success = false, error = {
                    code = "invalid_request", message = "Invalid query", scope = "flow", retriable = false,
                    details = { reason = "invalid_query", problems = { {
                        code = "unknown_target", path = "/joins/0/target", message = "Unknown target",
                    } } },
                } }, name)
            end
        end)

        test.it("require one replace scope and the run ids of every owner", function()
            local methods = methods_of("loadable")
            for _, name in ipairs({ "commit", "rehearse" }) do
                local text = definition(methods[name], "input_schemas")
                for index, scope in ipairs({ "{}", '{"all":false}', '{"all":true,"period_in":["2026-01"]}' }) do
                    local ok = json.validate_string(text, '{"load_id":"load-1","targets":[{"target":"'
                        .. TARGET .. '","replace_scope":' .. scope .. "}]}")
                    test.is_false(ok, name .. " scope " .. index)
                end
                local invalid = decode(example_text("loadable", name, 1))
                invalid.targets[1].expect.owners[1].run_ids = nil
                refuses(text, invalid, name .. " owner without run_ids")
            end
        end)
    end)
end

return { run = test.run_cases(define_tests) }
