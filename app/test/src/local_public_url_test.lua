-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local local_public_url = require("local_public_url")

local function define_tests()
    test.describe("local public URL default", function()
        test.it("follows the gateway port when PUBLIC_API_URL default is empty", function()
            test.eq(local_public_url.derive("", "127.0.0.1:9090"), "http://localhost:9090")
            test.eq(local_public_url.derive("", ":9090"), "http://localhost:9090")
            test.eq(local_public_url.derive("", "127.0.0.1:8085"), "http://localhost:8085")
            test.eq(local_public_url.derive(nil, "[::1]:9091"), "http://localhost:9091")
        end)

        test.it("returns nil for an explicit default or non-concrete port", function()
            test.is_nil(local_public_url.derive("https://app.example.com", "127.0.0.1:9090"))
            test.is_nil(local_public_url.derive("http://localhost:8085", ":9090"))
            test.is_nil(local_public_url.derive("", "127.0.0.1:0"))
            test.is_nil(local_public_url.derive("", "127.0.0.1:99999"))
            test.is_nil(local_public_url.derive("", nil))
        end)

        test.it("writes the derived address to the memory env variable only when needed", function()
            local written = {}
            local deps = {
                registry = {
                    get = function(id)
                        if id == "app.env:defaults" then
                            return {data = {values = {PUBLIC_API_URL = ""}}}, nil
                        end
                        if id == "app:gateway" then
                            return {data = {addr = "127.0.0.1:9090"}}, nil
                        end
                        return nil, errors.new({kind = errors.NOT_FOUND, message = "missing"})
                    end,
                },
                env = {
                    set = function(id, value)
                        written[id] = value
                        return true, nil
                    end,
                },
            }
            local code, err = local_public_url.run(deps)
            test.eq(code, 0)
            test.is_nil(err)
            test.eq(written["app.env:local_public_url_var"], "http://localhost:9090")
        end)

        test.it("leaves the memory env variable empty when an explicit default is set", function()
            local written = {}
            local deps = {
                registry = {
                    get = function(id)
                        if id == "app.env:defaults" then
                            return {data = {values = {PUBLIC_API_URL = "https://app.example.com"}}}, nil
                        end
                        if id == "app:gateway" then
                            return {data = {addr = "127.0.0.1:9090"}}, nil
                        end
                        return nil, errors.new({kind = errors.NOT_FOUND, message = "missing"})
                    end,
                },
                env = {
                    set = function(id, value)
                        written[id] = value
                        return true, nil
                    end,
                },
            }
            local code, err = local_public_url.run(deps)
            test.eq(code, 0)
            test.is_nil(err)
            test.is_nil(next(written))
        end)
    end)
end

return {run = test.run_cases(define_tests)}
