-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local M: any = {
    CONTENT = { JSON = "application/json", MULTIPART = "multipart/form-data" },
    STATUS = { UNAUTHORIZED = 401, BAD_REQUEST = 400, FORBIDDEN = 403, NOT_FOUND = 404, INTERNAL_ERROR = 500, OK = 200 },
}

local req_body: string = ""
local req_query: { [string]: string } = {}

function M.reset(opts: { body: string?, query: { [string]: string }? }?)
    M.status = nil
    M.body = nil
    M.content_type = nil
    M.headers = {}
    req_body = (opts and opts.body) or ""
    req_query = (opts and opts.query) or {}
end

function M.response()
    return {
        set_content_type = function(_self: any, ct: string) M.content_type = ct end,
        set_status = function(_self: any, status: integer) M.status = status end,
        write_json = function(_self: any, body: any) M.body = body end,
        set_header = function(_self: any, k: string, v: string) M.headers[k] = v end,
        set_transfer = function() end,
        write = function(_self: any, bytes: string) M.body = (M.body or "") .. bytes end,
        flush = function() end,
    }
end

function M.request()
    return {
        body = function() return req_body, nil end,
        query = function(_self: any, key: string) return req_query[key] end,
    }
end

return M
