-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local local_request = require("local_request")
local console = require("console")

local PUBLIC_URL = "http://localhost:8085"

local function request(values)
    local fields = {
        host = "localhost:8085",
        remote = "127.0.0.1:50123",
        headers = {["Content-Type"] = "application/json", ["Origin"] = "http://localhost:8085"},
    }
    for key, value in pairs(values or {}) do fields[key] = value end
    return {
        host = function() return fields.host end,
        remote_addr = function() return fields.remote end,
        headers = function() return fields.headers end,
        header = function(_, name)
            for key, value in pairs(fields.headers) do
                if key:lower() == name:lower() then return value end
            end
            return nil
        end,
    }
end

local function headers(extra)
    local out = {["Content-Type"] = "application/json", ["Origin"] = "http://localhost:8085"}
    for key, value in pairs(extra) do out[key] = value end
    return out
end

local function refused(reason, req, public_url)
    local allowed, why = local_request.allows(req, public_url or PUBLIC_URL)
    test.is_false(allowed)
    test.eq(why, reason)
end

return {run = test.run_cases(function()
    test.describe("local setup request", function()
        test.it("accepts a direct same-origin JSON request for every literal loopback host", function()
            for _, case in ipairs({
                {host = "localhost:8085", remote = "127.0.0.1:50123"},
                {host = "127.0.0.1:8085", remote = "127.0.0.1:50123"},
                {host = "[::1]:8085", remote = "[::1]:50123"},
            }) do
                local req = request({host = case.host, remote = case.remote,
                    headers = {["Content-Type"] = "application/json", ["Origin"] = "http://" .. case.host}})
                test.is_true(local_request.allows(req, "http://" .. case.host), case.host)
            end
        end)

        test.it("refuses a non-loopback public URL", function()
            for _, url in ipairs({"http://kickside.example.com", "https://192.168.1.20:8085", "http://127.0.0.2:8085", ""}) do
                refused("public_url", request(), url)
            end
        end)

        test.it("admits only a loopback peer address", function()
            for _, case in ipairs({
                {remote = "127.0.0.1:50123", allowed = true},
                {remote = "[::1]:50123", allowed = true},
                {remote = "10.0.0.5:50123"},
                {remote = "192.168.1.20:50123"},
                {remote = "127.0.0.2:50123"},
                {remote = "0.0.0.0:50123"},
                {remote = "[fe80::1]:50123"},
                {remote = "[::ffff:127.0.0.1]:50123"},
                {remote = "::1:50123"},
                {remote = "127.0.0.1"},
                {remote = "localhost:50123"},
                {remote = ""},
            }) do
                local allowed, why = local_request.allows(request({remote = case.remote}), PUBLIC_URL)
                test.eq(allowed, case.allowed == true, case.remote)
                if not case.allowed then test.eq(why, "remote_addr", case.remote) end
            end
        end)

        test.it("refuses every proxy header in any letter case, even with an empty value", function()
            for _, name in ipairs({"Forwarded", "forwarded", "FORWARDED", "Via", "VIA", "vIa",
                "X-Forwarded-For", "x-forwarded-for", "X-FORWARDED-HOST", "X-Forwarded-Proto",
                "x-forwarded-port", "X-Forwarded-Prefix", "X-Real-IP", "x-real-ip", "X-REAL-IP",
                "CF-Connecting-IP", "cf-connecting-ip", "Cf-Connecting-Ip"}) do
                for _, value in ipairs({"127.0.0.1", ""}) do
                    refused("forwarded", request({headers = headers({[name] = value})}))
                end
            end
        end)

        test.it("admits only an application/json content type", function()
            for _, case in ipairs({
                {value = "application/json", allowed = true},
                {value = "APPLICATION/JSON", allowed = true},
                {value = "Application/Json", allowed = true},
                {value = "text/plain"},
                {value = "application/x-www-form-urlencoded"},
                {value = "multipart/form-data"},
                {value = "application/json; charset=utf-8"},
                {value = "application/jsonp"},
                {value = "text/json"},
                {value = " application/json"},
                {value = ""},
            }) do
                local allowed, why = local_request.allows(request({headers = headers({["Content-Type"] = case.value})}), PUBLIC_URL)
                test.eq(allowed, case.allowed == true, case.value)
                if not case.allowed then test.eq(why, "content_type", case.value) end
            end
            refused("content_type", request({headers = {["Origin"] = "http://localhost:8085"}}))
        end)

        test.it("refuses a Host that is not the configured loopback authority", function()
            for _, host in ipairs({"kickside.local:8085", "localhost", "127.0.0.1",
                "localhost:0", "localhost:99999", "localhost:08085", "127.0.0.1.nip.io:8085", "::1:8085"}) do
                refused("host", request({host = host, headers = headers({["Origin"] = "http://" .. host})}))
            end
        end)

        test.it("refuses an Origin that is not the literal http Host", function()
            for _, origin in ipairs({"null", "http://127.0.0.1:8085", "https://localhost:8085",
                "http://localhost:8085/", "http://localhost:8086"}) do
                refused("origin", request({headers = headers({["Origin"] = origin})}))
            end
            refused("origin", request({headers = {["Content-Type"] = "application/json"}}))
        end)
    end)

    test.describe("canonical origins", function()
        -- Each case: configured PUBLIC_API_URL, the request's Host and Origin,
        -- whether account creation is allowed, and where GET /setup continues.
        local CASES = {
            {url = "http://localhost:8085", host = "localhost:8085", origin = "http://localhost:8085", allowed = true},
            {url = "http://localhost:8085", host = "LOCALHOST:8085", origin = "http://LocalHost:8085", allowed = true},
            {url = "http://localhost", host = "localhost", origin = "http://localhost", allowed = true},
            {url = "http://localhost:80", host = "localhost", origin = "http://localhost", allowed = true},
            {url = "http://localhost", host = "localhost:80", origin = "http://localhost:80", allowed = true},
            {url = "https://[::1]:443", host = "[::1]", origin = "https://[::1]", allowed = true},
            {url = "https://[::1]", host = "[::1]:443", origin = "https://[::1]:443", allowed = true},
            {url = "http://[::1]:9000/base", host = "[::1]:9000", origin = "http://[::1]:9000", allowed = true},
            {url = "https://localhost", host = "localhost", origin = "http://localhost", allowed = false, reason = "origin"},
            {url = "http://localhost:8085", host = "127.0.0.1:8085", origin = "http://127.0.0.1:8085",
                allowed = false, reason = "host", continues = "http://localhost:8085"},
            {url = "http://localhost", host = "localhost:8085", origin = "http://localhost:8085",
                allowed = false, reason = "host", continues = "http://localhost"},
            {url = "https://[::1]:443", host = "[::1]:8443", origin = "https://[::1]:8443",
                allowed = false, reason = "host", continues = "https://[::1]"},
            {url = "http://localhost:08085", host = "localhost:8085", origin = "http://localhost:8085",
                allowed = false, reason = "public_url"},
            {url = "http://[::1]:8085", host = "[::1]:8085", origin = "http://[::1]:8085", allowed = true},
            {url = "http://[::1]:8085", host = "::1:8085", origin = "http://[::1]:8085", allowed = false, reason = "host"},
            {url = "http://127.0.0.1:8085", host = "127.0.0.1:8085", origin = "http://127.0.0.1:8085", allowed = true},
            {url = "http://127.0.0.1:8085", host = "localhost:8085", origin = "http://localhost:8085",
                allowed = false, reason = "host", continues = "http://127.0.0.1:8085"},
            {url = "http://localhost:8085", host = "localhost:8085", origin = "http://127.0.0.1:8085",
                allowed = false, reason = "origin"},
            {url = "http://localhost:8085", host = "localhost:8085", origin = "http://localhost",
                allowed = false, reason = "origin"},
            -- A host name with one trailing dot names the same host.
            {url = "http://localhost:8085", host = "localhost.:8085", origin = "http://localhost.:8085", allowed = true},
            {url = "http://localhost:8085", host = "LocalHost.:8085", origin = "http://LOCALHOST.:8085", allowed = true},
            {url = "http://localhost:8085", host = "localhost:8085", origin = "http://localhost.:8085", allowed = true},
            {url = "http://localhost.:8085/", host = "localhost:8085", origin = "http://localhost:8085", allowed = true},
            {url = "http://localhost", host = "localhost.", origin = "http://localhost.", allowed = true},
            {url = "http://localhost:8085", host = "localhost..:8085", origin = "http://localhost:8085",
                allowed = false, reason = "host"},
            {url = "http://localhost:8085", host = "localhost:8085", origin = "http://localhost..:8085",
                allowed = false, reason = "origin"},
            {url = "http://localhost:8085", host = ".:8085", origin = "http://localhost:8085",
                allowed = false, reason = "host"},
            -- An IP literal takes no trailing dot.
            {url = "http://127.0.0.1:8085", host = "127.0.0.1.:8085", origin = "http://127.0.0.1:8085",
                allowed = false, reason = "host"},
            {url = "http://127.0.0.1:8085", host = "127.0.0.1:8085", origin = "http://127.0.0.1.:8085",
                allowed = false, reason = "origin"},
            {url = "http://127.0.0.1.:8085", host = "127.0.0.1:8085", origin = "http://127.0.0.1:8085",
                allowed = false, reason = "public_url"},
        }

        test.it("allows creation and picks the redirect from one canonical comparison", function()
            for _, case in ipairs(CASES) do
                local peer = case.host:sub(1, 1) == "[" and "[::1]:50123" or "127.0.0.1:50123"
                local req = request({host = case.host, remote = peer,
                    headers = {["Content-Type"] = "application/json", ["Origin"] = case.origin}})
                local allowed, why = local_request.allows(req, case.url)
                test.eq(allowed, case.allowed, case.url .. " " .. case.host)
                if not case.allowed then test.eq(why, case.reason, case.url .. " " .. case.host) end
                test.eq(local_request.elsewhere(req, case.url), case.continues, case.url .. " " .. case.host)
            end
        end)

        test.it("writes the console origin from the same canonical form", function()
            test.eq(local_request.loopback_origin("http://localhost:80/"), "http://localhost")
            test.eq(local_request.loopback_origin("https://[::1]:443"), "https://[::1]")
            test.is_nil(local_request.loopback_origin("http://localhost:08085"))
            test.eq(local_request.loopback_origin("http://LocalHost.:8085/"), "http://localhost:8085")
            test.is_nil(local_request.loopback_origin("http://127.0.0.1.:8085"))
        end)
    end)

    test.describe("configured origin", function()
        test.it("sends a local visit through another loopback name to the configured origin", function()
            local req = request({host = "127.0.0.1:8085", headers = headers({["Origin"] = "http://127.0.0.1:8085"})})
            test.eq(local_request.elsewhere(req, PUBLIC_URL), "http://localhost:8085")
            test.is_nil(local_request.elsewhere(request(), PUBLIC_URL))
            test.is_nil(local_request.elsewhere(request({remote = "10.0.0.5:50123"}), PUBLIC_URL))
        end)

        test.it("refuses account creation from another loopback origin than the configured one", function()
            refused("host", request({host = "127.0.0.1:8085", headers = headers({["Origin"] = "http://127.0.0.1:8085"})}))
            refused("host", request({host = "localhost:8086", headers = headers({["Origin"] = "http://localhost:8086"})}))
        end)
    end)

    test.describe("public URL", function()
        test.it("reconstructs the origin of a loopback URL from its whole authority", function()
            test.eq(local_request.loopback_origin("http://LOCALHOST:8085/"), "http://localhost:8085")
            test.eq(local_request.loopback_origin("https://127.0.0.1"), "https://127.0.0.1")
            test.eq(local_request.loopback_origin("http://[::1]:9000/base"), "http://[::1]:9000")
        end)

        test.it("refuses userinfo, authority suffixes, invalid ports and other schemes", function()
            for _, url in ipairs({
                "http://localhost@evil.example:8085",
                "http://user:pass@localhost:8085",
                "http://localhost.evil.example:8085",
                "http://localhost:8085evil",
                "http://localhost:99999",
                "http://localhost:0",
                "http://localhost:",
                "http://localhost:8085?next=evil",
                "http://localhost:8085#x",
                "ftp://localhost:8085",
                "localhost:8085",
                "http://evil.example",
            }) do
                test.is_nil(local_request.loopback_origin(url), url)
                test.is_false(local_request.is_loopback_url(url), url)
            end
        end)

        test.it("prints only the reconstructed origin", function()
            local lines = console.lines({state = "pending", loopback_setup = true}, "http://LocalHost:8085/some/path")
            test.eq(lines[1], "KickSide is ready: open http://localhost:8085/setup to create the administrator account")
        end)
    end)

    test.describe("console lines", function()
        test.it("names the setup page on a loopback-bound pending instance", function()
            local lines = console.lines({state = "pending", loopback_setup = true}, PUBLIC_URL)
            test.eq(#lines, 1)
            test.eq(lines[1], "KickSide is ready: open http://localhost:8085/setup to create the administrator account")
        end)

        test.it("guides an exposed pending instance to local browser setup", function()
            for _, case in ipairs({
                {state = {state = "pending", loopback_setup = false}, url = "http://10.0.0.5:8085"},
                {state = {state = "pending", loopback_setup = false}, url = PUBLIC_URL},
                {state = {state = "pending", loopback_setup = true}, url = "https://ks.example.com"},
            }) do
                local lines = console.lines(case.state, case.url)
                test.eq(#lines, 1)
                test.eq(lines[1], "Browser setup requires a direct connection from this machine. Restart with the same data, "
                    .. "a loopback-only bind and a loopback PUBLIC_API_URL. Open /setup on the host, then restore the original settings.")
            end
        end)

        test.it("explains a missing PUBLIC_API_URL on a loopback-bound instance", function()
            local lines = console.lines({state = "pending", loopback_setup = true}, nil)
            test.eq(#lines, 1)
            test.eq(lines[1], console.NO_URL)
        end)

        test.it("prints nothing on a sealed instance", function()
            test.eq(#console.lines({state = "sealed", loopback_setup = true}, PUBLIC_URL), 0)
            test.eq(#console.lines({state = "sealed", loopback_setup = false}, PUBLIC_URL), 0)
        end)
    end)
end)}
