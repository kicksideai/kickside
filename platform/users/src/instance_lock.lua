-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local channel = require("channel")
local fs = require("fs")
local json = require("json")
local process = require("process")
local registry = require("registry")
local store = require("store")
local system = require("system")
local time = require("time")
local uuid = require("uuid")
local banner = require("banner")
local local_request = require("local_request")
local web_server = require("web_server")

local M = {}

M.LOCK_FILE = "instance.lock"
M.STATE_STORE = "kickside.users:instance_state"
M.STATE_KEY = "status"

local BANNER_CONFIG = "kickside.users:banner_config"
local SETUP_CONFIG = "kickside.users:setup_config"

local DEFAULT_HEARTBEAT_SECONDS = 1
local DEFAULT_STALE_SECONDS = 5
local DEFAULT_CONFIRM_SECONDS = 2.5
local DEFAULT_POLL_MS = 250
local DEFAULT_CHECK_POLL_MS = 100
local MAX_ACQUIRE_ATTEMPTS = 5

type LockRecord = {
    instance_id: string,
    pid: number?,
    address: string?,
    seq: number,
    heartbeat_at: number,
}

type InstanceState = {
    status: string,
    instance_id: string?,
    address: string?,
    data_path: string?,
    pid: number?,
    message: string?,
}

-- failure writes one clear line naming the running installation and its address.
function M.failure(address: string?, data_path: string?): string
    local at = type(address) == "string" and address ~= "" and (" at " .. address) or ""
    local line = "This KickSide installation is already running" .. at .. "."
    if type(data_path) == "string" and data_path ~= "" then
        line = line .. " Data folder: " .. data_path
    end
    return line
end

-- address_from chooses the public address of this instance, falling back to the
-- configured listener address when PUBLIC_API_URL is unset or targets a
-- different local port than the listener.
function M.address_from(public_url: string?, listen_addr: string?): string?
    local listen_url: string? = nil
    local listen_port: number? = nil
    if type(listen_addr) == "string" and listen_addr ~= "" then
        if listen_addr:sub(1, 1) == ":" then
            listen_url = "http://localhost" .. listen_addr
            listen_port = tonumber(listen_addr:sub(2))
        elseif listen_addr:match("^https?://") then
            listen_url = listen_addr
        else
            listen_url = "http://" .. listen_addr
            listen_port = tonumber(listen_addr:match(":(%d+)$") or "")
        end
    end
    if type(public_url) == "string" and public_url ~= "" then
        if listen_port and listen_port > 0 then
            local parsed = local_request.parse(public_url, true)
            if parsed and local_request.is_loopback_url(public_url, parsed.scheme) and parsed.port ~= listen_port then
                return parsed.scheme .. "://" .. parsed.host .. ":" .. tostring(listen_port)
            end
        end
        return public_url
    end
    return listen_url
end

local function decode_record(codec: any, raw: unknown): LockRecord?
    if type(raw) ~= "string" or raw == "" then return nil end
    local parsed, err = codec.decode(raw)
    if err or type(parsed) ~= "table" then return nil end
    if type(parsed.instance_id) ~= "string" or parsed.instance_id == "" then return nil end
    if type(parsed.heartbeat_at) ~= "number" or type(parsed.seq) ~= "number" then return nil end
    return {
        instance_id = parsed.instance_id,
        pid = type(parsed.pid) == "number" and parsed.pid or nil,
        address = type(parsed.address) == "string" and parsed.address ~= "" and parsed.address or nil,
        seq = parsed.seq,
        heartbeat_at = parsed.heartbeat_at,
    }
end

local function encode_record(codec: any, rec: LockRecord): (string?, unknown?)
    return codec.encode({
        instance_id = rec.instance_id,
        pid = rec.pid,
        address = rec.address,
        seq = rec.seq,
        heartbeat_at = rec.heartbeat_at,
    })
end

local function read_record(vol: any, codec: any): (LockRecord?, boolean, unknown?)
    local raw, err = vol:readfile(M.LOCK_FILE)
    if err then
        if errors.is(err, errors.NOT_FOUND) then return nil, false, nil end
        return nil, true, err
    end
    return decode_record(codec, raw), true, nil
end

local function remove_if_matching(vol: any, codec: any, expected_id: string?)
    if expected_id then
        local current, exists = read_record(vol, codec)
        if not exists then return end
        if current and current.instance_id ~= expected_id then return end
    end
    vol:remove(M.LOCK_FILE)
end

local function is_cancel(picked: any, lifecycle: any, proc: any): boolean
    if picked.channel ~= lifecycle then return false end
    if picked.ok == false then return true end
    local ev = picked.value
    return type(ev) == "table" and ev.kind == proc.event.CANCEL
end

local function wait_or_cancel(lifecycle: any, duration: string, select_ch: any, clock: any, proc: any): boolean
    local timer = clock.after(duration)
    while true do
        local picked = select_ch.select({ lifecycle:case_receive(), timer:case_receive() })
        if picked.channel == timer then return false end
        if is_cancel(picked, lifecycle, proc) then return true end
    end
