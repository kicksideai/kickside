-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local funcs = require("funcs")
local json = require("json")
local uuid = require("uuid")
local child = require("child")
local identity = require("execution_identity")
local round_write = require("round_write")

local NS = "app.execution_root:"

local function service(id)
    return assert(assert(contract.get(id or "kickside.component:component_service")):open())
end

local function thread(args, method)
    local threads = service("kickside.core:threads")
    local request = {
        id = args.component_id,
        component_id = args.component_id,
        thread_id = not args.external_ref and args.component_id or nil,
        external_ref = args.external_ref,
        impl_id = args.impl_id or NS .. "projected",
        thread_class = "execution.root.thread",
        type = NS .. "probe_event",
        body = {},
    }
    local result, err = threads[method](threads, request)
    if err then return nil, err end
    return {component_id = result.component_id or result.thread_id or args.component_id}
end

local create_path = {
    register = function(args)
        return service():register({impl_id = args.impl_id or NS .. "plain", component_id = args.component_id,
            private_context = args.private_context})
    end,
    ["owned child"] = function(args)
        return child.register_owned_child({impl_id = NS .. "child", parent_id = args.custodian,
            component_id = args.component_id})
    end,
    ["root attachment"] = function(args)
        return child.register_root_attachment({impl_id = NS .. "plain", component_id = args.component_id},
            args.custodian, NS .. "plugin")
    end,
    import = function()
        return service():import({shell = assert(json.encode({schema_version = 1, impl_id = NS .. "plain"}))})
    end,
    ["thread create"] = function(args) return thread(args, "create") end,
    ["thread upsert"] = function(args) return thread(args, "upsert") end,
    ["thread natural upsert"] = function(args) return thread(args, "upsert") end,
    ["thread ensure"] = function(args) return thread(args, "ensure_thread") end,
    ["thread emit"] = function(args) return thread(args, "emit") end,
    ["singleton first touch"] = function(args) return thread(args, "emit") end,
}

local function create(args)
    return assert(create_path[args.path or "register"], args.path)(args)
end

local function work(args)
    local frame, err = identity.capture()
    if err then return nil, err end
    local result, read_err = service():get({component_id = args.component_id})
    if read_err then return nil, read_err end
    return {frame = frame, readable = result.success == true}
end

local function write_meta(args)
    return service():set_meta({component_id = args.component_id, fields = {probe = args.value}})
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

return {create = create, work = work, write_meta = write_meta, prepare = prepare,
    projection = projection, deliver = deliver, write = write}
