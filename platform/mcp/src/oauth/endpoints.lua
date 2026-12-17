-- HTTP surface of the MCP OAuth authorization server. Thin adapters over
-- mcp_oauth_flow: the well-known documents and register/token sit on public
-- routers (no session), authorize serves the self-contained consent page, and
-- consent runs on the authenticated API router under the approving actor.

local http = require("http")
local env = require("env")
local security = require("security")
local json = require("json")
local crypto = require("crypto")
local flow = require("mcp_oauth_flow")
local consent_page = require("mcp_consent_page")
local public_url = require("public_url")
local http_headers = require("mcp_http_headers")
local credential_policy = require("credential_policy")
local limits = require("mcp_consts").OAUTH_LIMITS

local M = {}

-- The configured public URL wins; without one, fall back to the request Host so
-- discovery documents always carry absolute URLs (clients reject relative
-- issuers). Proxy deployments must configure PUBLIC_API_URL.
local function write_json(res: any, status: number, payload: any)
    res:set_status(status)
    res:set_content_type("application/json")
    res:write_json(payload)
end

-- application/x-www-form-urlencoded body -> table (the token endpoint's wire
-- format per RFC 6749; register uses JSON).
local function url_decode(s: string): string
    s = s:gsub("+", " ")
    return (s:gsub("%%(%x%x)", function(cc) return string.char(tonumber(cc, 16) :: integer) end))
end

local function parse_form(body: string): any
    local out: { [string]: string } = {}
    for pair in tostring(body):gmatch("[^&]+") do
        local k, v = pair:match("^([^=]+)=(.*)$")
        if k then out[url_decode(k)] = url_decode(v or "") end
    end
    return out
end

function M.well_known_resource()
    local res = http.response()
    if not res then return end
    write_json(res, 200, flow.protected_resource_metadata(public_url.base_url()))
end

function M.well_known_auth_server()
    local res = http.response()
    if not res then return end
    write_json(res, 200, flow.authorization_server_metadata(public_url.base_url()))
end

function M.register()
    local req = http.request({ max_body = limits.REGISTRATION_BODY_BYTES })
    local res = http.response()
    if not req or not res then return end
    http_headers.no_store(res)
    local raw, raw_err = req:body()
    if raw_err or type(raw) ~= "string" then
        write_json(res, 400, { error = "invalid_client_metadata", error_description = "invalid request body" })
        return
    end
    local body, body_err = flow.decode_registration(raw)
    if body_err or type(body) ~= "table" then
        write_json(res, 400, { error = "invalid_client_metadata", error_description = "invalid request body" })
        return
    end
    local client, err = flow.register(body)
    if not client then
        local kind = type(err) == "userdata" and err:kind() or nil
        local limited = kind == errors.RATE_LIMITED
        local infrastructure = kind == errors.INTERNAL or kind == errors.UNAVAILABLE or kind == errors.TIMEOUT
        if limited then res:set_header("Retry-After", "60") end
        write_json(res, limited and 429 or (infrastructure and 503 or 400), {
            error = (limited or infrastructure) and "temporarily_unavailable" or "invalid_client_metadata",
            error_description = tostring(err),
        })
        return
    end
    write_json(res, 201, client)
end

function M.token()
    local req = http.request({ max_body = limits.TOKEN_BODY_BYTES })
    local res = http.response()
    if not req or not res then return end
    http_headers.no_store(res)
    local raw, body_err = req:body()
    if body_err or type(raw) ~= "string" or #raw > limits.TOKEN_BODY_BYTES then
        write_json(res, 400, { error = "invalid_grant", error_description = "invalid request body" })
        return
    end
    local params = parse_form(raw)
    local out, err = flow.exchange(params)
    if not out then
        write_json(res, 400, { error = "invalid_grant", error_description = tostring(err) })
        return
    end
    write_json(res, 200, out)
end

local NONCE_CHARSET = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"

-- GET /mcp/oauth/authorize — the browser entry of the code flow. Serves the
-- self-contained consent page; the page authenticates with the SPA session
-- token from localStorage (same origin) and drives context + consent over the
-- authenticated API. Visitors without a valid session are sent to sign-in and
-- come back to the same approval address.
local function authorize_params(req: any): any
    return {
        response_type = req:query("response_type"),
        client_id = req:query("client_id"),
        redirect_uri = req:query("redirect_uri"),
        code_challenge = req:query("code_challenge"),
        code_challenge_method = req:query("code_challenge_method"),
        resource = req:query("resource"),
    }
end

function M.authorize()
    local req = http.request()
    local res = http.response()
    if not req or not res then return end
    http_headers.no_store(res)
    local nonce, nonce_err = crypto.random.string(24, NONCE_CHARSET)
    if nonce_err or not nonce or nonce == "" then
        write_json(res, 500, { error = "server_error", error_description = "unable to prepare the consent page" })
        return
    end
    res:set_header("Content-Security-Policy", consent_page.policy(nonce :: string))
    res:set_header("X-Frame-Options", "DENY")
    res:set_header("Referrer-Policy", "no-referrer")
    res:set_header("X-Content-Type-Options", "nosniff")
    local client, err = flow.validate_authorize_request(authorize_params(req))
    if not client then
        write_json(res, 400, { error = "invalid_request", error_description = tostring(err) })
        return
    end
    res:set_status(200)
    res:set_content_type("text/html; charset=utf-8")
    res:write(consent_page.render(nonce :: string))
end

-- GET /mcp/oauth/context — authenticated helper for the consent page: validates
-- the authorize query and names the requesting client.
function M.context()
    local req = http.request()
    local res = http.response()
    if not req or not res then return end
    http_headers.no_store(res)
    local actor = security.actor()
    if not actor then
        write_json(res, 401, { success = false, error = "authentication required" })
        return
    end
    local params = authorize_params(req)
    local client, err = flow.validate_authorize_request(params)
    if not client then
        write_json(res, 400, { success = false, error = tostring(err) })
        return
    end
    write_json(res, 200, {
        success = true,
        client_name = client.client_name ~= "" and client.client_name or client.client_id,
        redirect_uri = params.redirect_uri,
        mcp_url = public_url.mcp_url(),
    })
end

-- POST /mcp/oauth/consent — the approving click. Mints the credential under the
-- ambient actor and returns the redirect the browser must follow.
function M.consent()
    local req = http.request()
    local res = http.response()
    if not req or not res then return end
    http_headers.no_store(res)
    local actor = security.actor()
    if not actor then
        write_json(res, 401, { success = false, error = "authentication required" })
        return
    end
    local raw, raw_err = req:body()
    if raw_err or type(raw) ~= "string" then
        write_json(res, 400, { success = false, error = "invalid request body" })
        return
    end
    local body, body_err = credential_policy.decode_request(raw, "consent")
    if body_err or type(body) ~= "table" then
        write_json(res, 400, { success = false, error = tostring(body_err) })
        return
    end
    local params = type(body.params) == "table" and body.params or {}
    params.response_type = params.response_type or "code"
    local granted, err = flow.grant(tostring(actor:id()), params, body.mint or {})
    if not granted then
        write_json(res, type(err) == "userdata" and err:kind() == errors.UNAVAILABLE and 500 or 400,
            { success = false, error = tostring(err) })
        return
    end
    write_json(res, 200, { success = true, redirect_to = granted.redirect_to })
end

return M
