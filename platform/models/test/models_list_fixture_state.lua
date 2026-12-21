local M = { CONTENT = { JSON = "application/json" }, STATUS = { OK = 200 } }
local payload: any = nil
local query_values: { [string]: any } = {}
function M.set_query(values: { [string]: any }?): () query_values = values or {} end
function M.request(): any return { query = function(_self: any, name: string): any return query_values[name] end } end
function M.response(): any
    return { set_header = function(): () end, set_content_type = function(): () end,
        set_status = function(): () end, write_json = function(_self: any, value: any): () payload = value end }
end
function M.result(): any return payload end
return M
