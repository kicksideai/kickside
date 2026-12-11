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

-- origin parses an absolute http(s) URL whose whole authority is a host and an
-- optional valid port, with no userinfo, and whose remainder is empty or a
-- path. It returns the reconstructed origin and the lowercase host.
function M.origin(url: unknown): (string?, string?)
    if type(url) ~= "string" then return nil, nil end
    local scheme, authority_part, rest = url:match("^(%a[%w+.-]*)://([^/?#]*)(.*)$")
    if not scheme then return nil, nil end
    local lower_scheme = tostring(scheme):lower()
    if lower_scheme ~= "http" and lower_scheme ~= "https" then return nil, nil end
    if rest ~= "" and not tostring(rest):match("^/[%w%-%._~/]*$") then return nil, nil end
    local text = tostring(authority_part):lower()
    local host, suffix = text:match("^(%[[%x:%.]+%])(.*)$")
    if not host then host, suffix = text:match("^([%w%-%.]+)(.*)$") end
    if not host then return nil, nil end
    local port: string? = nil
    if suffix ~= "" then
        port = tostring(suffix):match("^:(%d+)$")
        if not port or not valid_port(port) then return nil, nil end
    end
    return lower_scheme .. "://" .. host .. (port and (":" .. port) or ""), host
end

-- loopback_origin returns the reconstructed origin of url when it names this
-- machine.
function M.loopback_origin(url: unknown): string?
    local origin, host = M.origin(url)
    if origin and host and LOOPBACK_NAMES[host] then return origin end
    return nil
end

function M.is_loopback_url(url: unknown): boolean
    return M.loopback_origin(url) ~= nil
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

-- elsewhere returns the configured loopback origin when req comes straight
-- from this machine through another loopback name or port than the one the
-- application serves at, such as 127.0.0.1 for a localhost public URL. The
-- application's session lives at that origin, so setup continues there.
function M.elsewhere(req, public_url): string?
    if not M.direct(req, public_url) then return nil end
    local origin = M.loopback_origin(public_url)
    if not origin then return nil end
    if origin:match("^%a+://(.+)$") == req:host() then return nil end
    return origin
end

-- allows answers whether req is a same-origin JSON request from a local browser
-- at the origin the application serves.
function M.allows(req, public_url)
    local direct, reason = M.direct(req, public_url)
    if not direct then return false, reason end
    if M.elsewhere(req, public_url) then return false, "host" end
    if not M.is_json(req) then return false, "content_type" end
    if req:header("Origin") ~= M.loopback_origin(public_url) then return false, "origin" end
    return true
end

return M