end

local function publish_state(state_store: any, value: InstanceState)
    if not state_store then return end
    state_store:set(M.STATE_KEY, value)
end

local function open_state_store(stores: any): any?
    local st, err = stores.get(M.STATE_STORE)
    if err or not st then return nil end
    return st
end

local function resolve_instance_info(deps: any): (string?, string?, string?)
    local reg = deps.registry or registry
    local sys = deps.system or system
    local req = deps.local_request or local_request
    local ban = deps.banner or banner

    local config = reg.get(BANNER_CONFIG)
    local data_dir_id = config and config.meta and config.meta.data_dir
    if type(data_dir_id) ~= "string" or data_dir_id == "" then return nil, nil, nil end

    local dir_entry = reg.get(data_dir_id)
    local dir_path = dir_entry and dir_entry.data and dir_entry.data.directory
    local cwd = sys.process.cwd()
    local data_path = ban.start_again({
        data_dir = type(dir_path) == "string" and dir_path or nil,
        cwd = type(cwd) == "string" and cwd or nil,
    }).data

    local public_url = req.public_url()
    local setup_cfg = reg.get(SETUP_CONFIG)
    local server_id = setup_cfg and setup_cfg.meta and setup_cfg.meta.server
    local server_entry = type(server_id) == "string" and server_id ~= "" and reg.get(server_id) or nil
    local listen_addr = server_entry and server_entry.data and server_entry.data.addr
    local address = M.address_from(public_url, type(listen_addr) == "string" and listen_addr or nil)

    return data_dir_id, data_path, address
end

-- is_held answers whether startup may proceed as the sole holder of the data
-- folder. Returns false while the lock check is still running or another
-- instance holds the folder.
function M.is_held(dependencies: any?): boolean
    local deps = dependencies or {}
    local stores = deps.store or store
    local st = open_state_store(stores)
    if not st then return true end
    local value, err = st:get(M.STATE_KEY)
    if err or type(value) ~= "table" then return true end
    local status = (value :: InstanceState).status
    return status ~= "busy" and status ~= "checking"
end

