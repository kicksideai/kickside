local test = require("test")
local login = require("login")
local funcs = require("funcs")
local registry = require("registry")
local templates = require("templates")
local http = require("http")
local function define_tests()
    test.describe("login theme configuration", function()
        test.it("rejects an empty declared cookie key without substituting a hardcoded key", function()
            local failure = registry.failure
            registry.failure = nil
            registry.values = {["wippy.facade:theme_persist"] = "cookie", ["wippy.facade:theme_storage_key"] = ""}
            templates.calls = 0
            local value, err = login.handler()
            registry.failure = failure
            test.is_nil(value)
            test.is_true(errors.is(err, errors.INVALID))
            test.eq(templates.calls, 0)
        end)
        test.it("finds the theme cookie after a mebibyte of whitespace in another cookie key", function()
            local failure = registry.failure
            local values = registry.values
            registry.failure = nil
            registry.values = {["wippy.facade:theme_persist"] = "cookie", ["wippy.facade:theme_storage_key"] = "theme"}
            http.cookie = "ignored" .. string.rep(" ", 1024 * 1024) .. "key=value; theme=dark"
            templates.available = true

            local ok, result, err = pcall(login.handler)
            registry.failure, registry.values = failure, values
            http.cookie, templates.available = nil, nil
            test.is_true(ok, tostring(result))
            test.is_nil(err)
            test.is_true(templates.rendered.hasTheme)
            test.eq(templates.rendered.themeClass, "w-theme-dark")
            test.eq(templates.rendered.hostBase, "")
        end)
        test.it("uses the resolved Host URL when no theme is stored", function()
            local failure = registry.failure
            local values = registry.values
            registry.failure = nil
            registry.values = {["wippy.facade:theme_persist"] = "cookie", ["wippy.facade:theme_storage_key"] = "theme"}
            funcs.host_url = "https://host.example/custom/"
            templates.available = true

            local ok, result, err = pcall(login.handler)
            registry.failure, registry.values = failure, values
            funcs.host_url, templates.available = nil, nil
            test.is_true(ok, tostring(result))
            test.is_nil(err)
            test.is_false(templates.rendered.hasTheme)
            test.eq(templates.rendered.hostBase, "https://host.example/custom")
        end)
        test.it("hands /login to the first-run page while the instance has no administrator", function()
            registry.first_run_page = "/setup"
            funcs.first_run_status = {pending = true}
            templates.calls, http.status, http.headers = 0, nil, {}
            local value, err = login.handler()
            registry.first_run_page, funcs.first_run_status = nil, nil
            test.is_nil(value)
            test.is_nil(err)
            test.eq(http.status, 302)
            test.eq(http.headers.Location, "/setup")
            test.eq(http.headers["Cache-Control"], "no-store")
            test.eq(templates.calls, 0)
        end)
        test.it("renders sign-in once the first administrator exists", function()
            local failure, values = registry.failure, registry.values
            registry.failure = nil
            registry.values = {["wippy.facade:theme_persist"] = "cookie", ["wippy.facade:theme_storage_key"] = "theme"}
            registry.first_run_page = "/setup"
            funcs.first_run_status = {pending = false}
            templates.available, http.status, http.headers = true, nil, {}
            local ok, result, err = pcall(login.handler)
            registry.failure, registry.values, registry.first_run_page = failure, values, nil
            funcs.first_run_status, templates.available = nil, nil
            test.is_true(ok, tostring(result))
            test.is_nil(err)
            test.eq(http.status, 200)
            test.is_nil(http.headers.Location)
            test.eq(templates.rendered.setupPath, "/setup")
            test.eq(templates.rendered.setupStatePath, "/api/v1/first-run/state")
        end)
        test.it("renders sign-in when first-run is not installed", function()
            local failure, values = registry.failure, registry.values
            registry.failure = nil
            registry.values = {["wippy.facade:theme_persist"] = "cookie", ["wippy.facade:theme_storage_key"] = "theme"}
            templates.available, http.status, http.headers = true, nil, {}
            local ok, result, err = pcall(login.handler)
            registry.failure, registry.values, templates.available = failure, values, nil
            test.is_true(ok, tostring(result))
            test.is_nil(err)
            test.eq(http.status, 200)
            test.is_nil(http.headers.Location)
            test.eq(templates.rendered.setupPath, "")
        end)
        test.it("keeps the hosted sign-in link page on a pending instance", function()
            local failure, values = registry.failure, registry.values
            registry.failure = nil
            registry.values = {["wippy.facade:theme_persist"] = "cookie", ["wippy.facade:theme_storage_key"] = "theme"}
            registry.first_run_page = "/setup"
            funcs.first_run_status = {pending = true}
            http.path, templates.available, http.status, http.headers = "/login/handoff", true, nil, {}
            local ok, result, err = pcall(login.handler)
            registry.failure, registry.values, registry.first_run_page = failure, values, nil
            funcs.first_run_status, templates.available, http.path = nil, nil, "/login"
            test.is_true(ok, tostring(result))
            test.is_nil(err)
            test.eq(http.status, 200)
            test.is_nil(http.headers.Location)
            test.eq(templates.rendered.setupPath, "/setup")
        end)
        test.it("surfaces a first-run status failure instead of rendering sign-in", function()
            local failure = errors.new({kind = errors.INTERNAL, message = "bootstrap unavailable"})
            registry.first_run_page = "/setup"
            funcs.first_run_err = failure
            templates.calls = 0
            local value, err = login.handler()
            registry.first_run_page, funcs.first_run_err = nil, nil
            test.is_nil(value)
            test.eq(err, failure)
            test.eq(templates.calls, 0)
        end)
        test.it("preserves registry failure before reading the template", function()
            templates.calls = 0
            local value, err = login.handler()
            test.is_nil(value)
            test.eq(err, registry.failure)
            test.eq(templates.calls, 0)
        end)
    end)
end
return {run = test.run_cases(define_tests)}
