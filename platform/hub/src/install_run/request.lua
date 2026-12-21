-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local json = require("json")
local env = require("env")
local security = require("security")
local time = require("time")
local uuid = require("uuid")
local planner = require("planner")
local installer = require("installer")
local state = require("state")
local workspace_setup = require("workspace_setup")
local launch = require("launch")

local M = {}

local START = "kickside.hub.install_run:start.endpoint"
local STATUS = "kickside.hub.install_run:status.endpoint"
local SELECTION = "kickside.hub.first_boot:install_modules"
local BODY_LIMIT = 16384
local VERSION_LIMIT = 128

type Module = { component: string, request: installer.Request? }
type Answer = { status: number, body: table }

local function message_of(err: unknown): string
    if type(err) == "userdata" then return (err :: error):message() end
    return tostring(err)
end

local function refusal(status: number, code: string, message: string): Answer
    return { status = status, body = { success = false, code = code, error = message } }
end

local function invalid(message: string): (nil, Answer)
    return nil, refusal(http.STATUS.BAD_REQUEST, "INVALID_REQUEST", message)
end

local function parse_module(row: unknown, index: number): (Module?, Answer?)
    if type(row) ~= "table" then return invalid("modules[" .. index .. "] must be an object") end
    local fields = row :: { component: unknown, version: unknown, parameters: unknown }
    local parsed, parse_err = planner.parse_component(fields.component)
    if not parsed then return invalid("modules[" .. index .. "]: " .. message_of(parse_err)) end
    local version: string? = nil
    if fields.version ~= nil then
        if type(fields.version) ~= "string" or fields.version == "" or #fields.version > VERSION_LIMIT then
            return invalid("modules[" .. index .. "].version must be a version string")
        end
        version = fields.version :: string
    end
    local parameters: { installer.Parameter }? = nil
    if fields.parameters ~= nil then
        local normalized, parameters_err = planner.normalize_parameters(fields.parameters)
        if not normalized then
            return invalid("modules[" .. index .. "].parameters: " .. message_of(parameters_err))
        end
        parameters = #normalized > 0 and normalized or nil
    end
    local request: installer.Request? = nil
    if version or parameters then request = { version = version, parameters = parameters } end
    return { component = parsed.component, request = request }, nil
end

