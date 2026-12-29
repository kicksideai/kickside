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
    editable = {
        save = { '{"target":"example:records","values":{"name":"sample"}}',
            '{"id":"row-1","created":true}' },
    },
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

local function accepts_raw(schema: string, payload: string, label: string)
    local ok, err = json.validate_string(schema, payload)
    test.is_true(ok, label .. ": " .. tostring(err))
end

local function refuses_raw(schema: string, payload: string, label: string)
    local ok = json.validate_string(schema, payload)
    test.is_false(ok, label .. ": accepted invalid input")
end

local function accepts(schema: string, value: any, label: string)
    accepts_raw(schema, encode(value), label)
end

local function refuses(schema: string, value: any, label: string)
    refuses_raw(schema, encode(value), label)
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

        test.it("validate editable save new and changed rows and scalar limits", function()
            local method = methods_of("editable").save
            local text = definition(method, "input_schemas")
            local function cells_json(count: number): string
                local parts: { string } = {}
                for i = 0, count - 1 do
                    parts[#parts + 1] = '"c' .. tostring(i) .. '":' .. tostring(i)
                end
                return "{" .. table.concat(parts, ",") .. "}"
            end
            -- An empty object is inside the grammar: the store answers no_values.
            for _, values_json in ipairs({
                "{}",
                '{"decision":""}',
                '{"amount":1.5,"enabled":false}',
                cells_json(64),
            }) do
                accepts_raw(text, '{"target":"' .. TARGET .. '","values":' .. values_json .. "}",
                    "new row " .. values_json)
                accepts_raw(text, '{"target":"' .. TARGET .. '","id":"row-1","values":' .. values_json
                    .. ',"expected":' .. values_json .. "}", "change row " .. values_json)
            end
            local invalid_raw = {
                '{"target":"' .. TARGET .. '","values":{"decision":"keep"},"id":"row-1"}',
                '{"target":"' .. TARGET .. '","values":{"decision":"keep"},"expected":{"decision":""}}',
                '{"values":{"decision":"keep"}}',
                '{"target":"' .. TARGET .. '","values":{"decision":"keep"},"extra":true}',
                '{"target":"' .. TARGET .. '","values":' .. cells_json(65) .. "}",
                '{"target":"' .. TARGET .. '","id":"row-1","values":{"decision":"keep"},"expected":'
                    .. cells_json(65) .. "}",
                '{"target":"' .. TARGET .. '","id":"","values":{"decision":"keep"},"expected":{"decision":"keep"}}',
                '{"target":"' .. TARGET .. '","id":1,"values":{"decision":"keep"},"expected":{"decision":"keep"}}',
            }
            for _, bad in ipairs({ "null", "[]", "{}", '["keep"]' }) do
                invalid_raw[#invalid_raw + 1] = '{"target":"' .. TARGET .. '","values":{"decision":' .. bad .. "}}"
                invalid_raw[#invalid_raw + 1] = '{"target":"' .. TARGET
                    .. '","id":"row-1","values":{"decision":"keep"},"expected":{"decision":' .. bad .. "}}"
            end
            for index, payload in ipairs(invalid_raw) do
                refuses_raw(text, payload, "editable save invalid " .. tostring(index))
            end
            local description = method.description:gsub("%s+", " ")
            test.not_nil(description:find("expected names exactly the same columns", 1, true))
            test.not_nil(description:find("two objects that name different columns", 1, true))
        end)

        test.it("validate editable save success forms and documented refusals", function()
            local text = definition(methods_of("editable").save, "output_schemas")
            for _, created in ipairs({ true, false }) do
                accepts(text, { success = true, id = "row-1", created = created },
                    "save created=" .. tostring(created))
            end
            local cases: { { string | { string } } } = {
                { "invalid_request", { "malformed", "no_values", "unknown_column", "type_mismatch",
                    "missing_value", "source_column", "rejected" } },
                { "conflict", { "row_changed", "duplicate_key" } },
                { "not_found", { "none" } },
                { "permission_denied", { "none" } },
                { "provider_unavailable", { "timeout", "infrastructure" } },
            }
            for _, entry in ipairs(cases) do
                local code = entry[1] :: string
                local reasons = entry[2] :: { string }
                for _, reason in ipairs(reasons) do
                    local details: any = { columns = { "decision" } }
                    if reason ~= "none" then details.reason = reason end
                    if reason == "timeout" then details.id = "row-1" end
                    accepts(text, {
                        success = false,
                        error = {
                            code = code,
                            message = "Refused",
                            scope = "flow",
                            retriable = reason == "infrastructure",
                            details = details,
                        },
                    }, "save refusal " .. code .. "/" .. reason)
                end
            end
            for index, payload in ipairs({
                '{"success":true,"id":"row-1"}',
                '{"success":true,"created":false}',
                '{"success":true,"id":null,"created":false}',
                '{"success":true,"id":"","created":false}',
                '{"success":true,"id":"row-1","created":"false"}',
            }) do
                refuses_raw(text, payload, "save invalid success " .. tostring(index))
            end
        end)

        test.it("validate filled_by definition and all column answers", function()
            local define_in = definition(methods_of("definable").define, "input_schemas")
            for _, mark in ipairs({ '"person"', '""' }) do
                accepts_raw(define_in, '{"code":"records","title":"Records","columns":[{"name":"name","type":"text","filled_by":'
                    .. mark .. "}]}", "define filled_by " .. mark)
            end
            for _, mark in ipairs({ '"automatic"', "null", "true" }) do
                refuses_raw(define_in, '{"code":"records","title":"Records","columns":[{"name":"name","type":"text","filled_by":'
                    .. mark .. "}]}", "define bad filled_by " .. mark)
            end
            local person_col = function(mark: string): string
                return '{"name":"decision","type":"string","nullable":true,"filled_by":' .. mark .. "}"
            end
            local load_with_person = function(mark: string): string
                return '{"columns":[' .. COLUMN .. "," .. person_col(mark) .. '],"key":["name"],"columns_version":"schema-1",'
                    .. '"limits":{"max_batch_rows":100,"max_period_in":12,"abandon_after_ms":60000},'
                    .. '"supports":{"replace_scope":true,"expect":true,"allow_shrink":true,"multi_target":true}}'
            end
            local outputs: { { string | ((string) -> string) } } = {
                { "definable", "define", function(mark: string): string
                    return '{"success":true,"target":"example:records","created":true,"planned":false,"component_id":"component-1",'
                        .. '"changes":[{"action":"filled_by_changed","column":"decision"}],'
                        .. '"describe":' .. load_with_person(mark) .. "}"
                end },
                { "loadable", "describe", function(mark: string): string
                    return '{"success":true,"columns":[' .. COLUMN .. "," .. person_col(mark)
                        .. '],"key":["name"],"columns_version":"schema-1",'
                        .. '"limits":{"max_batch_rows":100,"max_period_in":12,"abandon_after_ms":60000},'
                        .. '"supports":{"replace_scope":true,"expect":true,"allow_shrink":true,"multi_target":true}}'
                end },
                { "readable", "describe", function(mark: string): string
                    return '{"success":true,"target":"example:records","title":"Records","loadable":true,"columns":['
                        .. COLUMN .. "," .. person_col(mark) .. '],'
                        .. '"key":["name"],"unique":[["name"]],"columns_version":"schema-1","relations":[],'
                        .. '"pseudo_columns":["@run_id"],"data_version":"data-1",'
                        .. '"capabilities":{"aggregate":true,"join":"none","derived":false,'
                        .. '"filtered_aggregates":false,"window":[],"buckets":[],"text":[],"lineage":{"run_id":true},'
                        .. '"row_ids":false,"period_latest":false,"render":false},'
                        .. '"limits":{"max_rows":10,"default_rows":10,"max_groups":10,"max_joins":10,"max_in_values":10,'
                        .. '"max_lookup_keys":10,"max_period_in":10,"max_depth":10,"max_nodes":10,"max_select":10}}'
                end },
            }
            for _, spec in ipairs(outputs) do
                local contract = spec[1] :: string
                local method = spec[2] :: string
                local build = spec[3] :: (string) -> string
                local schema = definition(methods_of(contract)[method], "output_schemas")
                accepts_raw(schema, build('"person"'), contract .. "." .. method .. " filled_by person")
                for _, mark in ipairs({ '""', '"automatic"', "null" }) do
                    refuses_raw(schema, build(mark), contract .. "." .. method .. " bad filled_by " .. mark)
                end
            end
        end)

        test.it("validate loadable describe supports.merge flag", function()
            local text = definition(methods_of("loadable").describe, "output_schemas")
            local base = decode(LOAD_DESCRIPTION)
            -- A receiver from before the mode existed does not declare the flag.
            test.is_nil(base.supports.merge)
            accepts(text, merged(base, { success = true }), "describe without supports.merge")
            for _, value in ipairs({ "true", "false" }) do
                accepts_raw(text, '{"success":true,"columns":[' .. COLUMN .. '],"key":["name"],"columns_version":"schema-1",'
                    .. '"limits":{"max_batch_rows":100,"max_period_in":12,"abandon_after_ms":60000},'
                    .. '"supports":{"replace_scope":true,"expect":true,"allow_shrink":true,"multi_target":true,"merge":'
                    .. value .. "}}", "describe supports.merge=" .. value)
            end
            for _, value in ipairs({ '"yes"', "null", "1" }) do
                refuses_raw(text, '{"success":true,"columns":[' .. COLUMN .. '],"key":["name"],"columns_version":"schema-1",'
                    .. '"limits":{"max_batch_rows":100,"max_period_in":12,"abandon_after_ms":60000},'
                    .. '"supports":{"replace_scope":true,"expect":true,"allow_shrink":true,"multi_target":true,"merge":'
                    .. value .. "}}", "describe bad supports.merge=" .. value)
            end
        end)

        test.it("validate merge begin and append forms", function()
            local begin_in = definition(methods_of("loadable").begin, "input_schemas")
            accepts_raw(begin_in, example_text("loadable", "begin", 1), "begin without mode")
            accepts_raw(begin_in, '{"run":{"run_id":"run-1","source":{"kind":"file"}},'
                .. '"targets":[{"target":"example:records","columns_version":"schema-1","mode":"merge"}]}',
                "begin mode merge")
            for _, mode in ipairs({ '"append"', '""', "null", "true" }) do
                refuses_raw(begin_in, '{"run":{"run_id":"run-1","source":{"kind":"file"}},'
                    .. '"targets":[{"target":"example:records","columns_version":"schema-1","mode":' .. mode .. "}]}",
                    "begin bad mode " .. mode)
            end
            local append_in = definition(methods_of("loadable").append, "input_schemas")
            accepts_raw(append_in, '{"load_id":"load-1","target":"example:records","batch_index":1,'
                .. '"rows":[{"name":"sample"},{"name":"sample","decision":null},{"name":"sample","decision":""}]}',
                "append merge absent/null/empty cells")
        end)

        test.it("validate merge counts and existing commit answers", function()
            local methods = methods_of("loadable")
            local counts = { "inserted", "updated", "unchanged", "kept", "deleted" }
            local base_counts: { [string]: string } = {
                inserted = "1", updated = "2", unchanged = "3", kept = "4", deleted = "0",
            }
            local function build_merged(omit: string?, override_key: string?, override_val: string?): string
                local parts = { '"target":"' .. TARGET .. '"', '"result":"merged"' }
                for _, key in ipairs(counts) do
                    if key ~= omit then
                        local val = (key == override_key) and (override_val :: string) or base_counts[key]
                        parts[#parts + 1] = '"' .. key .. '":' .. val
                    end
                end
                return '{"success":true,"targets":[{' .. table.concat(parts, ",") .. "}]}"
            end
            for _, name in ipairs({ "commit", "rehearse" }) do
                local text = definition(methods[name], "output_schemas")
                accepts(text, merged(decode(RESULT), { success = true }), name .. " existing replaced result")
                accepts_raw(text, build_merged(nil, nil, nil), name .. " merged result")
                for _, count in ipairs(counts) do
                    refuses_raw(text, build_merged(count, nil, nil), name .. " merged missing " .. count)
                    for _, bad in ipairs({ "-1", "0.5", '"1"', "null" }) do
                        refuses_raw(text, build_merged(nil, count, bad),
                            name .. " merged " .. count .. "=" .. bad)
                    end
                end
            end
        end)

        test.it("validate merge and person column refusal examples", function()
            local cases: { { any } } = {
                { "loadable", "begin", "invalid_request", "unsupported_option", { option = "merge" } },
                { "loadable", "begin", "invalid_request", "run_targets_differ", {} },
                { "loadable", "begin", "invalid_request", "key_missing", {} },
                { "loadable", "append", "invalid_request", "person_column", { column = "decision" } },
                { "loadable", "commit", "invalid_request", "unsupported_option", { option = "merge" } },
                { "loadable", "commit", "conflict", "person_columns", {} },
                { "loadable", "commit", "conflict", "duplicate_key", {} },
                { "loadable", "commit", "invalid_request", "missing_value", { column = "name" } },
                { "loadable", "rehearse", "conflict", "person_columns", {} },
                { "definable", "define", "invalid_request", "person_column", { column = "name" } },
            }
            for _, item in ipairs(cases) do
                local contract = item[1] :: string
                local method = item[2] :: string
                local code = item[3] :: string
                local reason = item[4] :: string
                local extra = item[5] :: any
                local details = merged(extra, { reason = reason })
                local text = definition(methods_of(contract)[method], "output_schemas")
                accepts(text, {
                    success = false,
                    error = {
                        code = code,
                        message = "Refused",
                        scope = "flow",
                        retriable = false,
                        details = details,
                    },
                }, contract .. "." .. method .. " " .. code .. "/" .. reason)
            end
        end)
    end)
end

return { run = test.run_cases(define_tests) }
