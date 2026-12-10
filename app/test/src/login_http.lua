local M = {path = "/login", headers = {}}
M.STATUS = {INTERNAL_ERROR = 500, OK = 200, FOUND = 302}
function M.request()
    return {header = function() return M.cookie end, path = function() return M.path end}
end
function M.response()
    return {set_status = function(_, status) M.status = status end, set_content_type = function() end,
        write = function() end, set_header = function(_, name, value) M.headers[name] = value end}
end
return M
