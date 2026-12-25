-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local json = require("json")
local registry = require("registry")
local instance_lock = require("instance_lock")

local function memory_fs(initial_files: { [string]: string }?)
    local files: { [string]: string } = {}
    for k, v in pairs(initial_files or {}) do files[k] = v end
    local vol = {}
    function vol:writefile(path: string, data: string, mode: string?): (boolean, error?)
        if mode == "wx" and files[path] ~= nil then
            return false, errors.new({ kind = errors.ALREADY_EXISTS, message = "file exists" })
        end
        files[path] = data
        return true, nil
    end
    function vol:readfile(path: string): (string?, error?)
        local content = files[path]
        if content == nil then
            return nil, errors.new({ kind = errors.NOT_FOUND, message = "not found" })
        end
        return content, nil
    end
    function vol:remove(path: string): (boolean, error?)
        if files[path] == nil then
            return false, errors.new({ kind = errors.NOT_FOUND, message = "not found" })
        end
        files[path] = nil
        return true, nil
    end
    return vol, files
end

local function memory_store()
    local data: { [string]: any } = {}
    local st = {}
    function st:get(key: string): (any, error?)
        local v = data[key]
        if v == nil then return nil, errors.new({ kind = errors.NOT_FOUND, message = "not found" }) end
        return v, nil
    end
    function st:set(key: string, value: any): (boolean, error?)
        data[key] = value
        return true, nil
    end
    return st, data
end

local function make_deps(options: any?)
    local opts = options or {}
    local vol, files = opts.vol or memory_fs(opts.initial_files), opts.files
    if not files then
        vol, files = memory_fs(opts.initial_files)
    end
    local st, state_data = memory_store()
    local now = opts.now or 1000
    local id_seq = 0
    local cancel_after = opts.cancel_after
    local ticks = 0
    local lifecycle = {
        case_receive = function() return "lifecycle" end,
        receive = function() return { kind = "pid.cancel" }, true end,
    }
    local timer = { case_receive = function() return "timer" end }
    local entries: { [string]: any } = {
        ["kickside.users:banner_config"] = { meta = { data_dir = opts.data_dir_id == false and nil or (opts.data_dir_id or "app:data_dir") } },
        ["app:data_dir"] = { data = { directory = opts.directory or "./.wippy/" } },
        ["kickside.users:setup_config"] = { meta = { server = "app:gateway" } },
        ["app:gateway"] = { data = { addr = opts.listen_addr or "127.0.0.1:9191" } },
    }
    local deps = {
        web_server = { starts_with_boot = function(): boolean return opts.starts_with_boot ~= false end },
        fs = {
            get = function(id: string)
                if opts.fs_missing then return nil, errors.new({ kind = errors.NOT_FOUND, message = "no fs" }) end
                test.eq(id, opts.data_dir_id or "app:data_dir")
                return vol, nil
            end,
        },
        json = json,
        registry = {
            get = function(id: string)
                local entry = entries[id]
                if not entry then return nil, errors.new({ kind = errors.NOT_FOUND, message = "missing" }) end
                return entry, nil
            end,
        },
        store = { get = function() return st, nil end },
        system = {
            process = {
                pid = function() return opts.pid or 4242 end,
                cwd = function() return opts.cwd or "/home/alice/kickside" end,
            },
        },
        local_request = {
            public_url = function() return opts.public_url, nil end,
        },
        uuid = {
            v4 = function()
                id_seq = id_seq + 1
                return (opts.instance_id or "inst-new") .. (id_seq > 1 and ("-" .. tostring(id_seq)) or "")
            end,
        },
        process = {
            event = { CANCEL = "pid.cancel" },
            events = function() return lifecycle end,
        },
        time = {
            after = function() return timer end,
        },
        channel = {
            select = function()
                ticks = ticks + 1
                if opts.on_tick then opts.on_tick(ticks, files, function(dt: number) now = now + dt end) end
                if cancel_after and ticks >= cancel_after then
                    return { channel = lifecycle, ok = true, value = { kind = "pid.cancel" } }
                end
                now = now + 1
                return { channel = timer, ok = true, value = nil }
            end,
        },
        now = function() return now end,
        heartbeat_seconds = 1,
        stale_seconds = 5,
        confirm_seconds = 2,
        poll_ms = 500,
    }
    return { deps = deps, files = files, state = state_data, vol = vol, store = st }
end

