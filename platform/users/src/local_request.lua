-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A cookieless account request is local only when every transport fact names
-- this machine: loopback peer, a Host and Origin equal to the loopback origin
-- of PUBLIC_API_URL, no proxy headers, and a JSON body that a cross-site form
-- cannot send. The setup server serves one scheme, so a PUBLIC_API_URL with
-- another scheme names no origin this server answers at. Origins compare as a
-- browser compares them: lowercase scheme and host, a bracketed IPv6 host,
-- the port only when it differs from the scheme's default, and a trailing dot
-- kept as part of the host.
local env = require("env")

local M = {}

type Origin = {scheme: string, host: string, port: integer}
M.Origin = Origin

local DEFAULT_PORT: {[string]: integer} = {http = 80, https = 443}
-- Loopback names: "localhost." is the fully qualified spelling of
-- "localhost" and a distinct browser origin.
local LOOPBACK_HOSTS = {["localhost"] = true, ["localhost."] = true, ["127.0.0.1"] = true, ["[::1]"] = true}
local PROXY_HEADERS = {["forwarded"] = true, ["via"] = true, ["x-real-ip"] = true, ["cf-connecting-ip"] = true}

-- port reads a decimal port without leading zeros in 1..65535.
local function port(digits: string): integer?
    if not digits:match("^[1-9]%d*$") or #digits > 5 then return nil end
    local number = math.tointeger(tonumber(digits))
    if not number or number > 65535 then return nil end
    return number
end

-- authority parses "host[:port]" with a bracketed IPv6 host; an absent port is
-- the scheme's default.
local function authority(text: string, scheme: string?, allow_ephemeral: boolean?): (string?, integer?)
    local lower = text:lower()
    local host, suffix = lower:match("^(%[[%x:%.]+%])(.*)$")
    if not host then
        host, suffix = lower:match("^([%w%-%.]+)(.*)$")
    end
    if not host then return nil, nil end
    if suffix == "" then return host, scheme and DEFAULT_PORT[scheme] or nil end
    local digits = tostring(suffix):match("^:(%d+)$")
    if not digits then return nil, nil end
    if allow_ephemeral and digits == "0" then return host, 0 end
    local number = port(digits)
    if not number then return nil, nil end
    return host, number
end

-- parse reads an absolute http(s) URL whose whole authority is a host and an
-- optional port, with no userinfo. A configured URL may carry a path; a
-- browser Origin carries none (path_allowed false).
function M.parse(url: unknown, path_allowed: boolean): Origin?
    if type(url) ~= "string" then return nil end
    local scheme, rest_authority, rest = url:match("^(%a[%w+.-]*)://([^/?#]*)(.*)$")
    if not scheme then return nil end
    local lower_scheme = tostring(scheme):lower()
    if not DEFAULT_PORT[lower_scheme] then return nil end
    if rest ~= "" and not (path_allowed and tostring(rest):match("^/[%w%-%._~/]*$")) then return nil end
    local host, number = authority(tostring(rest_authority), lower_scheme)
    if not host or not number then return nil end
    return {scheme = lower_scheme, host = host, port = number}
end

-- text writes an origin in canonical form.
function M.text(origin: Origin): string
    local suffix = origin.port == DEFAULT_PORT[origin.scheme] and "" or (":" .. tostring(origin.port))
    return origin.scheme .. "://" .. origin.host .. suffix
end

function M.same(a: Origin, b: Origin): boolean
    return a.scheme == b.scheme and a.host == b.host and a.port == b.port
end

-- configured returns the canonical origin of PUBLIC_API_URL when it names this
-- machine with the scheme the setup server serves.
function M.configured(public_url: unknown, scheme: string): Origin?
    local origin = M.parse(public_url, true)
    if origin and LOOPBACK_HOSTS[origin.host] and origin.scheme == scheme then return origin end
    return nil
end

