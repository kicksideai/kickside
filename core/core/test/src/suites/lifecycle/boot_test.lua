local test = require("test")
local process = require("process")
local time = require("time")
local channel = require("channel")
local registry = require("registry")
local events = require("events")
local sql = require("sql")
local security = require("security")
local uuid = require("uuid")
local provision = require("provision")
local consts = require("lifecycle_consts")
local autoinit = require("autoinit")
local logger = require("logger"):named("kickside.lifecycle")
local funcs = require("funcs")
local contract = require("contract")
local migration_runner = require("migration_runner")
local core_db = require("core_db")

local function log_field(data: any, key: string): string?
    for _, field in ipairs(data.fields) do
        if field.key == key then return field.string end
    end
    return nil
end

local function define_startup_tests()
    test.describe("lifecycle boot startup upgrade", function()
        test.it("applies an update delivered while the named boot is still converging", function()
            local original_version = assert(registry.current_version())
            local topic = "test.lifecycle.startup:" .. uuid.v7()
            local name = topic .. ":owner"
            local entry_id = "app:startup_boot_" .. uuid.v7():gsub("-", "_")
            local replies = assert(process.listen(topic))
            local notifications = process.events()
            local pid, exited
            local ok, failure = pcall(function()
                local entry = assert(registry.get("kickside.core.lifecycle:boot_process"))
                local source, names = entry.data.source:gsub("consts.BOOT_NAME", string.format("%q", name))
                test.eq(names, 1)
                local barrier = "    local release = assert(process.listen(" .. string.format("%q", topic .. ":release") .. "))\n"
                    .. "    assert(process.send(" .. string.format("%q", tostring(process.pid())) .. ", "
                    .. string.format("%q", topic) .. ", {phase = 'converging', pid = tostring(process.pid())}))\n"
                    .. "    local selected = channel.select({release:case_receive(), time.after('10s'):case_receive()})\n"
                    .. "    assert(selected.channel == release, 'initial convergence barrier is not released')\n"
                    .. "    process.unlisten(release)\n"
                local blocked, count = source:gsub("    local count, converge_err, pending = converge.state%(%)", function(line)
                    return barrier .. line
                end, 1)
                test.eq(count, 1, "the barrier holds the first convergence open")
                local data = {}
                for key, value in pairs(entry.data) do data[key] = value end
                data.source = blocked
                local changes = assert(registry.snapshot()):changes()
                changes:create({id = entry_id, kind = entry.kind, data = data})
                test.is_nil(select(2, changes:apply()))
                pid = assert(process.spawn_monitored(entry_id, "app:processes"))
                local function phase(expected: string)
                    local selected = channel.select({replies:case_receive(), notifications:case_receive(), time.after("10s"):case_receive()})
                    if selected.channel == notifications and selected.value.kind == process.event.EXIT
                        and tostring(selected.value.from) == tostring(pid) then exited = true end
                    test.eq(selected.channel, replies, "boot exits or times out before " .. expected)
                    if selected.channel ~= replies then error("startup upgrade does not reach " .. expected) end
                    test.eq(selected.value.phase, expected)
                    test.eq(selected.value.pid, tostring(pid))
                    test.eq(tostring(assert(process.registry.lookup(name, process.registry.CONSISTENT))), tostring(pid))
                end
                phase("converging")
                local activation = "    assert(process.send(" .. string.format("%q", tostring(process.pid())) .. ", "
                    .. string.format("%q", topic) .. ", {phase = 'upgraded', pid = tostring(process.pid())}))\n"
                data.source, count = source:gsub("local function main%(_args: any%): any\n", function(line)
                    return line .. activation
                end, 1)
                test.eq(count, 1, "the update identifies the new code generation")
                changes = assert(registry.snapshot()):changes()
                changes:update({id = entry_id, kind = entry.kind, data = data})
                test.is_nil(select(2, changes:apply()))
                test.is_nil(select(2, process.send(pid, topic .. ":release", true)))
                phase("upgraded")
            end)
            if pid and not exited then
                test.is_nil(select(2, process.cancel(pid)))
                local deadline = time.after("10s")
                while true do
                    local selected = channel.select({notifications:case_receive(), deadline:case_receive()})
                    test.eq(selected.channel, notifications, "the owned startup boot does not stop")
                    if selected.channel ~= notifications then error("startup boot cleanup times out") end
                    if tostring(selected.value.from) == tostring(pid) and selected.value.kind == process.event.EXIT then
                        test.is_nil(selected.value.result.error)
                        break
                    end
                end
            end
            process.unlisten(replies)
            test.is_nil(select(2, registry.apply_version(original_version)))
            if not ok then error(failure) end
        end)

        test.it("retries converge.page when convergence returns an error with unset retryable", function()
            local original_version = assert(registry.current_version())
            local topic = "test.lifecycle.retry:" .. uuid.v7()
            local name = topic .. ":owner"
            local entry_id = "app:retry_boot_" .. uuid.v7():gsub("-", "_")
            local replies = assert(process.listen(topic))
            local notifications = process.events()
            local pid, exited
            local ok, failure = pcall(function()
                local entry = assert(registry.get("kickside.core.lifecycle:boot_process"))
                local source, names = entry.data.source:gsub("consts.BOOT_NAME", string.format("%q", name))
                test.eq(names, 1)
                local stub = [[
    local page_attempts = 0
    local orig_state = converge.state
    local orig_page = converge.page
    local orig_ensure = converge.ensure_system
    local orig_sig = converge.system_signature
    converge.state = function()
        return 0, nil, { actor = true, scope = true, continuation = { cursor = 1 } }
    end
    converge.page = function()
        page_attempts = page_attempts + 1
        if page_attempts == 1 then
            return nil, errors.new({ kind = errors.UNAVAILABLE, message = "unset retryable page failure" })
        end
        assert(process.send(]] .. string.format("%q", tostring(process.pid())) .. ", " .. string.format("%q", topic) .. [[, { phase = "page_retried", attempts = page_attempts }))
        return nil, nil
    end
    local ensure_attempts = 0
    converge.system_signature = function() return nil end
    converge.ensure_system = function()
        ensure_attempts = ensure_attempts + 1
        if ensure_attempts == 1 then
            return nil, errors.new({ kind = errors.UNAVAILABLE, message = "unset retryable ensure failure" })
        end
        assert(process.send(]] .. string.format("%q", tostring(process.pid())) .. ", " .. string.format("%q", topic) .. [[, { phase = "ensure_retried", attempts = ensure_attempts }))
        return 1, nil
    end
    consts.SCHEMA_RETRY_MS = 20
]]
                local patched, count = source:gsub("    local last_signature = converge.system_signature%(%)", function(line)
                    return stub .. line
                end, 1)
                test.eq(count, 1)
                local data = {}
                for key, value in pairs(entry.data) do data[key] = value end
                data.source = patched
                local changes = assert(registry.snapshot()):changes()
                changes:create({id = entry_id, kind = entry.kind, data = data})
                test.is_nil(select(2, changes:apply()))
                pid = assert(process.spawn_monitored(entry_id, "app:processes"))

                -- First: converge.page fails once with retryable=nil and must retry and succeed on attempt 2.
                local selected = channel.select({replies:case_receive(), notifications:case_receive(), time.after("5s"):case_receive()})
                if selected.channel == notifications and selected.value.kind == process.event.EXIT
                    and tostring(selected.value.from) == tostring(pid) then exited = true end
                test.eq(selected.channel, replies, "boot must retry converge.page when error retryable is nil")
                test.eq(selected.value.phase, "page_retried")
                test.eq(selected.value.attempts, 2)

                -- Second: trigger a registry event; ensure_system fails once with retryable=nil and must retry on attempt 2.
                local bump = assert(registry.snapshot()):changes()
                bump:create({id = entry_id .. "_bump", kind = "registry.entry", meta = {comment = "retry ensure"}})
                test.is_nil(select(2, bump:apply()))
                local selected2 = channel.select({replies:case_receive(), notifications:case_receive(), time.after("5s"):case_receive()})
                if selected2.channel == notifications and selected2.value.kind == process.event.EXIT
                    and tostring(selected2.value.from) == tostring(pid) then exited = true end
                test.eq(selected2.channel, replies, "boot must retry converge.ensure_system when error retryable is nil")
                test.eq(selected2.value.phase, "ensure_retried")
                test.eq(selected2.value.attempts, 2)
            end)
            if pid and not exited then
                test.is_nil(select(2, process.cancel(pid)))
                local deadline = time.after("5s")
                while true do
                    local selected = channel.select({notifications:case_receive(), deadline:case_receive()})
                    if selected.channel ~= notifications then error("retry boot cleanup times out") end
                    if tostring(selected.value.from) == tostring(pid) and selected.value.kind == process.event.EXIT then break end
                end
            end
            process.unlisten(replies)
            test.is_nil(select(2, registry.apply_version(original_version)))
            if not ok then error(failure) end
        end)
    end)

