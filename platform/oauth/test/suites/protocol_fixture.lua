local M = {}
function M.resolve(field)
    if field == "id" then return "protocol-client" end
    return "protocol-secret"
end
function M.tenant(): string?
    return "public"
end
function M.named()
    return {debug = function(_, message, fields)
        local store = require("store")
        local cache = assert(store.get("app:protocol_log_store"))
        cache:set(message, fields or {}, 0)
        cache:release()
    end}
end
function M.logs(messages)
    local store = require("store")
    local cache = assert(store.get("app:protocol_log_store"))
    local result = {}
    for _, message in ipairs(messages) do
        result[message] = cache:get(message)
        cache:delete(message)
    end
    cache:release()
    return result
end
function M.userinfo()
    local http = require("http")
    local req, res = http.request(), http.response()
    res:set_status(401)
    return res:write_json({error = "invalid_token", error_description = "UserInfo scope is required for " .. req:header("Authorization")})
end
function M.token()
    local http, json, form = require("http"), require("json"), require("form")
    local req, res = http.request(), http.response()
    local raw, err = req:body()
    if err then return nil, err end
    local is_json = req:header("Content-Type") == "application/json"
    local basic = req:header("Authorization") == "Basic cHJvdG9jb2wtY2xpZW50OnByb3RvY29sLXNlY3JldA=="
    if raw:find("code=reporter%-rejection") or raw:find("refresh_token=reporter%-rejection") then
        res:set_status(400)
        return res:write_json({error = "invalid_grant", error_description = "Grant expired for " .. req:header("Authorization")
            .. " and reporter-rejection"})
    end
    local rejection = raw:match("refresh_token=reporter%-(%l+)")
    if rejection == "interaction" then
        res:set_status(400)
        return res:write_json({error = "interaction_required", error_description = "FIXTURE50076: Sign in again."})
    elseif rejection == "client" then
        res:set_status(401)
        return res:write_json({error = "invalid_client", error_description = "FIXTURE7000222: The secret has expired."})
    end
    local parsed = is_json and json.decode(raw) or nil
    local valid = false
    if is_json then
        valid = basic and parsed.grant_type == "authorization_code" and parsed.code == "demo-code"
            and parsed.client_id == nil and parsed.client_secret == nil
    else
        valid = raw:find("grant_type=", 1, true) ~= nil
            and ((basic and not raw:find("client_secret=", 1, true))
                or (raw:find("client_id=protocol-client", 1, true) and raw:find("client_secret=protocol-secret", 1, true)))
    end
    if not valid then res:set_status(400); return res:write_json({error = "invalid_request"}) end
    return res:write_json({access_token = "protocol-access", refresh_token = "protocol-refresh", expires_in = 3600, token_type = "Bearer"})
end
return M
