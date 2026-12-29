-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local http_fixture = require("http_fixture")
local list_exportable = require("list_exportable")
local export_handler = require("export_handler")
local import_handler = require("import_handler")

local function run_with_fixture(
    req: { body: string?, query: { [string]: string }?, file_bytes: string? },
    fn: any
)
    http_fixture.reset({ body = req.body, query = req.query, file_bytes = req.file_bytes })
    local _, err = fn()
    if err then return nil, err end
    return {
        status = http_fixture.status,
        body = http_fixture.body,
        content_type = http_fixture.content_type,
        headers = http_fixture.headers,
    }, nil
end

local function list_exportable_call(req: { body: string?, query: { [string]: string }?, file_bytes: string? })
    return run_with_fixture(req, list_exportable.handler)
end

local function export_call(req: { body: string?, query: { [string]: string }?, file_bytes: string? })
    return run_with_fixture(req, export_handler.handler)
end

local function import_call(req: { body: string?, query: { [string]: string }?, file_bytes: string? })
    return run_with_fixture(req, import_handler.handler)
end

return {
    list_exportable = list_exportable_call,
    export = export_call,
    import = import_call,
}
