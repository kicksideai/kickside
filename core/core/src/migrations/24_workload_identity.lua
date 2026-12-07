-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migrator = require("migration")
local sql = require("sql")
local json = require("json")
local core_db = require("core_db")
local legacy = require("legacy_workload")
local identity = require("execution_identity")
local threads = require("threads_writer")
local retention = require("retention_pin")
local jobs = require("jobs_wake")

local function write(tx, statement, args)
    local result = assert(tx:execute(statement, args))
    assert(tonumber(result.rows_affected) == 1, "workload upgrade lost its locked projection row")
end

local function upgrade(tx, dialect, after, cursors)
    local table_name = cursors and "kickside_projection_cursor" or "kickside_projection"
    local column = cursors and "execution_identity_json" or "actor_context"
    local filter = column .. [[ LIKE '%"credential_id"%']]
    local page = assert(tx:query("SELECT id,thread_id FROM " .. table_name .. " WHERE " .. filter
        .. (after and " AND id>$1" or "") .. " ORDER BY id LIMIT 100", after and {after} or {}))
    if #page == 0 then return nil end

    local ids, marks, sources = {}, {}, {}
    for i, row in ipairs(page) do
        ids[i], marks[i], sources[i] = row.id, "$" .. tostring(i), row.thread_id
    end
    local locked = assert(threads.lock_thread_rows_tx(tx, dialect, sources))
    local fields = cursors and ",generation,last_seq,status,last_error,job_id,projection_id" or ""
    local records = assert(tx:query("SELECT id,thread_id,actor_id," .. column .. " AS context" .. fields
        .. " FROM " .. table_name .. " WHERE id IN (" .. table.concat(marks, ",") .. ") AND " .. filter
        .. " ORDER BY id" .. (dialect == sql.type.POSTGRES and " FOR UPDATE" or ""), ids))
    local restore = legacy.page(tx, core_db.id())
    for _, row in ipairs(records) do
        local thread = locked[tostring(row.thread_id)]
        local ctx = assert(json.decode(row.context))
        if thread and thread.deleting_at == nil and ctx.credential_id ~= nil then
            local prior = assert(identity.from_row(row.actor_id, ctx))
            local restored = restore(prior)
            -- Projection registration also stores its checkpoint admission marker in this document.
            ctx.version, ctx.workload_scope, ctx.credential_id = restored.version, restored.workload_scope, nil
            local encoded = assert(json.encode(ctx))
            if not cursors then
                write(tx, "UPDATE kickside_projection SET actor_context=$1 WHERE id=$2", {encoded, row.id})
            else
                local setup_refusal = row.last_error == "credential not found" or row.last_error == "credential expired"
                    or row.last_error == "credential revoked"
                local recover = setup_refusal and row.status == "invalid"
                    and row.job_id ~= nil and tonumber(row.last_seq) >= tonumber(thread.max_pruned_seq)
                local changes = recover and ",status='active',last_error=NULL" or ""
                write(tx, "UPDATE kickside_projection_cursor SET execution_identity_json=$1,generation=generation+1"
                    .. changes .. " WHERE id=$2 AND generation=$3", {encoded, row.id, row.generation})
                if recover then
                    local consumer = "projection:" .. tostring(row.id)
                    local pin, read_err = retention.read(tx, row.thread_id, consumer)
                    if read_err then error(read_err) end
                    if pin then
                        assert(retention.release_tx(tx, {thread_id = row.thread_id, consumer_key = consumer,
                            expected_pin_generation = pin.generation, terminal_op_id = "workload-identity:" .. tostring(row.id)
                                .. ":" .. tostring(row.generation)}))
                    end
                    assert(tx:execute([[UPDATE kickside_projection SET state='pending' WHERE id=$1 AND state='invalid'
                        AND NOT EXISTS (SELECT 1 FROM kickside_projection_cursor WHERE projection_id=$1 AND status='invalid')]],
                        {row.projection_id}))
                end
                if recover or (row.status == "active" and row.job_id ~= nil) then
                    assert(jobs.wake_job(tx, row.job_id, {control = true}, dialect))
                end
            end
        end
    end
    if #page == 100 then return tostring(page[#page].id) end
end

local migrate_workload = migrator.define(function()
    migration("24 restore projection workload identities", function()
        for _, engine in ipairs({"postgres", "sqlite"}) do
            database(engine, function()
                up(function(tx, checkpoint)
                    local dialect = engine == "postgres" and sql.type.POSTGRES or sql.type.SQLITE
                    local cursor_phase = checkpoint ~= nil and checkpoint:sub(1, 2) == "c:"
                    local after = checkpoint and checkpoint:sub(3)
                    local more = upgrade(tx, dialect, after ~= "" and after or nil, cursor_phase)
                    if more then return (cursor_phase and "c:" or "p:") .. more end
                    if not cursor_phase then return "c:" end
                end, "batch")
                -- Keep restored identities independent of setup credentials on rollback.
                down(function() end)
            end)
        end
    end)
end)

local function migrate(options: any): (any?, error?)
    local result, err = migrate_workload(options)
    if result and result.status == "complete" and (not options or options.direction ~= "down") then
        -- The live pool only observes the restored jobs after migration commits.
        local _, notify_err = jobs.nudge_workers(nil, nil)
        if notify_err then error(notify_err) end
    end
    return result, err
end

return { migrate = migrate }
