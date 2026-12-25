local delegation = require("delegation")
local http = require("http")
local json = require("json")
local api_errors = require("api_errors")
local M = {save = delegation.save, revoke = delegation.revoke, list = delegation.list, roots = delegation.roots}

local function handler(operation: (any) -> (any?, error?), writes: boolean, paged: boolean?)
    local res, req, context_err = api_errors.context()
    if context_err then return nil, context_err end
    local prepare_err = api_errors.prepare(res)
    if prepare_err then return nil, prepare_err end
    local args = {}
    if writes then
        local body, body_err = req:body()
        if body_err then return api_errors.write(res, http.STATUS.BAD_REQUEST, api_errors.invalid("invalid request body", "body", body_err)) end
        local decoded, decode_err = json.decode(body)
        if decode_err or type(decoded) ~= "table" then
            return api_errors.write(res, http.STATUS.BAD_REQUEST, api_errors.invalid("invalid JSON body", "body", decode_err))
        end
        args = decoded
    elseif paged then
        local offset = req:query("offset")
        if offset ~= nil and offset ~= "" then
            local parsed = tonumber(offset)
            if not parsed or parsed < 0 or parsed % 1 ~= 0 then
                return api_errors.write(res, http.STATUS.BAD_REQUEST, api_errors.invalid("offset must be a non-negative integer", "offset"))
            end
            args.offset = parsed
        end
    end
    local result, err = operation(args)
    if err then
        local native: error = type(err) == "userdata" and (err :: error)
            or errors.new({ kind = errors.INTERNAL, message = tostring(err), retryable = false })
        local status = http.STATUS.INTERNAL_ERROR
        if errors.is(native, errors.PERMISSION_DENIED) then
            status = http.STATUS.FORBIDDEN
        elseif errors.is(native, errors.INVALID) then
            status = http.STATUS.BAD_REQUEST
        elseif errors.is(native, errors.NOT_FOUND) then
            status = http.STATUS.NOT_FOUND
        elseif errors.is(native, errors.CONFLICT) or errors.is(native, errors.ALREADY_EXISTS) then
            status = http.STATUS.CONFLICT
        end
        return api_errors.write(res, status, native)
    end
    return api_errors.respond(res, http.STATUS.OK, result :: { [string]: any }, writes)
end

function M.handler_save() return handler(M.save, true) end
function M.handler_revoke() return handler(M.revoke, true) end
function M.handler_list() return handler(M.list, false) end
function M.handler_roots() return handler(M.roots, false, true) end
return M