return {run = test.run_cases(function()
    test.describe("instance lock", function()
        test.it("registers the instance lock service and boot gate on their own host", function()
            local host, host_err = registry.get("kickside.users:instance_host")
            test.is_nil(host_err)
            test.not_nil(host)
            test.eq(host.kind, "process.host")
            test.is_true(host.meta.private)
            test.is_true(host.data.lifecycle.auto_start)

            local lock_svc, lock_err = registry.get("kickside.users:instance_lock.service")
            test.is_nil(lock_err)
            test.not_nil(lock_svc)
            test.eq(lock_svc.data.host, "kickside.users:instance_host")
            test.is_true(lock_svc.data.lifecycle.auto_start)

            local check_svc, check_err = registry.get("kickside.users:instance_check.service")
            test.is_nil(check_err)
            test.not_nil(check_svc)
            test.eq(check_svc.data.host, "kickside.users:instance_host")
            test.eq(check_svc.data.lifecycle.startup, "complete")
            test.is_true(check_svc.data.lifecycle.auto_start)

            local web_svc, web_err = registry.get("kickside.users:web_server_check.service")
            test.is_nil(web_err)
            test.not_nil(web_svc)
            local web_deps = web_svc.data.lifecycle and web_svc.data.lifecycle.depends_on or {}
            local gated = false
            for _, dep in ipairs(web_deps) do
                if dep == "kickside.users:instance_check.service" then gated = true end
            end
            test.is_true(gated, "web_server_check.service must wait for instance_check.service")

            local policy, pol_err = registry.get("kickside.users.security:instance_lock_access")
            test.is_nil(pol_err)
            test.not_nil(policy)
        end)

        test.it("formats one clear line naming the running installation, address, and data folder", function()
            local line = instance_lock.failure("http://localhost:9190", "/Users/john/kickside/.wippy")
            test.is_true(line:find("\n", 1, true) == nil)
            test.is_true(line:find("already running", 1, true) ~= nil)
            test.is_true(line:find("http://localhost:9190", 1, true) ~= nil)
            test.is_true(line:find("/Users/john/kickside/.wippy", 1, true) ~= nil)

            local no_addr = instance_lock.failure(nil, "/Users/john/kickside/.wippy")
            test.is_true(no_addr:find("\n", 1, true) == nil)
            test.is_true(no_addr:find("already running", 1, true) ~= nil)
            test.is_true(no_addr:find("/Users/john/kickside/.wippy", 1, true) ~= nil)
        end)

        test.it("derives the address from PUBLIC_API_URL or falls back to the listener address", function()
            test.eq(instance_lock.address_from("http://localhost:9190", "127.0.0.1:9190"), "http://localhost:9190")
            test.eq(instance_lock.address_from("http://localhost:8085", "127.0.0.1:9190"), "http://localhost:9190")
            test.eq(instance_lock.address_from("https://kickside.example.com", "127.0.0.1:9190"), "https://kickside.example.com")
            test.eq(instance_lock.address_from(nil, "127.0.0.1:9190"), "http://127.0.0.1:9190")
            test.eq(instance_lock.address_from("", ":9190"), "http://localhost:9190")
            test.is_nil(instance_lock.address_from(nil, nil))
        end)

        test.it("acquires the lock, advances heartbeats, and removes the lock on clean shutdown", function()
            local seen_seqs: { number } = {}
            local h = make_deps({
                public_url = "http://localhost:9190",
                listen_addr = "127.0.0.1:9190",
                cancel_after = 3,
                on_tick = function(_, files)
                    local raw = files[instance_lock.LOCK_FILE]
                    if raw then
                        local rec = assert(json.decode(raw))
                        seen_seqs[#seen_seqs + 1] = rec.seq
                    end
                end,
            })
            test.eq(instance_lock.run_lock(h.deps), 0)
            test.eq(h.state[instance_lock.STATE_KEY].status, "held")
            test.eq(h.state[instance_lock.STATE_KEY].address, "http://localhost:9190")
            test.eq(#seen_seqs, 3)
            test.eq(seen_seqs[1], 1)
            test.eq(seen_seqs[2], 2)
            test.eq(seen_seqs[3], 3)
            test.is_nil(h.files[instance_lock.LOCK_FILE])
        end)

        test.it("stops a second instance on another port when the first instance is alive, leaving its lock untouched", function()
            local existing = assert(json.encode({
                instance_id = "inst-first",
                pid = 1111,
                address = "http://localhost:9190",
                seq = 5,
                heartbeat_at = 1000,
            }))
            local h = make_deps({
                public_url = "http://localhost:9191",
                listen_addr = "127.0.0.1:9191",
                initial_files = { [instance_lock.LOCK_FILE] = existing },
                now = 1001,
                on_tick = function(tick, files)
                    if tick == 1 then
                        -- First instance heartbeats while second instance is checking.
                        files[instance_lock.LOCK_FILE] = assert(json.encode({
                            instance_id = "inst-first",
                            pid = 1111,
                            address = "http://localhost:9190",
                            seq = 6,
                            heartbeat_at = 1002,
                        }))
                    end
                end,
            })
            test.eq(instance_lock.run_lock(h.deps), 0)
            local state = h.state[instance_lock.STATE_KEY]
            test.eq(state.status, "busy")
            test.eq(state.address, "http://localhost:9190")
            test.is_false(instance_lock.is_held({ store = h.deps.store }))

            -- The running instance's lock file is untouched.
            local surviving_raw = assert(h.files[instance_lock.LOCK_FILE])
            local surviving = assert(json.decode(surviving_raw))
            test.eq(surviving.instance_id, "inst-first")
            test.eq(surviving.seq, 6)

            -- The boot gate fails with one line naming the running installation's address.
            local res, err = instance_lock.run_check(h.deps)
            test.is_nil(res)
            test.not_nil(err)
            test.is_true(errors.is(err, errors.ALREADY_EXISTS))
            test.is_true(err:message():find("\n", 1, true) == nil)
            test.is_true(err:message():find("http://localhost:9190", 1, true) ~= nil)
            test.is_true(err:message():find("/home/alice/kickside/.wippy", 1, true) ~= nil)
        end)

        test.it("reclaims an expired stale lock from a crashed process immediately", function()
            local stale = assert(json.encode({
                instance_id = "inst-dead",
                pid = 9999,
                address = "http://localhost:9190",
                seq = 12,
                heartbeat_at = 900,
            }))
            local h = make_deps({
                public_url = "http://localhost:9191",
                initial_files = { [instance_lock.LOCK_FILE] = stale },
                now = 1000,
                cancel_after = 1,
            })
            test.eq(instance_lock.run_lock(h.deps), 0)
            test.eq(h.state[instance_lock.STATE_KEY].status, "held")
            test.eq(h.state[instance_lock.STATE_KEY].instance_id, "inst-new")
            test.is_true(instance_lock.is_held({ store = h.deps.store }))
            local res, err = instance_lock.run_check(h.deps)
            test.eq(res, 0)
            test.is_nil(err)
        end)

        test.it("reclaims a recently crashed lock whose heartbeat never advances", function()
            local crashed = assert(json.encode({
                instance_id = "inst-killed",
                pid = 8888,
                address = "http://localhost:9190",
                seq = 4,
                heartbeat_at = 999,
            }))
            local h = make_deps({
                public_url = "http://localhost:9191",
                initial_files = { [instance_lock.LOCK_FILE] = crashed },
                now = 1000,
                cancel_after = 5,
            })
            test.eq(instance_lock.run_lock(h.deps), 0)
            test.eq(h.state[instance_lock.STATE_KEY].status, "held")
            test.eq(h.state[instance_lock.STATE_KEY].instance_id, "inst-new")
        end)

        test.it("reclaims a corrupt lock file cleanly", function()
            local h = make_deps({
                public_url = "http://localhost:9191",
                initial_files = { [instance_lock.LOCK_FILE] = "{truncated" },
                now = 1000,
                cancel_after = 2,
            })
            test.eq(instance_lock.run_lock(h.deps), 0)
            test.eq(h.state[instance_lock.STATE_KEY].status, "held")
        end)

        test.it("is a no-op when data_dir is absent or the web server does not start on boot", function()
            local missing = make_deps({ fs_missing = true })
            test.eq(instance_lock.run_lock(missing.deps), 0)
            test.eq(missing.state[instance_lock.STATE_KEY].status, "disabled")
            test.is_true(instance_lock.is_held({ store = missing.deps.store }))
            local r1, e1 = instance_lock.run_check(missing.deps)
            test.eq(r1, 0)
            test.is_nil(e1)

            local no_boot = make_deps({ starts_with_boot = false })
            test.eq(instance_lock.run_lock(no_boot.deps), 0)
            test.eq(no_boot.state[instance_lock.STATE_KEY].status, "disabled")
            local r2, e2 = instance_lock.run_check(no_boot.deps)
            test.eq(r2, 0)
            test.is_nil(e2)
        end)
    end)
end)}
