-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local json = require("json")

local ARRAY_MT = { __is_array = true }
local function arr(t: { any }): { any }
    return setmetatable(t, ARRAY_MT) :: any
end

local function is_array_value(value: any): boolean
    if type(value) ~= "table" then return false end
    local mt = getmetatable(value)
    if mt == ARRAY_MT then return true end
    local count = 0
    for k in pairs(value) do
        if type(k) ~= "number" or k < 1 or k ~= math.floor(k) then return false end
        count = count + 1
    end
    return count > 0 and count == #value
end

local function is_object_value(value: any): boolean
    if type(value) ~= "table" then return false end
    if getmetatable(value) == ARRAY_MT then return false end
    for k in pairs(value) do
        if type(k) ~= "string" then return false end
    end
    return true
end

local METHODS = {
    definable = { "types", "define", "remove" },
    editable = { "save" },
    loadable = { "list", "describe", "describe_scope", "begin", "append", "commit", "rehearse", "discard" },
    readable = { "list", "describe", "plan", "query", "lookup" },
}

local function resolve_pointer(root: table, ref: string): (any, string?)
    if ref:sub(1, 2) ~= "#/" then
        return nil, "external schema reference: " .. ref
    end
    local node: any = root
    for token in ref:sub(3):gmatch("[^/]+") do
        local key = token:gsub("~1", "/"):gsub("~0", "~")
        if type(node) ~= "table" or node[key] == nil then
            return nil, "unresolved schema reference: " .. ref
        end
        node = node[key]
    end
    return node, nil
end

local function check_refs(root: table, node: any): string?
    if type(node) ~= "table" then return nil end
    if type(node["$ref"]) == "string" then
        local _, err = resolve_pointer(root, node["$ref"])
        if err then return err end
    end
    for _, v in pairs(node) do
        local err = check_refs(root, v)
        if err then return err end
    end
    return nil
end

local function deep_eq(a: any, b: any): boolean
    if type(a) ~= type(b) then return false end
    if type(a) ~= "table" then return a == b end
    for k, v in pairs(a) do
        if not deep_eq(v, b[k]) then return false end
    end
    for k in pairs(b) do
        if a[k] == nil then return false end
    end
    return true
end

local function matches_pattern(value: string, pattern: string): boolean
    if pattern == "^[^\\s:]+:[^\\s:]+$" then
        return value:match("^[^%s:]+:[^%s:]+$") ~= nil
    elseif pattern == "^[a-z][a-z0-9_]{0,15}$" then
        return #value <= 16 and value:match("^[a-z][a-z0-9_]*$") ~= nil
    elseif pattern == "^[a-z][a-z0-9_]{0,40}$" then
        return #value <= 41 and value:match("^[a-z][a-z0-9_]*$") ~= nil
    end
    error("unsupported schema pattern in validator: " .. pattern)
end

local function matches_type(value: any, expected: string): boolean
    if expected == "object" then return is_object_value(value) end
    if expected == "array" then return is_array_value(value) end
    if expected == "string" then return type(value) == "string" end
    if expected == "boolean" then return type(value) == "boolean" end
    if expected == "null" then return value == nil end
    if expected == "integer" then return type(value) == "number" and value == math.floor(value) end
    if expected == "number" then return type(value) == "number" end
    error("unsupported schema type: " .. tostring(expected))
end

