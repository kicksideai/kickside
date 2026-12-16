local contract = require("contract")
local funcs = require("funcs")
local json = require("json")
local uuid = require("uuid")
local child = require("child")
local identity = require("execution_identity")
local round_write = require("round_write")

local NS = "app.execution_root:"

local function service()
    return assert(assert(contract.get("kickside.component:component_service")):open())
end

local function create(args)
    if args.path == "owned child" then
        return child.register_owned_child({impl_id = NS .. "child", parent_id = args.custodian})
    end
    if args.path == "root attachment" then
        return child.register_root_attachment({impl_id = NS .. "plain", component_id = uuid.v7()},
            args.custodian, NS .. "plugin")
    end
    if args.path == "declared create" then
        local result, err = funcs.call("kickside.automation.agent:automations_manage",
            {action = "install", type = NS .. "automation", input = {}})
        if err then return nil, err end
        if not result.success then return result end
        return {success = true, component_id = result.id}
    end
    if args.path == "import" then
        return service():import({shell = assert(json.encode({schema_version = 1, impl_id = NS .. "plain"}))})
    end
    return service():register({impl_id = args.impl_id or NS .. "plain"})
end

local function work(args)
    local frame, err = identity.capture()
    if err then return nil, err end
    local result, read_err = service():get({component_id = args.component_id})
    if read_err then return nil, read_err end
    assert(result.success, tostring(result.error))
    assert(result.component_id == frame.component_id, "deferred work ran under a different component root")
    return result.component_id
end

local function prepare(input)
    local source = {source_kind = "none"}
    if input.timer then
        source = {source_kind = "timer", schedule = {type = "interval", expression = "1h"}}
    end
    return {state = {}, metadata = {title = "Deferred work"}, source = source}
end

local function deliver(request)
    local sink = assert(round_write.describe_sink(NS .. "sink"))
    local delivered, failed = {}, {}
    for _, item in ipairs(request.items) do
        local keys = round_write.keys(request.drive, item)
        local outcome = round_write.write(sink, {config = {}, sink_op = "upsert",
            input = request.config, identity_key = keys.identity_key, idempotency_key = keys.idempotency_key},
            request.drive, item)
        if outcome.state == "delivered" then
            delivered[#delivered + 1] = {key = item.delivery_key, receipts = outcome.receipts}
        else
            failed[#failed + 1] = {key = item.delivery_key, error = outcome.error}
        end
    end
    return {delivered_items = delivered, failed_items = failed}
end

local function write(request)
    if request.input.spawn then
        local child, err = funcs.call("kickside.automation.agent:automations_manage",
            {action = "install", type = NS .. "automation", input = {timer = true}})
        if err then return nil, err end
        assert(child.success, tostring(child.error))
        return {success = true, dest_ref = {id = child.id}}
    end
    return {success = true, dest_ref = {id = request.origin}}
end

local function projection()
    return {}
end

return {create = create, work = work, prepare = prepare, projection = projection, deliver = deliver, write = write}
