-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local channel = require("channel")
local contract = require("contract")
local security = require("security")

local function main(args: table): (table?, error?)
    local definition = assert(contract.get("kickside.core:threads"))
    if args.reader then
        definition = definition:with_actor(assert(security.new_actor(args.reader, {security_groups = {}})))
            :with_scope(assert(security.named_scope("wippy.security:process")))
    end
    local threads = assert(definition:open())
    local results = {}
    local complete = channel.new(200)
    for n = 1, 200 do
        coroutine.spawn(function()
            local result, err = threads:await_projection({
                thread_id = args.thread_id,
                kind = "load",
                token = args.tokens[(n - 1) % 4 + 1],
            })
            if result then
                results[n] = {covered = result.covered, returned_at = time.now():unix_nano()}
            end
            complete:send({error = err})
        end)
    end
    for _ = 1, 200 do
        local result = complete:receive()
        if result.error then return nil, result.error end
    end
    return results, nil
end

return {main = main}