local function validate(root: table, schema: any, value: any): (boolean, string?)
    if schema == true then return true, nil end
    if schema == false then return false, "schema is false" end
    if type(schema) ~= "table" then return false, "invalid schema" end

    if type(schema["$ref"]) == "string" then
        local target, err = resolve_pointer(root, schema["$ref"])
        if err then return false, err end
        local ok, sub_err = validate(root, target, value)
        if not ok then return false, sub_err end
    end

    if schema.const ~= nil and not deep_eq(value, schema.const) then
        return false, "expected const " .. tostring(schema.const) .. ", got " .. tostring(value)
    end

    if schema.enum ~= nil then
        local found = false
        for _, candidate in ipairs(schema.enum) do
            if deep_eq(value, candidate) then found = true; break end
        end
        if not found then return false, "value not in enum: " .. tostring(value) end
    end

    if schema.type ~= nil then
        if type(schema.type) == "table" then
            local matched = false
            for _, t in ipairs(schema.type) do
                if matches_type(value, t) then matched = true; break end
            end
            if not matched then return false, "value does not match allowed types" end
        elseif not matches_type(value, schema.type) then
            return false, "expected type " .. tostring(schema.type) .. ", got " .. type(value)
        end
    end

    if type(value) == "string" then
        if schema.minLength ~= nil and #value < schema.minLength then
            return false, "string shorter than minLength " .. tostring(schema.minLength)
        end
        if schema.pattern ~= nil and not matches_pattern(value, schema.pattern) then
            return false, "string fails pattern " .. schema.pattern .. ": " .. value
        end
    end

    if type(value) == "number" then
        if schema.minimum ~= nil and value < schema.minimum then
            return false, "number below minimum " .. tostring(schema.minimum) .. ": " .. tostring(value)
        end
    end

    if is_array_value(value) then
        if schema.minItems ~= nil and #value < schema.minItems then
            return false, "array shorter than minItems " .. tostring(schema.minItems)
        end
        if schema.maxItems ~= nil and #value > schema.maxItems then
            return false, "array longer than maxItems " .. tostring(schema.maxItems)
        end
        if schema.items ~= nil then
            for i, item in ipairs(value) do
                local ok, err = validate(root, schema.items, item)
                if not ok then return false, "[" .. tostring(i) .. "]: " .. tostring(err) end
            end
        end
    end

    if is_object_value(value) then
        local props = schema.properties or {}
        if schema.required ~= nil then
            for _, key in ipairs(schema.required) do
                if value[key] == nil then
                    return false, "missing required property: " .. tostring(key)
                end
            end
        end
        local prop_count = 0
        for key, val in pairs(value) do
            prop_count = prop_count + 1
            if schema.propertyNames ~= nil then
                local ok, err = validate(root, schema.propertyNames, key)
                if not ok then return false, "property name " .. tostring(key) .. ": " .. tostring(err) end
            end
            if props[key] ~= nil then
                local ok, err = validate(root, props[key], val)
                if not ok then return false, key .. ": " .. tostring(err) end
            elseif schema.additionalProperties == false then
                return false, "additional property not allowed: " .. tostring(key)
            elseif type(schema.additionalProperties) == "table" then
                local ok, err = validate(root, schema.additionalProperties, val)
                if not ok then return false, key .. ": " .. tostring(err) end
            end
        end
        if schema.minProperties ~= nil and prop_count < schema.minProperties then
            return false, "object has fewer than minProperties " .. tostring(schema.minProperties)
        end
        if schema.maxProperties ~= nil and prop_count > schema.maxProperties then
            return false, "object has more than maxProperties " .. tostring(schema.maxProperties)
        end
        if schema.dependentRequired ~= nil then
            for key, deps in pairs(schema.dependentRequired) do
                if value[key] ~= nil then
                    for _, dep in ipairs(deps) do
                        if value[dep] == nil then
                            return false, tostring(key) .. " requires " .. tostring(dep)
                        end
                    end
                end
            end
        end
    end

    if schema["not"] ~= nil then
        local matched = validate(root, schema["not"], value)
        if matched then return false, "matched forbidden 'not' schema" end
    end

    if schema.allOf ~= nil then
        for _, sub in ipairs(schema.allOf) do
            local ok, err = validate(root, sub, value)
            if not ok then return false, err end
        end
    end

    if schema.anyOf ~= nil then
        local matched = false
        for _, sub in ipairs(schema.anyOf) do
            if validate(root, sub, value) then matched = true; break end
        end
        if not matched then return false, "matched no anyOf branch" end
    end

    if schema.oneOf ~= nil then
        local matches = 0
        for _, sub in ipairs(schema.oneOf) do
            if validate(root, sub, value) then matches = matches + 1 end
        end
        if matches ~= 1 then return false, "expected exactly 1 oneOf match, got " .. tostring(matches) end
    end

    if schema["if"] ~= nil then
        if validate(root, schema["if"], value) then
            if schema["then"] ~= nil then
                local ok, err = validate(root, schema["then"], value)
                if not ok then return false, err end
            end
        elseif schema["else"] ~= nil then
            local ok, err = validate(root, schema["else"], value)
            if not ok then return false, err end
        end
    end

    return true, nil
