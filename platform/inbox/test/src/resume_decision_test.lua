local test = require("test")
local handler = require("resume_decision")
local review_signal = require("review_signal")

type Map = { [string]: any }

local function actor(id: string): any
    return { id = function(): string return id end }
end

local function item(): Map
    return { metadata = { dataflow_id = "df-1", signal_id = "review-1" } }
end

local function reset(): ()
    handler._funcs = nil
    handler._security = nil
    review_signal._dataflow_repo = nil
end

local function installed(observed: Map): ()
    handler._security = {
        actor = function(): any return actor("reviewer-1") end,
        scope = function(): any return { name = "review-scope" } end,
    }
    review_signal._dataflow_repo = {
        get = function(): any return { actor_id = "owner-1" }, nil end,
        get_nodes_for_dataflow = function(): any return {{ node_id = "review-1", type = "kickside.blocks:await", config = { arm_id = "kickside.inbox:arm_decision", block_config = { assignee = "reviewer-1" } } }}, nil end,
    }
    handler._funcs = { new = function(): any
        local executor: any = {}
        function executor:with_actor(value: any): any observed.actor = value; return self end
        function executor:with_scope(value: any): any observed.scope = value; return self end
        function executor:call(target: string, args: any): any
            observed.target, observed.args = target, args
            return { commit_id = "commit-1" }, nil
        end
        return executor, nil
    end }
end

