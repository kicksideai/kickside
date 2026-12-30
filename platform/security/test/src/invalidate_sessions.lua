local storage = require("store")
local time = require("time")
local function record(request, operation)
    local records, err = storage.get("app:invalidation_records")
    if err then return {success = false, error = tostring(err)} end
    local calls = records:get("calls") or {}
    calls[#calls + 1] = {reason = request.reason, operation = operation, groups = request.group_ids, deleted = request.deleted_group_ids}
    records:set("calls", calls)
    local fail_at = records:get("fail_at")
    local delay = records:get("delay")
    records:release()
    if delay then time.sleep(delay) end
    if fail_at == #calls then return {success = false, error = "invalidation unavailable"} end
    return {success = true}
end
return {
    run = function(request) return record(request, "session_revocation") end,
    fence = function(request) return record(request, "delegation_fencing") end,
}
