-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local banner = require("banner")

local PUBLIC_URL = "http://localhost:8085"
local PENDING = {state = "pending", loopback_setup = true, setup_scheme = "http", setup_ready = true}

local function with(overrides): banner.Info
    local info = {}
    for key, value in pairs(PENDING) do info[key] = value end
    for key, value in pairs(overrides) do info[key] = value end
    return info :: banner.Info
end

local function lines(text)
    local out = {}
    for line in text:gmatch("[^\n]+") do out[#out + 1] = line end
    return out
end

return {run = test.run_cases(function()
    test.describe("startup banner", function()
        test.it("names only the reconstructed origin and the setup path", function()
            local text, ready = banner.render(with({public_url = "http://LocalHost:8085/some/path"}))
            test.is_true(ready)
            test.eq(lines(text)[2], "  url: http://localhost:8085/setup")
        end)

        test.it("is six lines on a pending loopback instance with every fact", function()
            local text, ready = banner.render(with({public_url = PUBLIC_URL, data_dir = "./.wippy/", cwd = "/home/u/ks"}))
            test.is_true(ready)
            local out = lines(text)
            test.eq(#out, 6)
            test.eq(out[1], "KickSide is ready")
            test.eq(out[2], "  url: http://localhost:8085/setup")
            test.eq(out[3], "  next: " .. banner.CREATE_ADMIN)
            test.eq(out[4], "  data: /home/u/ks/.wippy (keep it)")
            test.eq(out[5], "  stop: press Ctrl-C in this window; KickSide runs only while it is open")
            test.eq(out[6], "  start: run the same command from the same folder")
        end)

        test.it("answers how to start again and the data folder in the words of the banner", function()
            for _, case in ipairs({
                {cwd = "/home/u/kickside", data_dir = "./.wippy/", data = "/home/u/kickside/.wippy"},
                {cwd = "C:\\Users\\u\\kickside", data_dir = "./.wippy/", data = "C:\\Users\\u\\kickside\\.wippy"},
                {cwd = "/app", data_dir = "/data", data = "/data"},
                {cwd = "/app"},
            }) do
                local info = with({public_url = PUBLIC_URL, data_dir = case.data_dir, cwd = case.cwd})
                local again = banner.start_again(info)
                test.eq(again.start, "run the same command from the same folder")
                test.eq(again.data, case.data)
                local text = banner.render(info)
                test.not_nil((text:find("  start: " .. again.start, 1, true)))
                if case.data then test.not_nil((text:find("  data: " .. case.data .. " (", 1, true))) end
            end
        end)

        test.it("keeps a relative data folder when the working directory is unknown", function()
            local text = banner.render(with({public_url = PUBLIC_URL, data_dir = "./.wippy/"}))
            test.eq(lines(text)[4], "  data: ./.wippy (keep it)")
        end)

        test.it("writes the data folder with the separator of the working directory", function()
            local unix = banner.render(with({public_url = PUBLIC_URL, data_dir = "./.wippy/", cwd = "/home/u/ks/"}))
            test.eq(lines(unix)[4], "  data: /home/u/ks/.wippy (keep it)")
            local windows = banner.render(with({public_url = PUBLIC_URL, data_dir = "./.wippy/", cwd = "C:\\Users\\u\\ks"}))
            test.eq(lines(windows)[4], "  data: C:\\Users\\u\\ks\\.wippy (keep it)")
            local absolute = banner.render(with({public_url = PUBLIC_URL, data_dir = "D:\\data\\ks", cwd = "C:\\Users\\u"}))
            test.eq(lines(absolute)[4], "  data: D:\\data\\ks (keep it)")
        end)

        test.it("says it is starting until the setup page is installed", function()
            local text, ready = banner.render(with({public_url = PUBLIC_URL, setup_ready = false}))
            test.is_false(ready)
            test.eq(lines(text)[1], "KickSide is starting")
            test.is_nil((text:find("/setup", 1, true)))
        end)

        test.it("guides an exposed pending instance to local browser setup", function()
            for _, case in ipairs({
                {loopback_setup = false, public_url = "http://10.0.0.5:8085"},
                {loopback_setup = false, public_url = PUBLIC_URL},
                {loopback_setup = true, public_url = "https://ks.example.com"},
                {loopback_setup = true, public_url = "https://localhost:8085"},
            }) do
                local text, ready = banner.render(with(case))
                test.is_true(ready)
                test.eq(lines(text)[2], "  next: " .. banner.EXPOSED)
            end
        end)

        test.it("explains a missing PUBLIC_API_URL on a loopback-bound instance", function()
            local text, ready = banner.render(with({public_url = nil}))
            test.is_true(ready)
            test.eq(lines(text)[2], "  next: " .. banner.NO_URL)
        end)

        test.it("is starting, never ready, while the web server does not listen", function()
            for _, case in ipairs({with({public_url = PUBLIC_URL, listening = false}), ({state = "sealed", public_url = PUBLIC_URL, listening = false} :: banner.Info)}) do
                local text, ready = banner.render(case)
                test.is_false(ready)
                test.eq(lines(text)[1], "KickSide is starting")
            end
        end)

        test.it("names the address of a web server that cannot listen", function()
            local text = banner.failure("127.0.0.1:8085", "address already in use")
            test.eq(lines(text)[1], "KickSide cannot start its web server on 127.0.0.1:8085: address already in use")
            test.not_nil((lines(text)[2]:find("next:", 1, true)))
        end)

        test.it("tells an established instance where to sign in", function()
            local text, ready = banner.render(({state = "sealed", public_url = PUBLIC_URL} :: banner.Info))
            test.is_true(ready)
            local out = lines(text)
            test.eq(out[2], "  url: " .. PUBLIC_URL)
            test.eq(out[3], "  next: " .. banner.SIGN_IN)
        end)
    end)
end)}