end

local function load_schemas(name: string): { [string]: table }
    local entry, err = registry.get("kickside.data:" .. name)
    test.is_nil(err, tostring(err))
    test.not_nil(entry)
    test.eq(entry.kind, "contract.definition", name .. " is not a contract")
    local methods = (entry :: any).methods or (entry.data and entry.data.methods) or {}
    local expected = METHODS[name]
    test.eq(#methods, #expected, name .. " method count")
    local out: { [string]: table } = {}
    for i, method in ipairs(methods) do
        test.eq(method.name, expected[i], name .. " method order")
        for _, side in ipairs({ "input_schemas", "output_schemas" }) do
            local list = method[side]
            test.eq(#list, 1, name .. "." .. method.name .. " " .. side)
            test.eq(list[1].format, "application/schema+json")
            local decoded, decode_err = json.decode(list[1].definition)
            test.is_nil(decode_err, tostring(decode_err))
            test.eq(decoded.type, "object")
            local ref_err = check_refs(decoded, decoded)
            test.is_nil(ref_err, name .. "." .. method.name .. ": " .. tostring(ref_err))
            out[method.name .. ":" .. side] = decoded
        end
    end
    return out
end

local function check_case(schema: table, value: any, accepted: boolean, label: string)
    local ok, err = validate(schema, schema, value)
    if accepted then
        test.is_true(ok, label .. ": " .. tostring(err))
    else
        test.is_false(ok, label .. ": accepted invalid input")
    end
end

local function copy_with(base: table, patch: table): table
    local out = {}
    for k, v in pairs(base) do out[k] = v end
    for k, v in pairs(patch) do out[k] = v end
    return out
end

local function define_tests()
    test.describe("data contract schema boundaries", function()
        test.it("enforces all definable, editable, loadable, and readable boundary payloads and refs", function()
            local specs = {
                definable = load_schemas("definable"),
                editable = load_schemas("editable"),
                loadable = load_schemas("loadable"),
                readable = load_schemas("readable"),
            }
            local checked = 0
            for _, methods in pairs(specs) do
                for _ in pairs(methods) do checked = checked + 1 end
            end
            test.eq(checked, 34)

            local target = "northwind:packing"
            local column = { name = "amount", type = "receiver_money", options = { scale = 2 } }
            local define = specs.definable["define:input_schemas"]
            test.is_nil(define.properties.columns.items.properties.type.enum)
            check_case(define, { target = target, columns = arr({ column }), dry_run = true }, true, "alter target")
            check_case(define, { code = "packing", title = "Packing", columns = arr({ column }) }, true, "create target")
            check_case(define, { target = target, description = "Packing amounts" }, true, "describe target")
            for _, bad in ipairs({
                { columns = arr({ column }) },
                { code = "packing", columns = arr({ column }) },
                { target = target, code = "packing", title = "Packing", columns = arr({ column }) },
                { target = target, code = "packing", columns = arr({ column }) },
            }) do
                check_case(define, bad, false, "define selects one named target")
            end

            local remove = assert(specs.definable["remove:input_schemas"], "missing remove input schema")
            check_case(remove, { target = target }, true, "remove target")
            for _, bad in ipairs({
                {},
                { target = "packing" },
                { target = target, columns = arr({ column }) },
            }) do
                check_case(remove, bad, false, "remove selects one target identity")
            end

            local save = assert(specs.editable["save:input_schemas"], "missing save input schema")
            check_case(save, { target = target, values = { amount = 10, note = "ok", verified = true } }, true,
                "save new row")
            check_case(save, {
                target = target,
                id = "row-1",
                values = { note = "updated" },
                expected = { note = "ok" },
            }, true, "save changed row")
            for _, bad in ipairs({
                { values = { note = "ok" } },
                { target = target, id = "row-1", values = { note = "ok" } },
                { target = target, expected = { note = "ok" }, values = { note = "ok" } },
                { target = target, values = { note = arr({ "ok" }) } },
            }) do
                check_case(save, bad, false, "save enforces target, paired id/expected, and scalar cells")
            end

            local append = assert(specs.loadable["append:input_schemas"], "missing append input schema")
            local batch = { load_id = "northwind-load", target = target, batch_index = 1, rows = arr({ { amount = 4869 } }) }
            check_case(append, batch, true, "append rows")
            check_case(append, copy_with(batch, { batch_index = 0 }), false, "append indexes start at one")

            local commit = assert(specs.loadable["commit:input_schemas"], "missing commit input schema")
            for _, scope in ipairs({ { all = true }, { period_in = arr({ "2026-10" }) } }) do
                check_case(commit, { load_id = "northwind-load", targets = arr({ { target = target, replace_scope = scope } }) }, true, "replace scope")
            end
            for _, scope in ipairs({ {}, { all = true, period_in = arr({ "2026-10" }) }, { period_in = arr({}) } }) do
                check_case(commit, { load_id = "northwind-load", targets = arr({ { target = target, replace_scope = scope } }) }, false, "replace scope selects one boundary")
            end

            test.is_true(deep_eq(specs.readable["plan:input_schemas"], specs.readable["query:input_schemas"]),
                "plan and query share the request grammar")
            local query = {
                from = { target = target },
                select = arr({ { expr = { col = "amount" } } }),
                where = { op = "gte", args = arr({ { col = "amount" }, { param = "minimum" } }) },
                params = { minimum = 0 },
                limit = 10,
            }
            for _, method in ipairs({ "plan", "query" }) do
                local schema = specs.readable[method .. ":input_schemas"]
                check_case(schema, query, true, method .. " structural query")
                for _, bad in ipairs({
                    copy_with(query, { sql = "select * from packing" }),
                    copy_with(query, { select = arr({ { expr = "amount" } }) }),
                    copy_with(query, { select = arr({ { expr = { fn = "execute_sql", args = arr({}) } } }) }),
                    copy_with(query, { limit = 0 }),
                    copy_with(query, { from_ = { target = target } }),
                }) do
                    check_case(schema, bad, false, method .. " rejects invalid bounds and raw SQL")
                end
            end

            local err_obj = { code = "invalid_request", message = "Invalid request", retriable = false, scope = "flow" }
            for name, methods in pairs(specs) do
                for key, schema in pairs(methods) do
                    if key:sub(-14) == "output_schemas" then
                        check_case(schema, { success = false, error = err_obj }, true, name .. "." .. key .. " returns DataError")
                        check_case(schema, { success = false }, false, name .. "." .. key .. " requires error")
                        check_case(schema, { success = true, error = err_obj }, false, name .. "." .. key .. " separates success and error")
                        check_case(schema, { success = false, error = copy_with(err_obj, { retry_after_ms = -1 }) }, false,
                            name .. "." .. key .. " rejects negative retry_after_ms")
                    end
                end
            end
        end)

        test.it("reports missing internal schema references", function()
            local readable = load_schemas("readable")
            local query = readable["query:input_schemas"]
            local old_ref = query.properties.from["$ref"]
            query.properties.from["$ref"] = "#/$defs/MissingSource"
            local ref_err = check_refs(query, query)
            query.properties.from["$ref"] = old_ref
            test.not_nil(ref_err)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
