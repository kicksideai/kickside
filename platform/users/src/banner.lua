-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local local_request = require("local_request")

local M = {}

M.EXPOSED = "Browser setup requires a direct connection from this machine. Restart with the same data, "
    .. "a loopback-only bind and a loopback PUBLIC_API_URL. Open /setup on the host, then restore the original settings."

M.NO_URL = "KickSide has no administrator yet. Set PUBLIC_API_URL to this machine's loopback address "
    .. "(for example http://localhost:8085) and open /setup there to create the administrator account."

M.CREATE_ADMIN = "create the administrator account in the browser, then follow the setup steps"
M.SIGN_IN = "sign in with your administrator account"
M.STARTING = "KickSide is starting; the address above is not ready for setup yet"

local STOP = "press Ctrl-C in this window; KickSide runs only while it is open"
local START = "run the same command from the same folder"
local KEEP = "keep it"

-- Info: bootstrap state and listener facts of Users, the PUBLIC_API_URL host
-- setting, whether the setup page is installed, the data directory entry value
-- and the working directory of the process when the host provides it.
type Info = {
    state: string,
    loopback_setup: boolean?,
    setup_scheme: string?,
    public_url: string?,
    setup_ready: boolean?,
    listening: boolean?,
    data_dir: string?,
    cwd: string?,
}

M.Info = Info

type StartAgain = {start: string, data: string?}

M.StartAgain = StartAgain

-- data_path writes the data folder: absolute when the working directory is
-- known and the configured directory is relative. The separator is the one the
-- working directory uses.
local function data_path(data_dir: string?, cwd: string?): string?
    if type(data_dir) ~= "string" or data_dir == "" then return nil end
    local trimmed = data_dir:gsub("[/\\]+$", "")
    if trimmed:sub(1, 1) == "/" or trimmed:match("^%a:[/\\]") then return trimmed end
    local relative = trimmed:gsub("^%.[/\\]", "")
    if type(cwd) ~= "string" or cwd == "" then return "./" .. relative end
    local sep = cwd:find("\\", 1, true) and "\\" or "/"
    return (cwd:gsub("[/\\]+$", "")) .. sep .. (sep == "\\" and relative:gsub("/", "\\") or relative)
end

-- plan decides the address and the next step for a state, and whether the
-- instance can be used from them now.
local function plan(info: Info): (string?, string, boolean)
    if info.state == "sealed" then
        return info.public_url, M.SIGN_IN, true
    end
    if info.loopback_setup and not info.public_url then return nil, M.NO_URL, true end
    local origin = info.loopback_setup and local_request.loopback_origin(info.public_url, info.setup_scheme or "http") or nil
    if not origin then return nil, M.EXPOSED, true end
    if info.setup_ready ~= true then return origin, M.STARTING, false end
    return origin .. "/setup", M.CREATE_ADMIN, true
end

-- start_again answers how a person starts this instance again and where its data
-- is, for every place that tells it.
function M.start_again(info: {data_dir: string?, cwd: string?}): StartAgain
    return {start = START, data = data_path(info.data_dir, info.cwd)}
end

-- render returns the banner text and whether the instance is ready for the
-- step it names. The block is key: value lines.
function M.render(info: Info): (string, boolean)
    local url, next_step, ready = plan(info)
    ready = ready and info.listening ~= false
    local lines = {"KickSide " .. (ready and "is ready" or "is starting")}
    if url then lines[#lines + 1] = "  url: " .. url end
    lines[#lines + 1] = "  next: " .. next_step
    local again = M.start_again(info)
    if again.data then lines[#lines + 1] = "  data: " .. again.data .. " (" .. KEEP .. ")" end
    lines[#lines + 1] = "  stop: " .. STOP
    lines[#lines + 1] = "  start: " .. again.start
    return table.concat(lines, "\n"), ready
end

-- failure names a web server that cannot listen.
function M.failure(address: string?, detail: string?): string
    local where = address and (" on " .. address) or ""
    local why = detail and detail ~= "" and (": " .. detail) or ""
    return "KickSide cannot start its web server" .. where .. why
        .. "\n  next: free this port or stop the program that uses it, then start KickSide again"
end

return M
