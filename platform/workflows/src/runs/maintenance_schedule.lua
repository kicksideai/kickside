-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Earliest persisted completion, publication, age-retention, or per-workflow
-- count-cap retention deadline.
local admission = require("admission")
local policy = require("policy")
local run_time = require("run_time")

local M = {}
local COUNT_CAP_WORKFLOW_BATCH = 64

function M.next_deadline_ms(): (number?, error?)
    local runtime_policy, policy_err = policy.policy()
    if policy_err or not runtime_policy then return nil, policy_err end
    local max_runs = tonumber((runtime_policy :: any).retention_max_runs_per_workflow) or 0
    local deadlines, query_err = admission.transaction(function(tx: any): (any?, any?)
        local completion, completion_err = tx:query([[SELECT completion_check_at AS deadline FROM workflow_runs
            WHERE status IN ('pending','running') AND execution_identity_json IS NOT NULL
              AND execution_identity_json <> '' AND completion_check_at IS NOT NULL
            ORDER BY completion_check_at,run_id LIMIT 1]])
        if completion_err then return nil, completion_err end
        if type(completion) ~= "table" then
            return nil, errors.new({ kind = errors.INTERNAL, message = "workflow completion deadline query returned no rows" })
        end
        local publication, publication_err = tx:query([[SELECT terminal_event_check_at AS deadline FROM workflow_runs
            WHERE terminal_event_pending AND terminal_event_check_at IS NOT NULL
            ORDER BY terminal_event_check_at,run_id LIMIT 1]])
        if publication_err then return nil, publication_err end
        if type(publication) ~= "table" then
            return nil, errors.new({ kind = errors.INTERNAL, message = "workflow publication deadline query returned no rows" })
        end
        local age = admission.RETENTION_TIMESTAMP
        local filter = admission.RETENTION_FILTER
        local retention, retention_err = tx:query("SELECT " .. age .. " AS deadline FROM workflow_runs WHERE "
            .. filter .. " ORDER BY " .. age .. ",run_id LIMIT 1")
        if retention_err then return nil, retention_err end
        if type(retention) ~= "table" then
            return nil, errors.new({ kind = errors.INTERNAL, message = "workflow retention deadline query returned no rows" })
        end
        local count_cap_deadline: any = nil
        if max_runs > 0 then
            local over_cap, cap_err = tx:query(
                "SELECT MIN(oldest.deadline) AS deadline FROM ("
                .. "SELECT (SELECT " .. age .. " FROM workflow_runs r WHERE r.workflow_id=s.workflow_id AND "
                .. filter .. " ORDER BY " .. age .. ",r.run_id LIMIT 1) AS deadline "
                .. "FROM (SELECT workflow_id FROM workflow_def_state WHERE terminal_runs > $1 "
                .. "ORDER BY terminal_runs DESC,workflow_id LIMIT $2) s"
                .. ") oldest WHERE oldest.deadline IS NOT NULL",
                { max_runs, COUNT_CAP_WORKFLOW_BATCH })
            if cap_err then return nil, cap_err end
            if type(over_cap) ~= "table" then
                return nil, errors.new({ kind = errors.INTERNAL, message = "workflow count-cap deadline query returned no rows" })
            end
            count_cap_deadline = over_cap[1] and over_cap[1].deadline or nil
        end
        return {
            completion = completion[1] and completion[1].deadline or nil,
            publication = publication[1] and publication[1].deadline or nil,
            retention = retention[1] and retention[1].deadline or nil,
            count_cap = count_cap_deadline,
        }, nil
    end)
    if query_err or not deadlines then return nil, query_err end

    local earliest: string? = nil
    local function consider(candidate: string?): ()
        if candidate ~= nil and (earliest == nil or candidate < (earliest :: string)) then
            earliest = candidate
        end
    end

    local completion_at = (deadlines :: any).completion
    if completion_at ~= nil then consider(tostring(completion_at)) end
    local publication_at = (deadlines :: any).publication
    if publication_at ~= nil then consider(tostring(publication_at)) end
    local retention_timestamp = (deadlines :: any).retention
    if retention_timestamp ~= nil then
        local retention_ms = (runtime_policy :: any).retention_runs_ms
            or (((runtime_policy :: any).retention_runs_days :: integer) * 24 * 60 * 60 * 1000)
        local retention_at, retention_err = run_time.after_ms(retention_timestamp, retention_ms)
        if retention_err or not retention_at then
            return nil, errors.new({ kind = errors.INVALID,
                message = "workflow run retention deadline is invalid: " .. tostring(retention_err) })
        end
        consider(retention_at :: string)
    end
    local count_cap_timestamp = (deadlines :: any).count_cap
    if max_runs > 0 and count_cap_timestamp ~= nil then
        local grace_ms = tonumber((runtime_policy :: any).retention_count_cap_min_age_ms) or (15 * 60 * 1000)
        local count_cap_at, count_cap_err = run_time.after_ms(count_cap_timestamp, grace_ms)
        if count_cap_err or not count_cap_at then
            return nil, errors.new({ kind = errors.INVALID,
                message = "workflow count-cap retention deadline is invalid: " .. tostring(count_cap_err) })
        end
        consider(count_cap_at :: string)
    end
    if earliest == nil then return nil, nil end
    local wait_ms, deadline_err = run_time.until_ms(earliest)
    if deadline_err or wait_ms == nil then
        return nil, errors.new({ kind = errors.INVALID,
            message = "workflow maintenance deadline is invalid: " .. tostring(deadline_err) })
    end
    return wait_ms, nil
end

return M
