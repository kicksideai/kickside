-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A cookieless account request is local only when every transport fact names
-- this machine: loopback peer, literal loopback Host and Origin, a loopback
-- public URL, no proxy headers, and a JSON body that a cross-site form cannot send.

local M = {}

local LOOPBACK_NAMES = {["localhost"] = true, ["127.0.0.1"] = true, ["[::1]"] = true}
local LOOPBACK_PEERS = {["127.0.0.1"] = true, ["::1"] = true}
local PROXY_HEADERS = {["forwarded"] = true, ["via"] = true, ["x-real-ip"] = true, ["cf-connecting-ip"] = true}

local function valid_port(port)
    local number = tonumber(port)
    return number ~= nil and number >= 1 and number <= 65535
end

-- authority splits "host:port" (with a bracketed IPv6 host) and lowercases the host.
local function authority(value)
    if type(value) ~= "string" then return nil end
    local host, port = value:match("^(%[[^%]]+%]):(%d+)$")
    if not host then host, port = value:match("^([^:%[%]]+):(%d+)$") end
    if not host or not valid_port(port) then return nil end
    return host:lower(), port
end

-- origin returns the lowercase scheme://authority of an absolute http(s) URL.
function M.origin(url)
    if type(url) ~= "string" then return nil end
    local scheme, rest = url:match("^(%a[%w+.-]*)://([^/?#]+)")
    if not scheme then return nil end
    local lower_scheme, lower_rest = tostring(scheme):lower(), tostring(rest):lower()
    if lower_scheme ~= "http" and lower_scheme ~= "https" then return nil end
    return lower_scheme .. "://" .. lower_rest, lower_scheme, lower_rest
end

local function url_host(url)
    local _, scheme, rest = M.origin(url)
    if not scheme then return nil end
    local host = rest:match("^(%[[^%]]+%])") or rest:match("^([^:]+)")
    return host, scheme
end

function M.is_loopback_url(url)
    local host = url_host(url)
    return host ~= nil and LOOPBACK_NAMES[host] == true
end

function M.is_https_url(url)
    local _, scheme = url_host(url)
    return scheme == "https"
end

local function loopback_peer(remote_addr)
    if type(remote_addr) ~= "string" then return false end
    local host = remote_addr:match("^%[([^%]]+)%]:%d+$") or remote_addr:match("^([^:]+):%d+$")
    return host ~= nil and LOOPBACK_PEERS[host] == true
end

local function proxied(headers)
    if type(headers) ~= "table" then return true end
    for name in pairs(headers) do
        local key = tostring(name):lower()
        if PROXY_HEADERS[key] or key:sub(1, 12) == "x-forwarded-" then return true end
    end
    return false
end

function M.is_json(req)
    local content_type = req:header("Content-Type")
    return type(content_type) == "string" and content_type:lower() == "application/json"
end

-- direct answers whether req reached this server straight from this machine.
-- req exposes host(), remote_addr(), headers() and header(name).
function M.direct(req, public_url)
    if not M.is_loopback_url(public_url) then return false, "public_url" end
    if not loopback_peer(req:remote_addr()) then return false, "remote_addr" end
    if proxied(req:headers()) then return false, "forwarded" end
    local host = req:host()
    local name, port = authority(host)
    if not name or not LOOPBACK_NAMES[name] or host ~= name .. ":" .. port then return false, "host" end
    return true
end

-- allows answers whether req is a same-origin JSON request from a local browser.
function M.allows(req, public_url)
    local direct, reason = M.direct(req, public_url)
    if not direct then return false, reason end
    if not M.is_json(req) then return false, "content_type" end
    if req:header("Origin") ~= "http://" .. req:host() then return false, "origin" end
    return true
end

return M