-- public_url returns the configured PUBLIC_API_URL, or nil when the host
-- leaves it unset: the runtime answers an unset variable with NOT_FOUND.
function M.public_url(): (string?, error?)
    local value, err = env.get("PUBLIC_API_URL")
    if err then
        if errors.is(err, errors.NOT_FOUND) then return nil, nil end
        return nil, err
    end
    if type(value) ~= "string" or value == "" then return nil, nil end
    return value, nil
end

function M.loopback_origin(public_url: unknown, scheme: string): string?
    local origin = M.configured(public_url, scheme)
    return origin and M.text(origin) or nil
end

function M.is_loopback_url(public_url: unknown, scheme: string): boolean
    return M.configured(public_url, scheme) ~= nil
end

function M.loopback_bind(addr: string): boolean
    local host, number = authority(addr, nil, true)
    return host ~= nil and number ~= nil and LOOPBACK_HOSTS[host] == true
end

local function loopback_peer(remote_addr: unknown): boolean
    if type(remote_addr) ~= "string" then return false end
    local host, number = authority(remote_addr)
    return number ~= nil and (host == "127.0.0.1" or host == "[::1]")
end

local function proxied(headers: unknown): boolean
    if type(headers) ~= "table" then return true end
    for name in pairs(headers) do
        local key = tostring(name):lower()
        if PROXY_HEADERS[key] or key:sub(1, 12) == "x-forwarded-" then return true end
    end
    return false
end

function M.is_json(req): boolean
    local content_type = req:header("Content-Type")
    return type(content_type) == "string" and content_type:lower() == "application/json"
end

-- requested returns the origin the request addressed: its Host under the
-- scheme the server serves, which the configured origin carries.
local function requested(req, configured: Origin): Origin?
    local host_header = req:host()
    if type(host_header) ~= "string" then return nil end
    local host, number = authority(host_header, configured.scheme)
    if not host or not number then return nil end
    return {scheme = configured.scheme, host = host, port = number}
end

-- direct answers whether req reached this server straight from this machine
-- through a loopback name.
function M.direct(req, public_url: unknown, scheme: string): (boolean, string?)
    local configured = M.configured(public_url, scheme)
    if not configured then return false, "public_url" end
    if not loopback_peer(req:remote_addr()) then return false, "remote_addr" end
    if proxied(req:headers()) then return false, "forwarded" end
    local addressed = requested(req, configured)
    if not addressed or not LOOPBACK_HOSTS[addressed.host] then return false, "host" end
    return true, nil
end

-- at_origin answers whether req comes straight from this machine at the origin
-- the application serves.
function M.at_origin(req, public_url: unknown, scheme: string): (boolean, string?)
    local direct, reason = M.direct(req, public_url, scheme)
    if not direct then return false, reason end
    local configured = M.configured(public_url, scheme) :: Origin
    if not M.same(requested(req, configured) :: Origin, configured) then return false, "host" end
    return true, nil
end

-- elsewhere returns the configured origin when req comes straight from this
-- machine through another loopback name or port than the one the application
-- serves at, such as 127.0.0.1 for a localhost public URL. The application's
-- session lives at that origin, so setup continues there.
function M.elsewhere(req, public_url: unknown, scheme: string): string?
    if not M.direct(req, public_url, scheme) or M.at_origin(req, public_url, scheme) then return nil end
    return M.text(M.configured(public_url, scheme) :: Origin)
end

-- allows answers whether req is a same-origin JSON request from a local browser
-- at the origin the application serves.
function M.allows(req, public_url: unknown, scheme: string): (boolean, string?)
    local at_origin, reason = M.at_origin(req, public_url, scheme)
    if not at_origin then return false, reason end
    if not M.is_json(req) then return false, "content_type" end
    local origin = M.parse(req:header("Origin"), false)
    if not origin or not M.same(origin, M.configured(public_url, scheme) :: Origin) then return false, "origin" end
    return true, nil
end

return M