local function run()
    test.describe("Inbox decision completion", function()
        for _, stage in ipairs({"new", "call"}) do
            for _, kind in ipairs({errors.NOT_FOUND, errors.ALREADY_EXISTS, errors.INVALID, errors.PERMISSION_DENIED, errors.UNAVAILABLE, errors.INTERNAL, errors.CANCELED, errors.CONFLICT, errors.TIMEOUT, errors.RATE_LIMITED, errors.UNKNOWN}) do
                for _, retryable in ipairs({false, true}) do
                    test.it("preserves native resume " .. stage .. " " .. kind .. " " .. tostring(retryable), function()
                        local observed: Map = {}
                        installed(observed)
                        local source = errors.new({kind = kind, retryable = retryable, message = "native resume refusal",
                            details = {code = "resume_refused", nested = {generation = 7}}})
                        local old_new = handler._funcs.new
                        handler._funcs.new = function(): any
                            if stage == "new" then return nil, source end
                            local executor = old_new()
                            executor.call = function(): any return nil, source end
                            return executor, nil
                        end
                        local result, err = handler.resume({item = item(), action = "approve", form = {reason = "ok"}})
                        reset()
                        test.is_nil(result)
                        test.is_true(errors.is(err, kind), tostring(err))
                        test.eq((err :: any):retryable(), retryable)
                        test.eq((err :: any):details().code, "resume_refused")
                        test.eq((err :: any):details().nested.generation, 7)
                    end)
                end
            end
        end

        for _, ended in ipairs({ "flow", "wait" }) do
            test.it("closes the review and refuses the answer when the " .. ended .. " has ended", function()
                local observed: Map = {}
                installed(observed)
                local node = review_signal._dataflow_repo.get_nodes_for_dataflow()[1]
                node.status = ended == "wait" and "completed" or "waiting"
                review_signal._dataflow_repo = {
                    get = function(): any return { actor_id = "owner-1", status = ended == "flow" and "cancelled" or "running" }, nil end,
                    get_nodes_for_dataflow = function(): any return { node }, nil end,
                }
                local executor: any = {}
                function executor:with_actor(): any return self end
                function executor:with_scope(): any return self end
                function executor:call(target: string, args: any): any
                    observed.target, observed.args = target, args
                    return { ok = true, message = "The workflow run no longer waits for this review." }, nil
                end
                handler._funcs = { new = function(): any return executor, nil end }
                local result, err = handler.resume({ item = item(), action = "approve" })
                reset()
                test.is_nil(err, tostring(err))
                test.eq(observed.target, "kickside.inbox:close_decision")
                test.eq(observed.args.dataflow_id, "df-1")
                test.eq(observed.args.signal_id, "review-1")
                test.eq(result.refusal.code, "inbox.closed")
                test.contains(result.refusal.message, "no longer waits")
            end)
        end

        test.it("keeps a review whose wait has not parked yet open", function()
            local observed: Map = {}
            installed(observed)
            local refused = errors.new({ kind = errors.NOT_FOUND, message = "Pending signal not found",
                details = { code = "BLOCK_SIGNAL_NOT_FOUND" } })
            local targets: { string } = {}
            local executor: any = {}
            function executor:with_actor(): any return self end
            function executor:with_scope(): any return self end
            function executor:call(target: string): any targets[#targets + 1] = target; return nil, refused end
            handler._funcs = { new = function(): any return executor, nil end }
            local result, err = handler.resume({ item = item(), action = "approve" })
            reset()
            test.is_nil(result)
            test.is_true(errors.is(err, errors.NOT_FOUND))
            test.eq(table.concat(targets, ","), "kickside.blocks:resume")
        end)

        test.it("translates a decision action to the canonical Signal payload", function()
            local observed: Map = {}
            installed(observed)
            local result, err = handler.resume({ item = item(), action = "approve", form = { reason = "ok", body = "Corrected draft" } })
            reset()
            test.is_nil(err)
            test.eq((result :: Map).ok, true)
            test.eq((result :: Map).commit_id, "commit-1")
            test.eq(observed.target, "kickside.blocks:resume")
            test.eq(observed.args.arm_id, "kickside.inbox:arm_decision")
            test.eq(observed.actor:id(), "reviewer-1")
            test.eq((observed.scope :: Map).name, "review-scope")
            test.eq((((observed.args :: Map).payload :: Map).outcome), "approve")
            test.eq(((((observed.args :: Map).payload :: Map).form :: Map).reason), "ok")
            test.eq(observed.args.payload.form.body, "Corrected draft")
            test.is_nil(((observed.args :: Map).payload :: Map).action)
        end)

        test.it("refuses a forged card for a signal assigned to another reviewer", function()
            local observed: Map = {}
            installed(observed)
            review_signal._dataflow_repo.get_nodes_for_dataflow = function(): any
                return {{ node_id = "review-1", type = "kickside.blocks:await", config = { arm_id = "kickside.inbox:arm_decision", block_config = { assignee = "other-reviewer" } } }}, nil
            end
            local result, err = handler.resume({ item = item(), action = "approve" })
            reset()
            test.is_nil(result)
            test.contains(tostring(err), "review signal access denied")
            test.is_nil(observed.target)
        end)

        test.it("authorizes the human authorizer recorded on a delegated bot flow when no explicit assignee is set", function()
            local observed: Map = {}
            installed(observed)
            handler._security = {
                actor = function(): any return actor("human-authorizer") end,
                scope = function(): any return { name = "review-scope" } end,
            }
            review_signal._dataflow_repo = {
                get = function(): any
                    return {
                        actor_id = "delegated-bot",
                        actor_context = {
                            kind = "dataflow.execution_frame",
                            version = 1,
                            actor_meta = {
                                execution_identity = {
                                    version = 2,
                                    principal = { kind = "user", id = "delegated-bot" },
                                    authorized_by = { kind = "user", id = "human-authorizer" },
                                },
                            },
                        },
                    }, nil
                end,
                get_nodes_for_dataflow = function(): any
                    return {{ node_id = "review-1", type = "kickside.blocks:await", config = { arm_id = "kickside.inbox:arm_decision", block_config = {} } }}, nil
                end,
            }
            local result, err = handler.resume({ item = item(), action = "approve", form = { reason = "approved" } })
            test.is_nil(err, tostring(err))
            test.eq((result :: Map).ok, true)
            test.eq(observed.target, "kickside.blocks:resume")

            -- An unrelated user is still denied on the same delegated bot flow.
            observed.target = nil
            handler._security = {
                actor = function(): any return actor("stranger-user") end,
                scope = function(): any return { name = "review-scope" } end,
            }
            local denied, denied_err = handler.resume({ item = item(), action = "approve" })
            reset()
            test.is_nil(denied)
            test.contains(tostring(denied_err), "review signal access denied")
            test.is_nil(observed.target)
        end)

        test.it("rejects non-decision actions before invoking Blocks", function()
            local calls = 0
            review_signal._dataflow_repo = {
        get = function(): any return { actor_id = "owner-1" }, nil end,
        get_nodes_for_dataflow = function(): any return {{ node_id = "review-1", type = "kickside.blocks:await", config = { arm_id = "kickside.inbox:arm_decision", block_config = { assignee = "reviewer-1" } } }}, nil end,
    }
    handler._funcs = { new = function(): any calls = calls + 1; return nil end }
            local result, err = handler.resume({ item = item(), action = "dismiss" })
            reset()
            test.is_nil(result)
            test.contains(tostring(err), "approve or reject")
            test.eq(calls, 0)
        end)
    end)
end

return { run = test.run_cases(run) }
