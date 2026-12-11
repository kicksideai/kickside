-- The kind's round consumer dispatches through round_write: the shared fence,
-- live identity recheck, destination capacity and declared delivery semantics.
local task = require("recurring_task")
local round_write = require("round_write")
local classification = require("failure_classification")
local component = require("component")
local security = require("security")
local logger = require("logger"):named("automation.task")

local function notify_owner(drive, item, title, failure)
    local actor = security.actor()
    local rows, read_err = component.query({ component_ids = { drive.automation_id }, include = { meta = true } })
    local meta = rows and rows[1] and rows[1].meta
    if read_err or not actor or not meta or meta.owner ~= actor:id() then
        -- The Inbox sink delivers to the ambient actor. The post-commit task
        -- status notification still reaches the owner for delegated execution.
        return
    end
    local sink, err = round_write.describe_sink("kickside.inbox.sink:inbox_item")
    if not sink then
        logger:warn("could not open task failure Inbox delivery", { automation_id = drive.automation_id, error = tostring(err) })
        return
    end
    local keys = round_write.keys(drive, item, "agent_iteration_limit")
    local notice = round_write.write(sink, {
        config = { title = title .. " failed" }, sink_op = "upsert",
        input = { content = failure.message, content_type = "text/plain" },
        identity_key = keys.identity_key, idempotency_key = keys.idempotency_key,
        max_destination_slots = sink.destination_slots, known_slots = 0,
    }, drive, item)
    if notice.state ~= "delivered" then
        logger:warn("task failure Inbox delivery did not complete", { automation_id = drive.automation_id, state = notice.state })
    end
end

local function deliver(request)
    local target, target_err = task.target(request.config.target)
    if target_err then return nil, target_err end
    local sink, sink_err = round_write.describe_sink(target.port)
    if sink_err or not sink then return nil, sink_err end
    local d = request.drive
    local out = { delivered_items = {}, skipped_items = {}, waiting_items = {}, uncertain_items = {}, failed_items = {} }
    for _, item in ipairs(request.items) do
        local keys = round_write.keys(d, item)
        local result = round_write.write(sink, {
            config = target.config, sink_op = "upsert", input = target.input,
            identity_key = keys.identity_key, idempotency_key = keys.idempotency_key,
            max_destination_slots = sink.destination_slots, known_slots = 0,
        }, d, item)
        if result.state == "delivered" then
            out.delivered_items[#out.delivered_items + 1] = { key = item.delivery_key,
                receipts = result.receipts }
        elseif result.state == "waiting" then
            out.waiting_items[#out.waiting_items + 1] = { key = item.delivery_key, retry_after_ms = result.retry_after_ms }
        elseif result.state == "uncertain" then
            out.uncertain_items[#out.uncertain_items + 1] = { key = item.delivery_key }
        else
            local failure = classification.classify(result.error)
            if failure.kind == errors.PERMISSION_DENIED then
                return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = failure.message,
                    retryable = false, details = { error_kind = "access" } })
            end
            if classification.agent_iteration_limit(failure) then
                notify_owner(d, item, request.config.title or "Agent task", failure)
            end
            out.failed_items[#out.failed_items + 1] = { key = item.delivery_key, error = result.error }
        end
    end
    return out, nil
end
return { deliver = deliver }
