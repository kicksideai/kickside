local test = require("test")
local execution_identity = require("execution_identity")
local uuid = require("uuid")
local errors = require("errors")
local canonical = require("canonical_json")
local command = require("command")
local controls = require("controls")
local drive = require("drive")
local runtime_policy = require("runtime_policy")
local cf = require("control_fixture")
local control_api = require("control_api")

type Map = { [string]: any }

local function fingerprint(value: any): string
    local digest, err = canonical.hash(value)
    if err then error(tostring(err)) end
    return assert(digest)
end

local function engine(actor_id: string?, id: string, access: integer?, extra: Map?): any
    return cf.engine_with(actor_id, cf.component_stub({sets = {}, access = {}}, {[id] = access or 15}), extra)
end

local function define_tests()
    test.describe("AUTOMATION-CONTROL-INITIATION authenticated command evidence", function()
        for _, control in ipairs({"pause", "resume", "run_now", "replay", "discard", "resync"}) do
            test.it("retains the authenticated initiator of " .. control .. " without changing its response or digest", function()
                local id = uuid.v7()
                cf.seed_drive(id, "main")
                if control == "replay" then
                    local _,seed_err=cf.in_tx(function(tx)
                        return tx:execute([[INSERT INTO kickside_trigger_item_ledger
                            (owner_id,source_port,item_key,identity_key,envelope_json,state,first_failed_at,last_failed_at,created_at,updated_at)
                            VALUES ($1,'timer:main','unused','unused','{}','dead',$2,$2,$2,$2)]],{id,"2026-01-01T00:00:00Z"})
                    end)
                    test.is_nil(seed_err,tostring(seed_err))
                end
                local args = {control = control, request_id = "initiate", keys = {"unused"},
                    actor_id = "forged", initiation = {actor_id = "forged"},
                    execution_identity = {principal = {kind = "user", id = "forged"}}}
                local result, err = engine("actual-operator", id).control(id, args)
                test.is_nil(err, tostring(err))
                test.eq(result.state, "succeeded")
                test.is_nil(result.initiation)
                test.is_nil(result.target_receipts)
                local op = cf.op(id, "initiate")
                test.not_nil(op.target_receipts.initiation)
                test.eq(op.target_receipts.initiation.actor_id, "actual-operator")
                local fields = 0
                for _ in pairs(op.target_receipts.initiation) do fields = fields + 1 end
                test.eq(fields, 1)
                local digest, digest_err = canonical.hash({control = control, drive_keys = {"main"}, keys = {"unused"}})
                test.is_nil(digest_err, tostring(digest_err))
                test.eq(op.digest, digest)
                local status, status_err = engine("reader", id, cf.ACCESS.READ).status(id, {})
                test.is_nil(status_err, tostring(status_err))
                test.is_nil(status.commands.initiation)
                test.is_nil(status.commands.target_receipts)
            end)
        end

        test.it("preserves the first initiator across another actor's replay and rejects changed input", function()
            local id = uuid.v7()
            cf.seed_drive(id, "main")
            local args = {control = "run_now", request_id = "once"}
            local first, first_err = engine("first-operator", id).control(id, args)
            test.is_nil(first_err, tostring(first_err))
            local before = assert(cf.op(id, "once"))
            local again, again_err = engine("second-operator", id).control(id, args)
            test.is_nil(again_err, tostring(again_err))
            test.eq(again.generation, first.generation)
            test.eq(fingerprint(cf.op(id, "once")), fingerprint(before))
            local changed, changed_err = engine("second-operator", id).control(id, {control = "pause", request_id = "once"})
            test.is_nil(changed)
            test.is_true(errors.is(changed_err, errors.CONFLICT), tostring(changed_err))
            test.eq(cf.op(id, "once").target_receipts.initiation.actor_id, "first-operator")
        end)

        test.it("keeps an older recorded command without initiating evidence unchanged on replay", function()
            local id = uuid.v7()
            cf.seed_drive(id, "main")
            local digest = fingerprint({control = "run_now", drive_keys = {"main"}, keys = {}})
            local _, setup_err = cf.in_tx(function(tx)
                return command.run_tx(tx, {automation_id = id, request_id = "older", digest = digest,
                    kind = "run_now", input = {control = "run_now"}, drive_keys = {"main"}},
                    function() return {round = "queued"}, nil end)
            end)
            test.is_nil(setup_err, tostring(setup_err))
            local before = assert(cf.op(id, "older"))
            local result, err = engine("new-reader", id).control(id, {control = "run_now", request_id = "older"})
            test.is_nil(err, tostring(err))
            test.eq(result.state, "succeeded")
            test.is_nil(cf.op(id, "older").target_receipts.initiation)
            test.eq(fingerprint(cf.op(id, "older")), fingerprint(before))
        end)

        test.it("retains absent evidence for an existing internal control without an ambient actor", function()
            local id = uuid.v7()
            cf.seed_drive(id, "main")
            local result, err = engine(nil, id).control(id, {control = "pause", request_id = "internal"})
            test.is_nil(err, tostring(err))
            test.eq(result.state, "succeeded")
            test.is_nil(cf.op(id, "internal").target_receipts.initiation)
        end)

        test.it("refuses access and rolls back a failed control without adding historical evidence", function()
            local id = uuid.v7()
            cf.seed_drive(id, "main")
            local result, err = engine("reader", id, cf.ACCESS.READ).control(id, {control = "pause", request_id = "denied"})
            test.is_nil(result)
            test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
            test.is_nil(cf.op(id, "denied"))
            result, err = engine("operator", id).control(id, {control = "discard", request_id = "invalid"})
            test.is_nil(result)
            test.is_true(errors.is(err, errors.INVALID), tostring(err))
            test.is_nil(cf.op(id, "invalid"))
            test.is_nil(cf.pending(id))
        end)

        test.it("propagates actor lookup and receipt storage failures without partial command writes", function()
            for _, seam in ipairs({"actor", "receipt"}) do
                local id = uuid.v7()
                cf.seed_drive(id, "main")
                local outage = errors.new({kind = errors.UNAVAILABLE, message = seam .. " unavailable", retryable = true})
                local extra: Map = {}
                if seam == "actor" then
                    extra.security = {actor = function() return nil, outage end}
                else
                    local methods: Map = {}
                    for k, v in pairs(command) do methods[k] = v end
                    methods.record_receipt_tx = function() return outage end
                    extra.command = methods
                end
                local result, err = engine("operator", id, nil, extra).control(id, {control = "pause", request_id = seam})
                test.is_nil(result)
                test.eq(err, outage)
                test.is_nil(cf.op(id, seam))
                test.is_nil(cf.pending(id))
                local db = cf.open_db()
                local row, read_err = drive.get(db, id, "main")
                db:release()
                test.is_nil(read_err, tostring(read_err))
                test.eq(row.command_generation, 0)
                test.is_true(row.enabled)
            end
        end)

        test.it("captures deferred event resync once and retains its receipt after caller-free recovery", function()
            local id = uuid.v7()
            cf.seed_drive(id, "main", {source_kind = "event", source_thread_id = uuid.v7(), event_seq = 17})
            local outage = errors.new({kind = errors.UNAVAILABLE, message = "pin store unavailable", retryable = true})
            local shared: Map = {in_automation_tx = cf.in_tx, command_steps = {},
                wake_dispatcher = function() return nil end,
                execute_pending = function() return nil, outage end}
            local product: Map = {}
            local deps = {drive = drive, command = command, canonical_json = canonical, policy = runtime_policy,
                component = cf.component_stub({sets = {}, access = {}}, {[id] = 15}), security = cf.actor_frame("first-operator"),
                execution_identity = {validate = execution_identity.validate, actor_key = execution_identity.actor_key,
                    same_principal = execution_identity.same_principal,
                    authorize = function(saved, opts)
                        test.eq(saved.principal.id, "first-operator")
                        test.eq(opts.deferred_owner, "kickside.automation:command_dispatcher")
                        return {principal = saved.principal, meta = {security_groups = {}}}, nil
                    end, capture_workload = function()
                    return {version = 2, principal = {kind = "user", id = "first-operator"},
                        authorized_by = {kind = "user", id = "first-operator"}, captured_at = "2026-10-01T00:00:00Z"}, nil
                end}}
            deps.component.validate_principal_access = function(component_id, mask, principal)
                test.eq(component_id, id)
                test.eq(mask, deps.component.ACCESS.WRITE)
                test.eq(principal.id, "first-operator")
                return true, nil
            end
            controls.attach(product, deps, shared)
            local args = {control = "resync", request_id = "deferred", from = 0}
            local result, err = product.control(id, args)
            test.is_nil(result)
            test.eq(err, outage)
            local before = assert(cf.op(id, "deferred"))
            test.not_nil(before.target_receipts.initiation)
            test.eq(before.target_receipts.initiation.actor_id, "first-operator")
            local pending = assert(cf.pending(id))
            test.eq(pending.input.operator_id, "first-operator")
            test.eq(pending.input.operator_identity.principal.id, "first-operator")
            deps.security = cf.actor_frame("second-operator")
            product.control(id, args)
            test.eq(fingerprint(cf.op(id, "deferred")), fingerprint(before))
            shared.lower_pins = function() return {main = {pin_generation = 9}}, nil end
            local _, receipt_err = cf.in_tx(function(tx)
                return true, command.record_receipt_tx(tx, id, "deferred", pending.generation, pending.digest,
                    "pin:main", {pin_generation = 9})
            end)
            test.is_nil(receipt_err, tostring(receipt_err))
            local recovered, recovery_err = shared.command_steps.resync_event(pending)
            test.is_nil(recovery_err, tostring(recovery_err))
            test.eq(recovered.state, "succeeded")
            test.eq(cf.op(id, "deferred").target_receipts.initiation.actor_id, "first-operator")
            test.eq(cf.op(id, "deferred").target_receipts["pin:main"].pin_generation, 9)
            test.is_nil(cf.pending(id))
        end)

        test.it("retains the authenticated caller of set_execution_identity over the HTTP API, not the new run-as account or body fields", function()
            local id = uuid.v7()
            cf.seed_drive(id, "main")
            local component = cf.component_stub({sets = {}, access = {}}, {[id] = 15})
            local api_engine = cf.engine_with("api-operator", component)
            local caller = {id = function(): string return "api-operator" end}
            local status, body = control_api.set_execution_identity_response(caller, id, {
                principal = {kind = "user", id = "new-run-as"},
                request_id = "run-as-api",
                expected_identity_generation = 0,
                actor_id = "forged-body",
                operator_id = "forged-body",
                initiation = {actor_id = "forged-body"},
            }, {automations_lib = api_engine})
            test.eq(status, 200, tostring(body.error and body.error.message))
            test.is_true(body.success)
            test.eq(body.state, "succeeded")
            test.is_nil(body.initiation)
            test.is_nil(body.target_receipts)

            local op = assert(cf.op(id, "run-as-api"))
            test.not_nil(op.target_receipts.identity)
            test.not_nil(op.target_receipts.initiation)
            test.eq(op.target_receipts.initiation.actor_id, "api-operator")
            local fields = 0
            for _ in pairs(op.target_receipts.initiation) do fields = fields + 1 end
            test.eq(fields, 1)

            local history_status, history_body = control_api.history_response(caller, id, {kind = "controls"},
                {automations_lib = api_engine})
            test.eq(history_status, 200)
            test.eq(#history_body.entries, 1)
            test.eq(history_body.entries[1].request_id, "run-as-api")
            test.not_nil(history_body.entries[1].initiation)
            test.eq(history_body.entries[1].initiation.actor_id, "api-operator")

            local status_view, status_err = api_engine.status(id, {})
            test.is_nil(status_err, tostring(status_err))
            test.is_nil(status_view.commands.initiation)
            test.is_nil(status_view.commands.target_receipts)
        end)

        test.it("records the superseding caller when set_execution_identity replaces an authority-blocked command", function()
            local id = uuid.v7()
            cf.seed_drive(id, "main")
            local _, setup_err = cf.in_tx(function(tx)
                local res, err = command.reserve_tx(tx, {
                    automation_id = id, request_id = "blocked-1", digest = "d-blocked", kind = "reconfigure",
                    input = {}, drive_keys = {"main"},
                })
                if err or not res then return nil, err end
                return true, command.defer_tx(tx, id, "blocked-1", res.generation, "d-blocked",
                    {kind = errors.PERMISSION_DENIED, message = "revoked", retriable = false}, "2099-01-01T00:00:00Z")
            end)
            test.is_nil(setup_err, tostring(setup_err))

            local sup_engine = cf.engine_with("superseding-admin", cf.component_stub({sets = {}, access = {}}, {[id] = 15}))
            local result, err = sup_engine.set_execution_identity(id, {
                principal = {kind = "group", id = "eng"},
                request_id = "run-as-supersede",
                expected_identity_generation = 0,
                supersede_request_id = "blocked-1",
            })
            test.is_nil(err, tostring(err))
            test.eq(result.state, "succeeded")
            local op = assert(cf.op(id, "run-as-supersede"))
            test.not_nil(op.target_receipts.initiation)
            test.eq(op.target_receipts.initiation.actor_id, "superseding-admin")
            test.not_nil(op.target_receipts.identity)
            test.not_nil(op.target_receipts.core_fences)
        end)

        test.it("preserves the first requester on replay and keeps older run-as entries without a requester unchanged", function()
            local id = uuid.v7()
            cf.seed_drive(id, "main")
            local component = cf.component_stub({sets = {}, access = {}}, {[id] = 15})
            local args = {principal = {kind = "group", id = "eng"}, request_id = "run-as-once", expected_identity_generation = 0}
            local first, first_err = cf.engine_with("first-admin", component).set_execution_identity(id, args)
            test.is_nil(first_err, tostring(first_err))
            local before = assert(cf.op(id, "run-as-once"))
            test.not_nil(before.target_receipts.initiation)
            test.eq(before.target_receipts.initiation.actor_id, "first-admin")

            local again, again_err = cf.engine_with("second-admin", component).set_execution_identity(id, args)
            test.is_nil(again_err, tostring(again_err))
            test.eq(again.generation, first.generation)
            test.eq(fingerprint(cf.op(id, "run-as-once")), fingerprint(before))

            -- Older recorded run-as entry without an initiation receipt stays absent on replay and in Activity.
            local db = cf.open_db()
            local _, strip_err = db:execute("UPDATE kickside_automation_op SET target_receipts_json=$1 WHERE automation_id=$2 AND request_id=$3",
                {'{"identity":{"identity_hash":"identity:run-as-once"}}', id, "run-as-once"})
            db:release()
            test.is_nil(strip_err, tostring(strip_err))
            local older = assert(cf.op(id, "run-as-once"))
            test.is_nil(older.target_receipts.initiation)

            local replay_old, replay_err = cf.engine_with("second-admin", component).set_execution_identity(id, args)
            test.is_nil(replay_err, tostring(replay_err))
            test.eq(replay_old.state, "succeeded")
            test.is_nil(cf.op(id, "run-as-once").target_receipts.initiation)
            test.eq(fingerprint(cf.op(id, "run-as-once")), fingerprint(older))

            local page, page_err = cf.engine_with("first-admin", component).history(id, {kind = "controls"})
            test.is_nil(page_err, tostring(page_err))
            test.eq(#page.entries, 1)
            test.is_nil(page.entries[1].initiation)
        end)

        test.it("retains the requester across caller-free recovery and never invents one for an older pending op", function()
            local id = uuid.v7()
            cf.seed_drive(id, "main")
            local outage = errors.new({message = "component store unavailable", kind = errors.UNAVAILABLE, retryable = true})
            local failing = cf.engine_with("first-admin", cf.component_stub({sets = {}, access = {}}, {[id] = 15}, {set_error = outage}))
            local _, down_err = failing.set_execution_identity(id, {
                principal = {kind = "group", id = "eng"},
                request_id = "run-as-recover",
                expected_identity_generation = 0,
            })
            test.not_nil(down_err)
            test.eq(assert(cf.op(id, "run-as-recover")).target_receipts.initiation.actor_id, "first-admin")

            local worker = cf.engine_with(nil, cf.component_stub({sets = {}, access = {}}, {[id] = 15}))
            local recovered, recover_err = worker.recover_command(id)
            test.is_nil(recover_err, tostring(recover_err))
            test.eq(recovered.state, "succeeded")
            test.eq(assert(cf.op(id, "run-as-recover")).target_receipts.initiation.actor_id, "first-admin")

            -- An older pending op without initiation stays without initiation after system recovery.
            local id_old = uuid.v7()
            cf.seed_drive(id_old, "main")
            local failing_old = cf.engine_with("first-admin", cf.component_stub({sets = {}, access = {}}, {[id_old] = 15}, {set_error = outage}))
            failing_old.set_execution_identity(id_old, {
                principal = {kind = "group", id = "eng"},
                request_id = "run-as-old-pending",
                expected_identity_generation = 0,
            })
            local db = cf.open_db()
            local _, clear_err = db:execute("UPDATE kickside_automation_op SET target_receipts_json='{}' WHERE automation_id=$1 AND request_id=$2",
                {id_old, "run-as-old-pending"})
            db:release()
            test.is_nil(clear_err, tostring(clear_err))

            local worker_old = cf.engine_with(nil, cf.component_stub({sets = {}, access = {}}, {[id_old] = 15}))
            local done, done_err = worker_old.recover_command(id_old)
            test.is_nil(done_err, tostring(done_err))
            test.eq(done.state, "succeeded")
            test.is_nil(assert(cf.op(id_old, "run-as-old-pending")).target_receipts.initiation)
        end)

        test.it("propagates actor lookup and receipt failures during set_execution_identity without partial writes", function()
            for _, seam in ipairs({"actor", "receipt"}) do
                local id = uuid.v7()
                cf.seed_drive(id, "main")
                local outage = errors.new({kind = errors.UNAVAILABLE, message = seam .. " unavailable", retryable = true})
                local extra: Map = {}
                if seam == "actor" then
                    extra.security = {actor = function() return nil, outage end}
                else
                    local methods: Map = {}
                    for k, v in pairs(command) do methods[k] = v end
                    methods.record_receipt_tx = function() return outage end
                    extra.command = methods
                end
                local result, err = engine("admin-operator", id, 15, extra).set_execution_identity(id, {
                    principal = {kind = "group", id = "eng"},
                    request_id = "run-as-" .. seam,
                    expected_identity_generation = 0,
                })
                test.is_nil(result)
                test.eq(err, outage)
                test.is_nil(cf.op(id, "run-as-" .. seam))
                test.is_nil(cf.pending(id))
                local db = cf.open_db()
                local row, read_err = drive.get(db, id, "main")
                db:release()
                test.is_nil(read_err, tostring(read_err))
                test.eq(row.command_generation, 0)
            end
        end)

        test.it("records no requester for a system declaration update without a person", function()
            local id = uuid.v7()
            cf.seed_drive(id, "main")
            local component = cf.component_stub({sets = {}, access = {}}, {[id] = 15})
            local stored_identity = {
                version = 2,
                principal = {kind = "user", id = "existing-owner"},
                authorized_by = {kind = "user", id = "existing-owner"},
                component_id = id,
                captured_at = "2026-10-10T00:00:00Z",
            }
            component.list_system = function(filter: Map): (any?, any)
                if (filter.offset or 0) > 0 then return {}, nil end
                return {{component_id = id, impl_id = "kickside.test:upgrade_kind", meta = {}}}, nil
            end
            component.get_private_context = function(): (any?, any)
                return {
                    _portable_input = {
                        title = "Legacy",
                        trigger = {schedule = {type = "interval", expression = "1h", max_retries = 3}},
                    },
                    _execution_identity = stored_identity,
                }, nil
            end
            local sys_engine = cf.engine_with(nil, component, {
                registry = {
                    get = function(type_id: string): (any?, any)
                        return {id = type_id, meta = {inputs = {}}}, nil
                    end,
                },
                funcs = {
                    new = function(): (any?, any)
                        return {
                            call = function(_self: any, target: string): (any?, any)
                                test.eq(target, "kickside.automation:declaration_writer_apply")
                                return {component_id = id, changes_made = true}, nil
                            end,
                        }, nil
                    end,
                },
            })
            local report, upgrade_err = sys_engine.upgrade_declarations("kickside.test:upgrade_kind")
            test.is_nil(upgrade_err, tostring(upgrade_err))
            test.eq(#report.upgraded, 1)
            test.eq(#report.failed, 0)

            local page, page_err = cf.engine_with("existing-owner", component).history(id, {kind = "controls"})
            test.is_nil(page_err, tostring(page_err))
            test.eq(#page.entries, 1)
            test.is_nil(page.entries[1].initiation)
        end)

        test.it("keeps a cleanup's retirement pending while its job runs and completes it on recovery", function()
            local id = uuid.v7()
            local PORT = "fixture:withdrawn"
            local schedule = {type = "interval", expression = "1h"}
            cf.seed_drive(id, "main", {source_kind = "collection", action = {source_ref = PORT, schedule = schedule}})
            cf.seed_drive(id, "reconcile", {source_kind = "reconcile", action = {source_ref = PORT, pull_keys = "fixture:keys"}})
            local component = cf.component_stub({sets = {}, access = {}}, {[id] = 15})
            component.list_system = function(filter: Map): (any?, any)
                if (filter.offset or 0) > 0 then return {}, nil end
                return {{component_id = id, impl_id = "kickside.test:upgrade_kind", meta = {}}}, nil
            end
            component.get_private_context = function(): (any?, any)
                return {
                    _portable_input = {title = "Cleanup", reconcile = true, trigger = {v = 2, source = PORT, schedule = schedule}},
                    _execution_identity = {version = 2, principal = {kind = "user", id = "owner"},
                        authorized_by = {kind = "user", id = "owner"}, component_id = id, captured_at = "2026-10-10T00:00:00Z"},
                }, nil
            end
            local running = true
            local attempts = 0
            local purged: {string} = {}
            local system = cf.engine_with(nil, component, {
                registry = {
                    get = function(type_id: string): (any?, any) return {id = type_id, meta = {inputs = {}}}, nil end,
                    find = function(filter: Map): (any?, any)
                        if filter[".kind"] == "contract.binding" then
                            return {{id = "fixture:source", kind = "contract.binding", meta = {},
                                data = {contracts = {{contract = "kickside.data:pullable", methods = {pull = "fixture:pull"}}}}}}, nil
                        end
                        return {{id = PORT, kind = "registry.entry", meta = {type = "kickside.automation.port"},
                            data = {binding = "fixture:source"}}}, nil
                    end,
                },
                funcs = {new = function(): (any?, any)
                    return {call = function(): (any?, any) return {component_id = id, changes_made = true}, nil end}, nil
                end},
                slot = {
                    ensure_dispatcher = function(): (any?, any) return "dispatcher", nil end,
                    wake_dispatcher = function(): (any?, any) return {woken = true}, nil end,
                    purge = function(_automation_id: string, drive_key: string): (any?, any)
                        attempts = attempts + 1
                        if running then
                            return nil, errors.new({message = "slot cleanup awaits the running lease", kind = errors.CONFLICT,
                                retryable = true, details = {cleanup_pending = true, wait_for = "lease_release"}})
                        end
                        purged[#purged + 1] = drive_key
                        return 1, nil
                    end,
                },
            })
            local function held(key: string): any
                local db = cf.open_db()
                local row, err = drive.get(db, id, key)
                db:release()
                test.is_nil(err, tostring(err))
                return row
            end

            local import = held("main")
            local report, upgrade_err = system.upgrade_declarations("kickside.test:upgrade_kind")
            test.is_nil(upgrade_err, tostring(upgrade_err))
            test.eq(#report.upgraded, 0)
            test.not_nil(cf.pending(id), "the command waits for the running job")
            test.not_nil(held("reconcile"))

            local before = attempts
            local own, own_err = system.recover_drive(id, "reconcile")
            test.is_nil(own_err, tostring(own_err))
            test.is_false(own.stamp)
            test.eq(own.state, "removed", "the cleanup's own round stops for good, which frees its job")
            test.eq(attempts, before, "a running job never purges itself")
            test.not_nil(cf.pending(id))

            running = false
            local recovered, recover_err = system.recover_command(id)
            test.is_nil(recover_err, tostring(recover_err))
            test.eq(recovered.state, "succeeded")
            test.eq(table.concat(purged, ","), "reconcile")
            test.is_nil(held("reconcile"))
            local kept = held("main")
            test.is_true(kept.enabled)
            test.eq(kept.phase, import.phase)
            test.eq(kept.rewind_generation, import.rewind_generation)
            test.is_nil(cf.pending(id))
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return {run = function(options: any): any return run_cases(options) end}
