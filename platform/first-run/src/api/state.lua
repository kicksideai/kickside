-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The owner's setup progress: GET returns the checkpoint and which workspace
-- settings are saved, PUT stores a checkpoint, DELETE removes it before
-- first-run uninstalls itself.
local http = require("http")
local owner = require("owner")
local checkpoint = require("checkpoint")

local M = {}

M.ENDPOINTS = {
    GET = "kickside.first-run.api:state.endpoint",
    PUT = "kickside.first-run.api:checkpoint.endpoint",
    DELETE = "kickside.first-run.api:checkpoint_clear.endpoint",
}
M._http = nil

local function reply(res, status: integer, body: any)
    res:set_header("Cache-Control", "no-store")
    res:set_status(status)
    res:write_json(body)
end

local function unavailable(res, err)
    reply(res, 500, {success = false, code = "SETUP_STATE_FAILED", error = "setup progress is unavailable"})
    return nil, err
end

local function handle(method: string)
    local h = M._http or http
    local req, res = h.request(), h.response()
    if not req or not res then return nil, "HTTP context unavailable" end
    res:set_content_type(h.CONTENT.JSON)

    local refused, owner_id = owner.check(M.ENDPOINTS[method] or "")
    if refused or not owner_id then
        refused = refused or {status = 403, code = "NOT_OWNER", error = "only the workspace owner continues setup"}
        return reply(res, refused.status, {success = false, code = refused.code, error = refused.error})
    end

    if method == "DELETE" then
        local _, err = checkpoint.clear()
        if err then return unavailable(res, err) end
        return reply(res, 200, {success = true})
    end

    if method == "PUT" then
        local body, body_err = req:body_json()
        if body_err then return reply(res, 400, {success = false, code = "BAD_REQUEST", error = "JSON object body is required"}) end
        local normalized, invalid = checkpoint.normalize(body)
        if not normalized then return reply(res, 400, {success = false, code = "BAD_REQUEST", error = invalid}) end
        local stored, err = checkpoint.write(owner_id, normalized)
        if err then return unavailable(res, err) end
        return reply(res, 200, {success = true, checkpoint = stored})
    end

    local stored, read_err = checkpoint.read(owner_id)
    if read_err then return unavailable(res, read_err) end
    local appearance, appearance_err = checkpoint.appearance()
    if appearance_err then return unavailable(res, appearance_err) end
    reply(res, 200, {success = true, checkpoint = stored, appearance = appearance})
end

function M.get() return handle("GET") end
function M.put() return handle("PUT") end
function M.delete() return handle("DELETE") end

return M
