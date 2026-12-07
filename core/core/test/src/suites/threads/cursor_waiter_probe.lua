local contract = require("contract")
local funcs = require("funcs")
local time = require("time")

local function run(args: table): (table?, error?)
    local threads = assert(assert(contract.get("kickside.core:threads")):open())
    local observation = assert(threads:observe_projection({thread_id = args.thread_id,
        kind = args.kind, projection_key = args.projection_key, cursor_key = args.cursor_key, through = "head"}))
    local future = assert(funcs.new():async("kickside.core.threads:await_projection_method", {
        thread_id = args.thread_id, token = observation.token, deadline = time.now():add("5s"):format_rfc3339(),
    }))
    time.sleep("100ms")
    local paused, pause_err = threads:pause_projection(args)
    if pause_err then return nil, pause_err end
    assert(select(2, future:response():receive()))
    local _, wait_err = future:result()
    return {paused = paused, reason = wait_err and wait_err:details() and wait_err:details().reason}, nil
end

return {run = run}
