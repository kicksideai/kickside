-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local http_fixture = require("http_fixture")
local list_exportable = require("list_exportable")
local export_handler = require("export_handler")
local import_handler = require("import_handler")

local function call(req: { action: string, body: string?, query: { [string]: string }?, file_bytes: string? })
    http_fixture.reset({ body = req.body, query = req.query, file_bytes = req.file_bytes })
    local _, err
    if req.action == "list_exportable" then
        _, err = list_exportable.handler()
    elseif req.action == "export" then
        _, err = export_handler.handler()
    elseif req.action == "import" then
        _, err = import_handler.handler()
    else
        return nil, errors.new({ kind = errors.INVALID, message = "unknown action: " .. tostring(req.action) })
    end
    if err then return nil, err end
    return {
        status = http_fixture.status,
        body = http_fixture.body,
        content_type = http_fixture.content_type,
        headers = http_fixture.headers,
    }, nil
end

return { call = call }
