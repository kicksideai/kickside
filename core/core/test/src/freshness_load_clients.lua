-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local channel = require("channel")
local contract = require("contract")
local security = require("security")
local process = require("process")

local function main(args: table): (table?, error?)
    local definition = assert(contract.get("kickside.core:threads"))
    if args.reader then
        definition = definition:with_actor(assert(security.new_actor(args.reader, {security_groups = {}})))
            :with_scope(assert(security.named_scope("wippy.security:process")))
    end
    local threads = assert(definition:open())
    local results = {}
    local complete = channel.new(200)
    local waiting = {50, 50, 50, 50}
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
            complete:send({error = err, fold = (n - 1) % 4 + 1, covered = result and result.covered})
        end)
    end
    for finished = 1, 200 do
        local result = complete:receive()
        if finished == 1 then assert(process.send(args.observer, args.topic, {kind = "first answer"})) end
        if result.error then return nil, result.error end
        if not result.covered then return nil, errors.new("a caller returns uncovered") end
        local left = (waiting[result.fold] :: integer) - 1
        waiting[result.fold] = left
        if left == 0 then
            assert(process.send(args.observer, args.topic, {kind = "fold returned", fold = result.fold}))
        end
    end
    return results, nil
end

return {main = main}
