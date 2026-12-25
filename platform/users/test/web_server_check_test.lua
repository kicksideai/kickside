-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local web_server = require("web_server")
local web_server_check = require("web_server_check")

local REASON = "KickSide cannot start its web server on 127.0.0.1:8085: address already in use"

-- driver runs the check against the given answers of the web server, one per look.
local function driver(answers: {any}, options: any?): any
    local opts = options or {}
    local looks = 0
    local lifecycle = {case_receive = function(): any return "lifecycle" end}
    local timer = {case_receive = function(): any return "timer" end}
    local deps = {
        web_server = {
            starts_with_boot = function(): boolean return opts.starts_with_boot ~= false end,
            state = function(): (boolean, string?)
                looks = looks + 1
                local answer = answers[looks] or answers[#answers]
                return answer.listening == true, answer.failure
            end,
        },
        process = {events = function(): any return lifecycle end},
        time = {after = function(): any return timer end},
        channel = {select = function(): any
            return {channel = opts.cancelled and lifecycle or timer}
        end},
    }
    return {deps = deps, looks = function(): number return looks end}
end

return {run = test.run_cases(function()
    test.describe("web server check", function()
        test.it("ends once the web server listens", function()
            local d = driver({{listening = false}, {listening = false}, {listening = true}})
            local result, err = web_server_check.run(d.deps)
            test.eq(result, 0)
            test.is_nil(err)
            test.eq(d.looks(), 3)
        end)

        test.it("fails with the reason of a web server that cannot listen", function()
            local d = driver({{listening = false}, {listening = false, failure = REASON}})
            local result, err = web_server_check.run(d.deps)
            test.is_nil(result)
            test.not_nil(err)
            test.eq(err:message(), REASON)
        end)

        test.it("ends when the start is cancelled", function()
            local result, err = web_server_check.run(driver({{listening = false}}, {cancelled = true}).deps)
            test.eq(result, 0)
            test.is_nil(err)
        end)

        test.it("does not wait for a web server that starts on request only", function()
            local d = driver({{listening = false}}, {starts_with_boot = false})
            test.eq(web_server_check.run(d.deps), 0)
            test.eq(d.looks(), 0)
        end)

        test.it("names the address and both ways to recover regardless of the error", function()
            local text = web_server.failure("127.0.0.1:8085", "address already in use")
            test.eq(text:match("^[^\n]+"), REASON)
            test.not_nil((text:find("\n  next: free this port", 1, true)))
            test.not_nil((text:find("--set vars.local_port=9090 --set vars.local_public_api_url=http://localhost:9090", 1, true)))

            local other = web_server.failure("127.0.0.1:8085", "permission denied")
            test.not_nil((other:find("\n  next: free this port", 1, true)))
            test.not_nil((other:find("--set vars.local_port=9090 --set vars.local_public_api_url=http://localhost:9090", 1, true)))

            local empty = web_server.failure(nil, nil)
            test.not_nil((empty:find("\n  next: free this port", 1, true)))
            test.not_nil((empty:find("--set vars.local_port=9090 --set vars.local_public_api_url=http://localhost:9090", 1, true)))
        end)

        test.it("is a boot gate", function()
            local entry, err = registry.get("kickside.users:web_server_check.service")
            test.is_nil(err)
            test.eq(entry.data.lifecycle.startup, "complete")
            test.is_true(entry.data.lifecycle.auto_start)
        end)

        test.it("runs on a process host of its own", function()
            local entry = assert(registry.get("kickside.users:web_server_check.service"))
            test.eq(entry.data.host, "kickside.users:boot_checks")
            local host = assert(registry.get("kickside.users:boot_checks"))
            test.eq(host.kind, "process.host")
            test.is_true(host.meta.private)
            test.is_true(host.data.lifecycle.auto_start)
        end)
    end)
end)}
