local test = require("test")
local cleanup = require("cleanup")
local fixture = require("fixture")
local funcs = require("funcs")
local sql = require("sql")
local uuid = require("uuid")
local time = require("time")
local channel = require("channel")
local process = require("process")
local M = {}

function M.crash_probe(args: table)
    fixture.crash = args
    return cleanup.run({principal_id = args.principal_id})
end

local function grant_count(id: string): integer
    local db = assert(sql.get("app:db"))
    local rows = assert(db:query("SELECT COUNT(*) AS n FROM kickside_component_access WHERE subject_id=$1", {id}))
    assert(db:release())
    return tonumber(rows[1].n) :: integer
end

local kinds = {errors.NOT_FOUND, errors.ALREADY_EXISTS, errors.INVALID, errors.PERMISSION_DENIED, errors.UNAVAILABLE,
    errors.INTERNAL, errors.CANCELED, errors.CONFLICT, errors.TIMEOUT, errors.RATE_LIMITED, errors.UNKNOWN}
local function native(actual: error?, source: error)
    test.not_nil(actual); test.eq(actual:kind(), source:kind()); test.eq(actual:retryable(), source:retryable())
    test.eq(actual:details().code, "grant_cleanup_dependency"); test.eq(actual:details().nested.marker, "kept")
end
M.run = test.run_cases(function()
    test.describe("native principal grant cleanup failures", function()
        for _, stage in ipairs({"open", "begin", "scan", "delete", "commit", "release"}) do
            for _, kind in ipairs(kinds) do
                for _, options in ipairs({{}, {retryable = false}, {retryable = true}}) do
                    test.it(stage .. "/" .. kind .. "/" .. tostring(options.retryable), function()
                        local source = errors.new({kind = kind, retryable = options.retryable, message = "grant cleanup refused",
                            details = {code = "grant_cleanup_dependency", nested = {marker = "kept"}}})
                        fixture.reset(stage, source); local result = cleanup.run({principal_id = "principal"})
                        test.is_false(result.success); native(result.error, source)
                        test.eq(fixture.deletes, (stage == "delete" or stage == "commit" or stage == "release") and 1 or 0)
                        test.eq(fixture.releases, stage == "open" and 0 or 1)
                        test.eq(fixture.rollbacks, (stage == "scan" or stage == "delete") and 1 or 0)
                    end)
                end
            end
        end
        for _, stage in ipairs({"rollback", "release"}) do
            for _, kind in ipairs(kinds) do
                test.it("scan and " .. stage .. "/" .. kind, function()
                    local primary = errors.new({kind = errors.INVALID, retryable = false, message = "scan refused",
                        details = {code = "scan_primary", nested = {marker = "primary"}}})
                    local source = errors.new({kind = kind, retryable = true, message = "cleanup refused",
                        details = {code = "grant_cleanup_dependency", nested = {marker = "kept"}}})
                    fixture.reset("scan", primary)
                    if stage == "rollback" then fixture.rollback_source = source else fixture.release_source = source end
                    local result = cleanup.run({principal_id = "principal"})
                    test.is_false(result.success); native(result.error, source)
                    test.eq(result.error:details().operation_error.kind, primary:kind())
                    test.is_false(result.error:details().operation_error.retryable)
                    test.eq(result.error:details().operation_error.details.code, "scan_primary")
                    test.eq(result.error:details().operation_error.details.nested.marker, "primary")
                    test.eq(fixture.deletes, 0); test.eq(fixture.rollbacks, 1); test.eq(fixture.releases, 1)
                end)
            end
        end
        for _, stage in ipairs({"open", "begin", "scan", "commit"}) do
            test.it("missing/" .. stage, function()
                fixture.reset(stage, nil); local result = cleanup.run({principal_id = "principal"})
                test.is_false(result.success); test.is_true(errors.is(result.error, errors.INTERNAL)); test.is_false(result.error:retryable())
                test.eq(result.error:details().code, "component_grant_cleanup_response")
            end)
        end
        test.it("healthy cleanup deletes one page and commits once", function()
            fixture.reset("", nil); local result = cleanup.run({principal_id = "principal"})
            test.is_true(result.success); test.eq(result.deleted, 1); test.eq(fixture.deletes, 1)
            test.eq(fixture.commits, 1); test.eq(fixture.releases, 1); test.eq(fixture.rollbacks, 0)
        end)
        test.it("empty grant scan remains successful and inert", function()
            fixture.reset("", nil); fixture.rows = {}; local result = cleanup.run({principal_id = "principal"})
            test.is_true(result.success); test.eq(result.deleted, 0); test.eq(fixture.deletes, 0); test.eq(fixture.commits, 1)
        end)
        test.it("a further page carries a retryable native Conflict", function()
            fixture.reset("", nil); fixture.rows = {}
            for index = 1, 51 do fixture.rows[index] = {access_id = "access-" .. tostring(index)} end
            local result = cleanup.run({principal_id = "principal"})
            test.is_false(result.success); test.is_true(errors.is(result.error, errors.CONFLICT)); test.is_true(result.error:retryable())
            test.eq(result.error:details().code, "component_grant_cleanup_pending")
            test.is_true(result.error:details().cleanup_pending)
            test.is_true(result.error:details().needs_continue)
            test.eq(fixture.deletes, 50); test.eq(fixture.commits, 1); test.eq(fixture.releases, 1)
        end)
        for _, phase in ipairs({"before", "after"}) do
            test.it("replays when a grant hook dies " .. phase .. " page commit", function()
                local id, principal, other = uuid.v7(), uuid.v7(), uuid.v7()
                local db = assert(sql.get("app:db"))
                local path = db:type() == sql.type.POSTGRES and id:gsub("-", "") or "/" .. id .. "/"
                local tx = assert(db:begin())
                assert(tx:execute([[INSERT INTO kickside_components (component_id,impl_id,private_context,position,path)
                    VALUES ($1,'app:fixture','{}','n',$2)]], {id, path}))
                for index = 1, 52 do
                    assert(tx:execute([[INSERT INTO kickside_component_access
                        (access_id,subject_type,subject_id,component_id,source_component_id)
                        VALUES ($1,'user',$2,$3,$4)]], {uuid.v7(), index == 52 and other or principal, id, tostring(index)}))
                end
                assert(tx:commit())
                assert(db:release())

                local inbox, events, deadline = process.inbox(), process.events(), time.after("10s")
                local pid = assert(process.spawn_monitored("app:grant_cleanup_crash_probe", "app:processes", {
                    phase = phase, principal_id = principal, parent_pid = tostring(process.pid()),
                }))
                local paused = channel.select({inbox:case_receive(), events:case_receive(), deadline:case_receive()})
                test.eq(paused.channel, inbox)
                test.eq(paused.value:topic(), "grant_cleanup_boundary")
                test.eq(paused.value:payload():data().phase, phase)
                assert(process.terminate(pid))
                local exited = channel.select({events:case_receive(), deadline:case_receive()})
                test.eq(exited.channel, events)
                test.eq(exited.value.kind, process.event.EXIT)
                test.eq(tostring(exited.value.from), tostring(pid))
                test.eq(grant_count(principal), phase == "before" and 51 or 1)
                local replay = assert(funcs.call("kickside.component.persist:cleanup_principal_access", {principal_id = principal}))
                if phase == "before" then
                    test.is_false(replay.success); test.is_true(replay.error:details().needs_continue)
                    replay = assert(funcs.call("kickside.component.persist:cleanup_principal_access", {principal_id = principal}))
                end
                test.is_true(replay.success)
                test.eq(replay.deleted, 1)
                test.eq(grant_count(principal), 0)
                test.eq(grant_count(other), 1)
            end)
        end
        test.it("a deleted role loses every page of its grants in one call", function()
            local id, group, other = uuid.v7(), "scopes:" .. uuid.v7(), "scopes:" .. uuid.v7()
            local db = assert(sql.get("app:db"))
            local path = db:type() == sql.type.POSTGRES and id:gsub("-", "") or "/" .. id .. "/"
            local tx = assert(db:begin())
            assert(tx:execute([[INSERT INTO kickside_components (component_id,impl_id,private_context,position,path)
                VALUES ($1,'app:fixture','{}','n',$2)]], {id, path}))
            for index = 1, 53 do
                assert(tx:execute([[INSERT INTO kickside_component_access
                    (access_id,subject_type,subject_id,component_id,source_component_id)
                    VALUES ($1,$2,$3,$4,$5)]], {uuid.v7(), index == 53 and "user" or "group",
                        index == 52 and other or group, id, tostring(index)}))
            end
            assert(tx:commit())
            assert(db:release())
            local result, err = funcs.call("kickside.component.system:remove_group_access", {group_id = group})
            test.is_nil(err)
            test.eq(result.deleted, 51)
            test.eq(grant_count(group), 1)
            test.eq(grant_count(other), 1)
            db = assert(sql.get("app:db"))
            assert(db:execute("DELETE FROM kickside_components WHERE component_id = $1", {id}))
            assert(db:release())
        end)
        test.it("invalid principal stops before database access", function()
            fixture.reset("", nil); local result = cleanup.run({})
            test.is_false(result.success); test.is_true(errors.is(result.error, errors.INVALID)); test.eq(fixture.opens, 0)
        end)
    end)
end)

return M