end

local function define_tests()
    test.describe("lifecycle boot convergence", function()
        local original, subscription, logs, boot_pid, trigger_name, postgres
        local await_boot: (any, string, string, ((any) -> ())?) -> boolean
        local function drop_refusal()
            if not trigger_name then return end
            local db = assert(sql.get("app:db"))
            local _, drop_err = db:execute("DROP TRIGGER " .. trigger_name .. (postgres and " ON kickside_retention_policy" or ""))
            test.is_nil(drop_err)
            if postgres then
                local _, function_err = db:execute("DROP FUNCTION " .. trigger_name .. "()")
                test.is_nil(function_err)
            end
            db:release()
            trigger_name = nil
        end
        test.after_each(function()
            drop_refusal()
            -- Restoring the registry upgrades boot again; the next case starts
            -- once that upgrade's convergence has settled.
            if original then
                local _, restore_err = registry.apply_version(original)
                test.is_nil(restore_err)
                original = nil
                await_boot(logs, boot_pid :: string, "system lifecycle resident")
            end
            if subscription then
                local _, close_err = subscription:close()
                test.is_nil(close_err)
                subscription = nil
            end
        end)

        -- Diverges the lifecycle thread's retention policy from its declaration
        -- and, given a trigger name, refuses the write that converges it back,
        -- the way a column the installed code reads is absent until the
        -- install's migrations run.
        local function diverge_with_refusal(name: string?): (string, number)
            local actor = security.new_actor(consts.SYSTEM_ACTOR, { system = true, groups = { "system", "lifecycle" } })
            local scope = assert(security.named_scope(consts.SYSTEM_SCOPE))
            local _, ensure_err = provision.ensure_system(actor, scope)
            test.is_nil(ensure_err)
            local id = consts.thread_id()
            local db = assert(sql.get("app:db"))
            postgres = tostring(db:type()) == sql.type.POSTGRES
            local policy = assert(db:query("SELECT event_hot_retention_days FROM kickside_retention_policy WHERE thread_id=$1", { id }))
            local declared_days = tonumber(policy[1].event_hot_retention_days)
            if declared_days == nil then error("retention policy has no numeric event days") end
            local _, seed_err = db:execute("UPDATE kickside_retention_policy SET event_hot_retention_days=$1 WHERE thread_id=$2", { declared_days + 1, id })
            test.is_nil(seed_err)
            if not name then
                db:release()
                return id, declared_days
            end
            trigger_name = name
            if postgres then
                local _, function_err = db:execute("CREATE FUNCTION " .. name .. "() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN IF NEW.thread_id = '" .. id .. "' THEN RAISE EXCEPTION 'boot retention refusal'; END IF; RETURN NEW; END $$")
                test.is_nil(function_err)
            end
            local statement = postgres and ("CREATE TRIGGER " .. name .. " BEFORE UPDATE ON kickside_retention_policy FOR EACH ROW EXECUTE FUNCTION " .. name .. "()")
                or ("CREATE TRIGGER " .. name .. " BEFORE UPDATE ON kickside_retention_policy WHEN NEW.thread_id='" .. id .. "' BEGIN SELECT RAISE(ABORT, 'boot retention refusal'); END")
            local _, trigger_err = db:execute(statement)
            test.is_nil(trigger_err)
            db:release()
            return id, declared_days
        end

        local function retention_days(id: string): number?
            local db = assert(sql.get("app:db"))
            local rows = assert(db:query("SELECT event_hot_retention_days FROM kickside_retention_policy WHERE thread_id=$1", { id }))
            db:release()
            return tonumber(rows[1].event_hot_retention_days)
        end

        local function service_pid(): string
            local pid = assert(process.registry.lookup(consts.BOOT_NAME, process.registry.CONSISTENT))
            return tostring(pid)
        end

        -- Waits for the boot's log line `until_message` and reports whether its
        -- convergence failed before it.
        await_boot = function(logs: any, pid: string, until_message: string, on_refusal: ((any) -> ())?): boolean
            local deadline = time.after("10s")
            local failed = false
            while true do
                local selected = channel.select({ logs:case_receive(), deadline:case_receive() })
                test.eq(selected.channel, logs, "boot does not log " .. until_message)
                if selected.channel ~= logs then return failed end
                local data = selected.value.data
                if pid == nil or log_field(data, "pid") == pid then
                    if data.entry.message == "system lifecycle convergence failed" then failed = true end
                    if on_refusal and data.entry.message == "declared thread not convergeable" then on_refusal(data) end
                    if data.entry.message == until_message then return failed end
                end
            end
        end

        -- Publishes an in-place boot upgrade together with a pending migration
        -- in `namespace` on the core database, the shape of a hot install whose
        -- code reads schema a migration creates after the registry commit.
        local function upgrade_boot_with_migration(namespace: string): string
            original = assert(registry.current_version())
            local entry = assert(registry.get("kickside.core.lifecycle:boot_process"))
            local template = assert(registry.get("kickside.core.lifecycle:pending_schema_migration"))
            local migration_id = namespace .. ":pending_schema_" .. uuid.v7():gsub("-", "_")
            local snapshot = assert(registry.snapshot())
            local changes = snapshot:changes()
            entry.meta.comment = tostring(entry.meta.comment or "") .. " contract audit " .. uuid.v7()
            changes:update(entry)
            changes:create({ id = migration_id, kind = template.kind, data = template.data,
                meta = { type = "migration", target_db = core_db.id(), timestamp = "2099-01-01T00:00:00Z",
                    comment = "Pending schema the upgraded boot converges against." } })
            local _, upgrade_err = changes:apply()
            test.is_nil(upgrade_err)
            return migration_id
        end

        local function migrations_applied(): ()
            local result, call_err = funcs.call("kickside.core.lifecycle:migrations_applied")
            test.is_nil(call_err)
            test.eq(type(result) == "table" and result.status, "success", "a resident boot sees the answer it always saw")
        end

        test.before_each(function()
            subscription = assert(events.subscribe("logs", "logs.entry"))
            logs = subscription:channel()
            boot_pid = service_pid()
            local entry = assert(registry.get("kickside.core.lifecycle:boot_process"))
            local changes = assert(registry.snapshot()):changes()
            entry.meta.comment = tostring(entry.meta.comment or "") .. " startup upgrade " .. uuid.v7()
            changes:update(entry)
            test.is_nil(select(2, changes:apply()))
            test.is_false(await_boot(logs, boot_pid, "system lifecycle resident"),
                "the startup upgrade fails initial convergence")
            test.eq(service_pid(), boot_pid, "a startup upgrade preserves the registered process")
        end)

        local debounce_binding = "kickside.core.lifecycle:boot_debounce_binding"

        local function create_debounce_thread(): (string, any)
            local actor = assert(security.new_actor("debounce-owner-" .. uuid.v7(), {}))
            local scope = assert(security.named_scope("wippy.security:process"))
            local threads = assert((contract.get("kickside.core:threads") :: any):with_actor(actor):with_scope(scope):open())
            return assert(threads:create({impl_id = debounce_binding})).thread_id, threads
        end

        local function digest_cursor(thread_id: string): table
            local db = assert(sql.get("app:db"))
            local rows = assert(db:query([[SELECT p.id AS projection_id,p.body,c.id,c.generation,c.last_seq,c.job_id,
                c.debounce_idle_ms,c.debounce_max_ms FROM kickside_projection p
                JOIN kickside_projection_cursor c ON c.projection_id=p.id
                WHERE p.thread_id=$1 AND p.kind='test.boot.digest' AND p.projection_key='digest' AND c.cursor_key='digest']],
                {thread_id}))
            assert(db:release())
            test.eq(#rows, 1)
            return rows[1]
        end

        test.it("registers the declared window as debounce for a new thread", function()
            local id, threads = create_debounce_thread()
            local cursor = digest_cursor(id)
            test.eq(tonumber(cursor.debounce_idle_ms), 15000)
            test.eq(tonumber(cursor.debounce_max_ms), 60000)
            assert(threads:ensure_thread({component_id = id, impl_id = debounce_binding}))
            test.eq(digest_cursor(id).id, cursor.id)
        end)

        test.it("converges a stored declared window on boot with three declarations sharing one cursor", function()
            local id, threads = create_debounce_thread()
            local cursor = digest_cursor(id)
            -- Seed the schedule preserved by the historical projection schema bridge.
            local db = assert(sql.get("app:db"))
            assert(db:execute("UPDATE kickside_projection_cursor SET debounce_idle_ms=15000,debounce_max_ms=60000 WHERE id=$1",
                {cursor.id}))
            assert(db:release())
            local function refusals_until(message: string): table
                local refusals = {}
                test.is_false(await_boot(logs, boot_pid :: string, message, function(data)
                    if log_field(data, "component_id") == id then
                        test.eq(log_field(data, "code"), "projection_declaration_requires_registration")
                        refusals[#refusals + 1] = log_field(data, "impl_id")
                    end
                end))
                table.sort(refusals)
                return refusals
            end
            local function upgrade_boot(changes: any): table
                local boot = assert(registry.get("kickside.core.lifecycle:boot_process"))
                boot.meta.comment = tostring(boot.meta.comment or "") .. " projection declaration upgrade " .. uuid.v7()
                changes:update(boot)
                test.is_nil(select(2, changes:apply()))
                return refusals_until("system lifecycle resident")
            end

            local before = digest_cursor(id)
            original = assert(registry.current_version())
            local single = upgrade_boot(assert(registry.snapshot()):changes())

            local binding = assert(registry.get(debounce_binding))
            local changes = assert(registry.snapshot()):changes()
            local first = "kickside.core.lifecycle:boot_debounce_first"
            local second = "kickside.core.lifecycle:boot_debounce_second"
            local meta = {impl_id = debounce_binding, thread = binding.meta.thread, projections = binding.meta.projections}
            changes:create({id = first, kind = "registry.entry", meta = meta})
            changes:create({id = second, kind = "registry.entry", meta = meta})
            local shared = upgrade_boot(changes)
            test.eq(#single + #shared, 0, string.format("refusals with one declaration: %d, with three: %d", #single, #shared))
            assert(threads:ensure_thread({component_id = id, impl_id = debounce_binding}))
            local after = digest_cursor(id)
            for key, value in pairs(before) do test.eq(after[key], value, key) end

            changes = assert(registry.snapshot()):changes()
            for _, impl_id in ipairs({debounce_binding, first, second}) do
                local entry = assert(registry.get(impl_id))
                entry.meta.projections[1].debounce_idle_ms = 0
                changes:update(entry)
            end
            local changed = upgrade_boot(changes)
            test.eq(#changed, 0)
            test.eq(tonumber(digest_cursor(id).debounce_idle_ms), 0)
        end)

        local function apply_pending_migrations(): ()
            local run = migration_runner.setup(core_db.id()):run()
            test.eq(type(run) == "table" and run.status, "complete")
            trigger_name = nil
        end

        test.it("converges an upgraded boot only once the install's migrations are applied", function()
            local pid = boot_pid :: string
            local id, declared_days = diverge_with_refusal("lifecycle_boot_pending_schema")
            local migration_id = upgrade_boot_with_migration("kickside.core.migrations")
            test.eq(await_boot(logs, pid, "system lifecycle convergence awaits migrations"), false, "upgraded boot waits for the install's migrations")
            test.eq(service_pid(), pid, "boot upgrades in place")
            test.eq(retention_days(id), declared_days + 1, "no convergence before the migrations")
            apply_pending_migrations()
            local rows = assert(migration_runner.setup(core_db.id()):find_migrations())
            local pending = true
            for _, row in ipairs(rows) do
                if row.id == migration_id then pending = row.applied ~= true end
            end
            test.is_false(pending, "install migration applies")
            test.eq(await_boot(logs, pid, "system lifecycle resident"), false, "boot converges once migrations are applied")
            test.eq(retention_days(id), declared_days)
        end)

        test.it("re-converges on a migrations_applied call", function()
            local id, declared_days = diverge_with_refusal(nil)
            test.eq(retention_days(id), declared_days + 1)
            migrations_applied()
            test.eq(await_boot(logs, nil, "system lifecycle converged after migrations"), false, "the call converges")
            test.eq(retention_days(id), declared_days)
        end)

        test.it("repairs a refused convergence on the next migrations_applied call", function()
            local id, declared_days = diverge_with_refusal("boot_refusal_" .. uuid.v7():gsub("-", ""))
            migrations_applied()
            test.eq(await_boot(logs, nil, "system lifecycle converged after migrations"), true, "refused convergence is reported")
            test.eq(retention_days(id), declared_days + 1)
            drop_refusal()
            migrations_applied()
            test.eq(await_boot(logs, nil, "system lifecycle converged after migrations"), false, "the next call repairs convergence")
            test.eq(retention_days(id), declared_days)
        end)

        -- Component and Users migrations reach the core database through
        -- installs whose changed modules exclude core, so no bootloader follows.
        for _, namespace in ipairs({ "kickside.component.migrations", "kickside.users.migrations" }) do
            test.it("converges after a dependency-only upgrade's " .. namespace .. " migration lands", function()
                local pid = boot_pid :: string
                local id, declared_days = diverge_with_refusal("lifecycle_boot_pending_schema")
                upgrade_boot_with_migration(namespace)
                test.eq(await_boot(logs, pid, "system lifecycle convergence awaits migrations"), false, "upgraded boot waits for the " .. namespace .. " migration")
                test.eq(retention_days(id), declared_days + 1)
                apply_pending_migrations()
                test.eq(await_boot(logs, pid, "system lifecycle resident"), false, "boot converges once the migration lands")
                test.eq(retention_days(id), declared_days)
            end)
        end

        test.it("converges on upgrade while a migration outside the convergence schema is pending", function()
            local pid = boot_pid :: string
            local id, declared_days = diverge_with_refusal(nil)
            logger:info("system lifecycle resident")
            upgrade_boot_with_migration("app.unrelated.migrations")
            test.eq(await_boot(logs, pid, "system lifecycle resident"), false, "upgraded boot fails convergence")
            test.eq(retention_days(id), declared_days)
        end)

        local function upgrade_boot(): ()
            local entry = assert(registry.get("kickside.core.lifecycle:boot_process"))
            local changes = assert(registry.snapshot()):changes()
            entry.meta.comment = tostring(entry.meta.comment or "") .. " repair upgrade " .. uuid.v7()
            changes:update(entry)
            test.is_nil(select(2, changes:apply()))
        end

        test.it("stays resident after failed convergence and repairs it when the upgraded boot converges", function()
            local pid = boot_pid :: string
            local id, declared_days = diverge_with_refusal("boot_refusal_" .. uuid.v7():gsub("-", ""))
            upgrade_boot()
            test.eq(await_boot(logs, pid, "system lifecycle resident"), true, "refused convergence is reported")
            test.eq(retention_days(id), declared_days + 1)
            test.eq(service_pid(), pid, "boot stays resident after failed convergence")
            drop_refusal()
            upgrade_boot()
            test.eq(await_boot(logs, pid, "system lifecycle resident"), false, "the upgraded boot repairs convergence")
            test.eq(retention_days(id), declared_days)
        end)

        test.it("provisions a hot-installed scope:system binding and its grants on registry commit without restarting boot", function()
            local pid = boot_pid :: string
            local before_version = assert(registry.current_version())
            local suffix = uuid.v7():gsub("-", "_")
            local binding_id = "kickside.core.lifecycle:hot_system_binding_" .. suffix
            local unrelated_id = "kickside.core.lifecycle:hot_unrelated_entry_" .. suffix
            local class_name = "hot_system_test_" .. suffix
            local reader_id = "system:hot.test.reader." .. suffix
            local sharer_id = "system:hot.test.sharer." .. suffix
            local writer_id = "system:hot.test.writer." .. suffix
            local component_id = autoinit.component_id(autoinit.SYSTEM_SCOPE_KEY :: string, class_name)

            local function query_grants(): { [string]: number }
                local db = assert(sql.get("app:db"))
                local rows = assert(db:query(
                    "SELECT subject_id, subject_type, access_mask FROM kickside_component_access WHERE component_id=$1",
                    { component_id }
                ))
                assert(db:release())
                local out: { [string]: number } = {}
                for _, row in ipairs(rows) do
                    out[tostring(row.subject_id)] = tonumber(row.access_mask) or 0
                end
                return out
            end

            local function count_components(): number
                local db = assert(sql.get("app:db"))
                local rows = assert(db:query(
                    "SELECT component_id, impl_id FROM kickside_components WHERE component_id=$1",
                    { component_id }
                ))
                assert(db:release())
                return #rows
            end

            local function count_threads(): number
                local db = assert(sql.get("app:db"))
                local rows = assert(db:query(
                    "SELECT id FROM kickside_thread WHERE id=$1",
                    { component_id }
                ))
                assert(db:release())
                return #rows
            end

            local installed = false
            local ok, failure = pcall(function()
                -- 1. Unrelated registry commit must not disturb boot or trigger spurious convergence.
                local unrelated = assert(registry.snapshot()):changes()
                unrelated:create({ id = unrelated_id, kind = "registry.entry", meta = { comment = "unrelated hot commit" } })
                test.is_nil(select(2, unrelated:apply()))
                test.eq(count_components(), 0)

                -- 2. Hot-install a new scope:system binding (same shape as kickside/mail) without touching boot_process.
                local template = assert(registry.get("kickside.core.lifecycle:system_lifecycle"))
                local install_changes = assert(registry.snapshot()):changes()
                install_changes:create({
                    id = binding_id,
                    kind = "contract.binding",
                    data = template.data,
                    meta = {
                        title = "Hot Installed System Component",
                        class = { class_name },
                        provision = {
                            scope = "system",
                            grants = {
                                { subject_id = reader_id, subject_type = "user", access_mask = 1 },
                                { subject_id = sharer_id, subject_type = "user", access_mask = 8 },
                            },
                        },
                        retention = { event_days = 14 },
                    },
                })
                test.is_nil(select(2, install_changes:apply()))
                installed = true

                test.is_false(await_boot(logs, pid, "system lifecycle declarations converged"),
                    "hot-installed scope:system binding converges cleanly")
                test.eq(service_pid(), pid, "hot-install provisioning keeps the same boot process without restart")
                test.eq(count_components(), 1, "system component is provisioned on hot-install")
                test.eq(count_threads(), 1, "system thread is provisioned on hot-install")
                test.eq(retention_days(component_id), 14, "system retention policy is provisioned on hot-install")
                local grants = query_grants()
                test.eq(grants[reader_id], 1, "READ grant is applied on hot-install")
                test.eq(grants[sharer_id], 8, "ADMIN grant is applied on hot-install")

                -- 3. Updating grants and retention on the installed binding re-converges idempotently without duplicating.
                local entry = assert(registry.get(binding_id))
                entry.meta.retention = { event_days = 30 }
                entry.meta.provision.grants[#entry.meta.provision.grants + 1] = {
                    subject_id = writer_id,
                    subject_type = "user",
                    access_mask = 2,
                }
                local update_changes = assert(registry.snapshot()):changes()
                update_changes:update(entry)
                test.is_nil(select(2, update_changes:apply()))

                test.is_false(await_boot(logs, pid, "system lifecycle declarations converged"),
                    "updated scope:system binding re-converges cleanly")
                test.eq(service_pid(), pid, "binding update keeps the same boot process")
                test.eq(count_components(), 1, "re-convergence does not duplicate the system component")
                test.eq(retention_days(component_id), 30, "updated retention policy is converged")
                local updated_grants = query_grants()
                test.eq(updated_grants[reader_id], 1)
                test.eq(updated_grants[sharer_id], 8)
                test.eq(updated_grants[writer_id], 2, "new WRITE grant is applied on binding update")
            end)

            local _, restore_err = registry.apply_version(before_version)
            test.is_nil(restore_err)
            if installed then
                await_boot(logs, pid, "system lifecycle declarations converged")
            end
            local db = assert(sql.get("app:db"))
            pcall(function() db:execute("DELETE FROM kickside_retention_policy WHERE thread_id=$1", { component_id }) end)
            pcall(function() db:execute("DELETE FROM kickside_thread WHERE id=$1", { component_id }) end)
            pcall(function() db:execute("DELETE FROM kickside_components WHERE component_id=$1", { component_id }) end)
            assert(db:release())
            if not ok then error(failure) end
        end)
    end)

    test.describe("lifecycle boot shutdown", function()
        test.it("exits successfully on cancellation across repeated starts", function()
            local events = process.events()
            for _ = 1, 3 do
                local pid, spawn_err = process.spawn_monitored("kickside.core.lifecycle:boot_process", "app:processes")
                test.eq(spawn_err, nil)
                test.not_nil(pid)
                local _, cancel_err = process.cancel(pid)
                test.eq(cancel_err, nil)
                local deadline = time.after("3s")
                local selected = channel.select({ events:case_receive(), deadline:case_receive() })
                if selected.channel ~= events then
                    process.terminate(pid)
                    error("boot process ignored cancellation")
                end
                local event = selected.value
                test.eq(event.kind, process.event.EXIT)
                test.eq(event.from, pid)
                test.eq(event.result.error, nil)
                test.eq(event.result.value.ok, true)
            end
        end)
    end)
end

return { run = test.run_cases(define_tests), run_startup = test.run_cases(define_startup_tests) }
