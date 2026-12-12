local trim = require("text_trim").trim
local funcs = require("funcs")
local http = require("http")
local registry = require("registry")
local templates = require("templates")

local TEMPLATE_SET = "app.login:templates"
-- The /setup page the first-run package serves while it is installed.
local SETUP_PAGE = "kickside.first-run.api:page.endpoint"

local function facade_requirement(name: string): (string?, any?)
    local entry, err = registry.get("wippy.facade:" .. name)
    if err then return nil, err end
    local value = entry.data.default
    if type(value) ~= "string" or value == "" then
        return nil, errors.new({kind = errors.INVALID, message = "facade " .. name .. " must be a nonempty string"})
    end
    return value, nil
end

-- setup_page answers whether the setup page is installed; a fresh
-- installation continues there.
local function setup_page(): (boolean, any?)
    local _, err = registry.get(SETUP_PAGE)
    if not err then return true, nil end
    if errors.is(err, errors.NOT_FOUND) then return false, nil end
    return false, err
end

local function cookie_value(header: string?, name: string): string?
    if not header or header == "" then
        return nil
    end
    for pair in header:gmatch("[^;]+") do
        local separator = pair:find("=", 1, true)
        if separator and trim(pair:sub(1, separator - 1)) == name then
            local first = pair:find("%S", separator + 1)
            return first and pair:sub(first) or ""
        end
    end
    return nil
end

local function handler()
    local req = http.request()
    local res = http.response()

    local persistence, persistence_err = facade_requirement("theme_persist")
    if persistence_err then return nil, persistence_err end
    local storage_key, key_err = facade_requirement("theme_storage_key")
    if key_err then return nil, key_err end

    local has_setup_page, setup_err = setup_page()
    if setup_err then return nil, setup_err end

    local host_url = funcs.call("wippy.facade:host_url")
    local host_base = ""
    if type(host_url) == "string" then
        host_base = host_url:gsub("/+$", "")
    end

    local has_theme = false
    local theme_class = ""
    local color_scheme = ""
    if persistence == "cookie" and req then
        local stored = cookie_value(req:header("Cookie"), storage_key :: string)
        if stored == "dark" then
            has_theme = true
            theme_class = "w-theme-dark"
            color_scheme = "dark"
        elseif stored == "light" then
            has_theme = true
            theme_class = "w-theme-light"
            color_scheme = "light"
        end
    end

    local set, get_err = templates.get(TEMPLATE_SET)
    if not set then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:set_content_type("text/html")
        res:write("Failed to load login template")
        return nil, get_err
    end

    local html, render_err = set:render("page", {
        hasTheme = has_theme,
        themeClass = theme_class,
        colorScheme = color_scheme,
        hostBase = host_base,
        setupPage = has_setup_page,
    })
    if render_err then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:set_content_type("text/html")
        res:write("Failed to render login page")
        set:release()
        return nil, render_err
    end

    res:set_content_type("text/html")
    res:set_header("Cache-Control", "no-store")
    res:set_status(http.STATUS.OK)
    res:write(html)
    set:release()
end

return { handler = handler }