-- run_lock acquires the per-data-folder instance lock, publishes its outcome to
-- instance_state, maintains the heartbeat while running, and removes the lock
-- file on clean shutdown.
function M.run_lock(dependencies: any?): number
    local deps = dependencies or {}
    local server = deps.web_server or web_server
    local filesystem = deps.fs or fs
    local codec = deps.json or json
    local stores = deps.store or store
    local sys = deps.system or system
    local clock = deps.time or time
    local select_ch = deps.channel or channel
    local proc = deps.process or process
    local ids = deps.uuid or uuid

    local heartbeat_seconds = deps.heartbeat_seconds or DEFAULT_HEARTBEAT_SECONDS
    local stale_seconds = deps.stale_seconds or DEFAULT_STALE_SECONDS
    local confirm_seconds = deps.confirm_seconds or DEFAULT_CONFIRM_SECONDS
    local poll_ms = deps.poll_ms or DEFAULT_POLL_MS
    local now_fn = deps.now or function(): number return clock.now():unix() end

    local lifecycle = proc.events()
    local state_store = open_state_store(stores)

    if not server.starts_with_boot() then
        publish_state(state_store, { status = "disabled" })
        return 0
    end

    local data_dir_id, data_path, address = resolve_instance_info(deps)
    if not data_dir_id then
        publish_state(state_store, { status = "disabled" })
        return 0
    end

    local vol, fs_err = filesystem.get(data_dir_id)
    if fs_err or not vol then
        if fs_err and errors.is(fs_err, errors.NOT_FOUND) then
            publish_state(state_store, { status = "disabled" })
            return 0
        end
        publish_state(state_store, {
            status = "error",
            message = "could not access KickSide data folder: " .. tostring(fs_err),
        })
        return 0
    end

    publish_state(state_store, { status = "checking", data_path = data_path })

    local raw_id, id_err = ids.v4()
    if id_err or type(raw_id) ~= "string" or raw_id == "" then
        publish_state(state_store, { status = "error", message = "could not generate instance lock id" })
        return 0
    end
    local my_id: string = raw_id
    local pid_val = sys.process.pid()
    local my_pid = type(pid_val) == "number" and pid_val or nil
    local poll_duration = tostring(poll_ms) .. "ms"
    local heartbeat_duration = tostring(heartbeat_seconds) .. "s"
    local acquired = false

    for _ = 1, MAX_ACQUIRE_ATTEMPTS do
        local initial: LockRecord = {
            instance_id = my_id,
            pid = my_pid,
            address = address,
            seq = 1,
            heartbeat_at = now_fn(),
        }
        local encoded, enc_err = encode_record(codec, initial)
        if enc_err or not encoded then
            publish_state(state_store, { status = "error", message = "could not encode instance lock" })
            return 0
        end

        local ok, write_err = vol:writefile(M.LOCK_FILE, encoded, "wx")
        if ok then
            acquired = true
            break
        end
        if not write_err or not errors.is(write_err, errors.ALREADY_EXISTS) then
            publish_state(state_store, {
                status = "error",
                message = "could not create KickSide instance lock: " .. tostring(write_err),
            })
            return 0
        end

        local existing, exists, read_err = read_record(vol, codec)
        if not exists then
            -- Previous holder removed the lock file between wx and read; retry.
        elseif read_err then
            publish_state(state_store, {
                status = "error",
                message = "could not read KickSide instance lock: " .. tostring(read_err),
            })
            return 0
        elseif not existing then
            -- Empty or partially written file: give a concurrent creator one poll
            -- to finish writing before treating it as corrupt/stale.
            if wait_or_cancel(lifecycle, poll_duration, select_ch, clock, proc) then return 0 end
            local rechecked, still_exists = read_record(vol, codec)
            if still_exists and not rechecked then
                vol:remove(M.LOCK_FILE)
            end
        else
            local age = now_fn() - existing.heartbeat_at
            if age >= stale_seconds then
                remove_if_matching(vol, codec, existing.instance_id)
            else
                local steps = math.max(1, math.ceil((confirm_seconds * 1000) / poll_ms))
                local alive_record: LockRecord? = nil
                local vanished = false
                for _ = 1, steps do
                    if wait_or_cancel(lifecycle, poll_duration, select_ch, clock, proc) then return 0 end
                    local latest, still_exists = read_record(vol, codec)
                    if not still_exists then
                        vanished = true
                        break
                    end
                    if latest and (latest.instance_id ~= existing.instance_id
                        or latest.seq ~= existing.seq
                        or latest.heartbeat_at ~= existing.heartbeat_at) then
                        alive_record = latest
                        break
                    end
                end
                if alive_record then
                    publish_state(state_store, {
                        status = "busy",
                        address = alive_record.address or existing.address,
                        data_path = data_path,
                        pid = alive_record.pid or existing.pid,
                    })
                    -- Wait for shutdown cancellation without touching the running instance's lock.
                    while true do
                        local ev, open = lifecycle:receive()
                        if not open or (type(ev) == "table" and ev.kind == proc.event.CANCEL) then
                            return 0
                        end
                    end
                elseif not vanished then
                    -- Heartbeat did not advance within confirm_seconds; previous holder died.
                    remove_if_matching(vol, codec, existing.instance_id)
                end
            end
        end
    end

    if not acquired then
        local latest = read_record(vol, codec)
        publish_state(state_store, {
            status = "busy",
            address = latest and latest.address or nil,
            data_path = data_path,
            pid = latest and latest.pid or nil,
        })
        return 0
    end

    publish_state(state_store, {
        status = "held",
        instance_id = my_id,
        address = address,
        data_path = data_path,
        pid = my_pid,
    })

    local seq = 1
    while true do
        if wait_or_cancel(lifecycle, heartbeat_duration, select_ch, clock, proc) then
            break
        end
        local current = read_record(vol, codec)
        if current and current.instance_id == my_id then
            seq = seq + 1
            local updated = encode_record(codec, {
                instance_id = my_id,
                pid = my_pid,
                address = address,
                seq = seq,
                heartbeat_at = now_fn(),
            })
            if updated then
                vol:writefile(M.LOCK_FILE, updated, "w")
            end
        end
    end

    remove_if_matching(vol, codec, my_id)
    return 0
end

-- run_check is the boot gate: it finishes once this process owns the data folder
-- (or locking is disabled) and fails with one clear line when another KickSide
-- instance is already running from this folder.
function M.run_check(dependencies: any?): (number?, error?)
    local deps = dependencies or {}
    local server = deps.web_server or web_server
    local stores = deps.store or store
    local clock = deps.time or time
    local select_ch = deps.channel or channel
    local proc = deps.process or process
    local poll_ms = deps.check_poll_ms or DEFAULT_CHECK_POLL_MS
    local poll_duration = tostring(poll_ms) .. "ms"

    if not server.starts_with_boot() then return 0, nil end

    local lifecycle = proc.events()
    local state_store = open_state_store(stores)
    if not state_store then return 0, nil end

    while true do
        local value, err = state_store:get(M.STATE_KEY)
        if not err and type(value) == "table" then
            local current = value :: InstanceState
            if current.status == "held" or current.status == "disabled" then
                return 0, nil
            elseif current.status == "busy" then
                return nil, errors.new({
                    kind = errors.ALREADY_EXISTS,
                    message = M.failure(current.address, current.data_path),
                    retryable = false,
                })
            elseif current.status == "error" then
                return nil, errors.new({
                    kind = errors.UNAVAILABLE,
                    message = current.message or "could not lock KickSide data folder",
                    retryable = false,
                })
            end
        end
        if wait_or_cancel(lifecycle, poll_duration, select_ch, clock, proc) then
            return 0, nil
        end
    end
end

return M