-- parse validates the body { modules: [{ component, version?, parameters? }] }.
function M.parse(raw: string): ({ Module }?, Answer?)
    if #raw > BODY_LIMIT then return invalid("the request is larger than 16 KiB") end
    local body, decode_err = json.decode(raw)
    if decode_err or type(body) ~= "table" or type(body.modules) ~= "table" then
        return invalid("a JSON object with a modules list is required")
    end
    local rows = body.modules :: { unknown }
    if #rows == 0 or #rows > installer.MAX_MODULES then
        return invalid("one to " .. installer.MAX_MODULES .. " modules are required")
    end
    local modules: { Module } = {}
    local seen: { [string]: boolean } = {}
    for index, row in ipairs(rows) do
        local module, refused = parse_module(row, index)
        if not module then return nil, refused end
        local key = module.component:lower()
        if seen[key] then return invalid("each module may be listed once: " .. module.component) end
        seen[key] = true
        modules[#modules + 1] = module
    end
    return modules, nil
end

-- first_boot_installing says whether first boot is still installing: workspace setup, or a selection it
-- has not recorded or still retries. A first-boot module that waits for review does not block.
local function first_boot_installing(): (boolean, unknown?)
    local needed, needed_err = workspace_setup.needed()
    if needed_err then return false, needed_err end
    if needed then return true, nil end
    local raw, env_err = env.get(SELECTION)
    if env_err and not errors.is(env_err, errors.NOT_FOUND) then return false, env_err end
    local modules = installer.parse(raw)
    if not modules or #modules == 0 then return false, nil end
    local stored, _, read_err = state.read()
    if read_err then return false, read_err end
    return installer.settling(modules, stored), nil
end

local function unavailable(err: unknown): Answer
    return refusal(http.STATUS.SERVICE_UNAVAILABLE, "INSTALLER_UNAVAILABLE", message_of(err))
end

-- start_run creates a run for the modules and spawns its worker under the requesting administrator.
function M.start_run(actor_id: string, modules: { Module }): Answer
    local previous, revision, read_err = state.read(launch.KEY)
    if read_err then return unavailable(read_err) end
    local last = previous :: installer.Run
    if launch.active() then
        return refusal(http.STATUS.CONFLICT, "INSTALL_RUN_ACTIVE", "Modules are still installing.")
    end
    local busy, busy_err = first_boot_installing()
    if busy_err then return unavailable(busy_err) end
    if busy then
        return refusal(http.STATUS.CONFLICT, "INSTALL_RUN_ACTIVE", "The modules chosen at signup are still installing.")
    end
    if last.status == "running" then
        local _, spawn_err = launch.spawn(last.id :: string)
        if spawn_err then return unavailable(spawn_err) end
        local answer = refusal(http.STATUS.CONFLICT, "INSTALL_RUN_ACTIVE", "Modules are still installing.")
        answer.body.resumed = true
        return answer
    end

    local prior: { [string]: installer.Item } = {}
    for _, item in ipairs(last.modules or {}) do prior[item.component:lower()] = item end
    local items: { installer.Item } = {}
    for _, module in ipairs(modules) do
        items[#items + 1] = installer.request_item(module.component, module.request, prior[module.component:lower()])
    end
    local now = time.now():utc():format_rfc3339()
    local run: installer.Run = {
        id = uuid.v7(), requested_by = actor_id, requested_at = now, updated_at = now,
        status = "running", modules = items,
    }
    local _, created, write_err = state.write(run :: table, revision, launch.KEY)
    if write_err then
        if errors.is(write_err, errors.CONFLICT) then
            return refusal(http.STATUS.CONFLICT, "CONFLICT", "Another install run started at the same time.")
        end
        return unavailable(write_err)
    end
    local _, spawn_err = launch.spawn(run.id :: string)
    if spawn_err then
        local message = message_of(spawn_err)
        for _, item in ipairs(items) do
            item.status, item.code, item.message = "failed", "INSTALLER_UNAVAILABLE", "The installer could not start."
            item.detail = message:sub(1, installer.DETAIL_LIMIT)
        end
        run.status = "failed"
        local _, _, settle_err = state.write(run :: table, created, launch.KEY)
        if settle_err then
            return refusal(http.STATUS.SERVICE_UNAVAILABLE, "INSTALLER_UNAVAILABLE",
                message .. "; the run could not be marked failed: " .. message_of(settle_err))
        end
        return unavailable(spawn_err)
    end
    return { status = http.STATUS.ACCEPTED, body = { success = true, id = run.id } }
end

-- view projects the record for the pages: per module its state, Keeper's code and the server's message.
function M.view(record: installer.Run, active: boolean): table
    if not record.id then return { success = true, status = "none" } end
    local modules = {}
    for index, item in ipairs(record.modules or {}) do
        modules[index] = { component = item.component, status = item.status, code = item.code,
            detail = item.detail, missing = item.missing }
    end
    return { success = true, id = record.id, status = record.status, active = active,
        requested_by = record.requested_by, updated_at = record.updated_at, modules = modules }
end

local function respond(handle: (unknown) -> Answer, endpoint: string): (nil, string?)
    local req, res = http.request(), http.response()
    if not req or not res then return nil, "HTTP context unavailable" end
    res:set_content_type(http.CONTENT.JSON)
    res:set_header("Cache-Control", "no-store")
    local answer: Answer
    if not security.actor() then
        answer = refusal(http.STATUS.UNAUTHORIZED, "UNAUTHORIZED", "authentication required")
    elseif security.can("access", endpoint) ~= true then
        answer = refusal(http.STATUS.FORBIDDEN, "FORBIDDEN", "administrator access required")
    else
        answer = handle(req)
    end
    res:set_status(answer.status)
    res:write_json(answer.body)
    return nil
end

-- POST /hub/install-run
function M.start()
    return respond(function(req): Answer
        local modules, refused = M.parse(req:body() or "")
        if not modules then return refused :: Answer end
        local actor = security.actor()
        return M.start_run(actor and actor:id() or "", modules)
    end, START)
end

-- GET /hub/install-run: one settings read and one name lookup; it writes nothing.
function M.status()
    return respond(function(): Answer
        local record, _, err = state.read(launch.KEY)
        if err then return unavailable(err) end
        return { status = http.STATUS.OK, body = M.view(record :: installer.Run, launch.active()) }
    end, STATUS)
end

return M
