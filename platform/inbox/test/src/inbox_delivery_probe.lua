local events = require("inbox_events")
local resolve = require("inbox_resolve")

local function run(input: any): any
    if input.operation == "create" then
        local id, create_err = events.create({
            id = input.id,
            item_type = input.item_type,
            title = input.title,
            content = input.content,
            metadata = input.metadata,
        })
        if create_err then return nil, create_err end
        return { id = id }, nil
    end
    if input.operation == "resolve" then
        return resolve.apply(input.id, input.action or "dismiss", input.form or {})
    end
    if input.operation == "close" then
        local id, err = events.resolve_aggregate({ source_id = input.source_id, aggregate_key = input.aggregate_key,
            idempotency_key = input.delivery, metadata = input.metadata })
        if err then return nil, err end
        return { id = id }
    end
    if input.operation == "close" then
        local id, err = events.resolve_aggregate({ source_id = input.source_id, aggregate_key = input.aggregate_key,
            idempotency_key = input.delivery, metadata = input.metadata })
        if err then return nil, err end
        return { id = id }
    end
    local id, create_err = events.create({ id = input.id, item_type = "notice", title = "Early deletion",
        content = "Durable body", idempotency_key = input.id .. ":create" })
    if create_err then return nil, create_err end
    if not id then return nil, errors.new({ kind = errors.INTERNAL, message = "create returns no item id" }) end
    local get = events.get
    events.get = function() return nil, nil end
    local ok, err = events.delete(id, input.id .. ":delete")
    events.get = get
    return { deleted = ok, error_kind = err and errors.is(err, errors.NOT_FOUND) or false }
end
return { run = run }
