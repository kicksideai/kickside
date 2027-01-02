-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")
local security = require("security")
local uuid = require("uuid")
local workflow_repo = require("workflow_repo")
local store = require("store")
local dataflow_repo = require("dataflow_repo")
local run_state = require("run_state")
local run_state_card = require("run_state_card")

local ACTOR = "run-title-actor"

-- Runs read with a store whose statements are recorded.
local function recorded(read: () -> ()): { string }
    local statements: { string } = {}
    local open = store.open_db
    store.open_db = function(): (any?, any?)
        local db, err = open()
        if err or not db then return nil, err end
        return {
            type = function() return db:type() end,
            query = function(_self: any, statement: string, params: any)
                statements[#statements + 1] = statement
                return db:query(statement, params)
            end,
            release = function() return db:release() end,
        }, nil
    end
    read()
    store.open_db = open
    return statements
end

local function seam(): (any?, error?)
    local created, create_err = workflow_repo.create("Quarterly report")
    if create_err or not created then return nil, create_err end
    local id = tostring(created.id)
    local run_id, dataflow_id = tostring(uuid.v4()), tostring(uuid.v4())
    local db, db_err = store.open_db()
    if db_err or not db then return nil, db_err end
    local _, insert_err = db:execute("INSERT INTO workflow_runs (run_id, workflow_id, version, dataflow_id, status, started_at) "
        .. "VALUES ($1, $2, 1, $3, 'completed', '2026-12-23T00:00:00Z')", { run_id, id, dataflow_id })
    db:release()
    if insert_err then return nil, insert_err end

    local out: any = {}
    out.card = recorded(function()
        local card = run_state_card.build({ dataflow_id = dataflow_id, metadata = { run_id = run_id, flow_ref = { id = id } } })
        out.title = card and card.title
    end)
    local get = dataflow_repo.get
    dataflow_repo.get = function() return { dataflow_id = dataflow_id, status = "completed" }, nil end
    out.state = recorded(function()
        -- An empty step id ends the read after the run and its title are loaded.
        local _, step_err = run_state.step(dataflow_id, "")
        out.not_found = errors.is(step_err, errors.NOT_FOUND)
    end)
    dataflow_repo.get = get
    workflow_repo.delete(id)
    return out, nil
end

local function define_tests()
    test.describe("Run title reads", function()
        local out: any
        test.before_all(function()
            local scope = security.new_scope({ assert(security.policy("app:workflows_suite_policy")) })
            local result, err = funcs.new():with_actor(security.new_actor(ACTOR, {})):with_scope(scope)
                :call("app:run_title_reads_seam")
            test.is_nil(err, tostring(err))
            out = result
        end)

        for _, reader in ipairs({ "card", "state" }) do
            test.it("reads no document, preview, node or run history for the title of the " .. reader, function()
                test.is_true(#out[reader] > 0)
                for _, statement in ipairs(out[reader]) do
                    test.is_nil(statement:find("v.document", 1, true), statement)
                    test.is_nil(statement:find("preview_json", 1, true), statement)
                    test.is_nil(statement:find("run_count", 1, true), statement)
                    test.is_nil(statement:find("workflow_def_nodes", 1, true), statement)
                end
            end)
        end

        test.it("names the run after its workflow", function()
            test.eq(out.title, "Quarterly report")
            test.is_true(out.not_found)
        end)
    end)
end

return { run = test.run_cases(define_tests), seam = seam }
