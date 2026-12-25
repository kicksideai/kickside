-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local sql = require("sql")
local runner = require("runner")
local jobs_config = require("jobs_config")
local process = require("process")
local time = require("time")

local SWEEPER_SERVICE = "kickside.core.retention.service:sweeper.service"
local SWEEPER_PROCESS = "kickside.core.retention.service:sweeper_process"
local RUNNER_ID = "kickside.core.retention.service:runner"
local BOOTLOADER_SERVICE = "wippy.bootloader:bootloader.service"

local function define_tests()
    test.describe("composed app retention recovery hook", function()
        test.it("starts the retention sweeper after bootloader with its recovery runner bound", function()
            local service, service_err = registry.get(SWEEPER_SERVICE)
            test.is_nil(service_err, tostring(service_err))
            test.not_nil(service)
            test.eq(service.kind, "process.service")
            test.eq(service.data.process, SWEEPER_PROCESS)
            test.eq(service.data.host, "app:processes")
            test.eq(service.data.lifecycle.auto_start, true)

            local depends_on_bootloader = false
            for _, dep in ipairs(service.data.lifecycle.depends_on or {}) do
                if dep == BOOTLOADER_SERVICE then depends_on_bootloader = true end
            end
            test.is_true(depends_on_bootloader, "sweeper.service must wait for bootloader.service")

            local proc, proc_err = registry.get(SWEEPER_PROCESS)
            test.is_nil(proc_err, tostring(proc_err))
            test.not_nil(proc)
            test.eq(proc.kind, "process.lua")
            test.eq(proc.data.imports.runner, RUNNER_ID)

            local deadline = time.now():unix_nano() + 5000000000
            local pid = process.registry.lookup(SWEEPER_PROCESS)
            while not pid and time.now():unix_nano() < deadline do
                time.sleep("50ms")
                pid = process.registry.lookup(SWEEPER_PROCESS)
            end
            test.not_nil(pid, "composed retention sweeper must register on boot")
        end)

        test.it("runs runner.recover cleanly against the composed database", function()
            local db, db_err = sql.get("app:db")
            test.is_nil(db_err, tostring(db_err))
            local ok, body_err = pcall(function()
                local report, recover_err = runner.recover(db, "composed-app-recovery-check")
                test.is_nil(recover_err, tostring(recover_err))
                test.eq(type(report), "table")
                if report.deadline_ms ~= nil then
                    test.eq(type(report.deadline_ms), "number")
                end
            end)
            db:release()
            if not ok then error(body_err) end
        end)

        test.it("resolves short per-type retention declared by core loop workers", function()
            local resolved, policy_err = jobs_config.policy()
            test.is_nil(policy_err, tostring(policy_err))
            test.not_nil(resolved)
            test.eq(resolved.retention_jobs_ms, 30 * 86400000)
            test.eq(resolved.retention_job_runs_ms, 30 * 86400000)
            local by_type = resolved.retention_by_type
            test.eq(type(by_type), "table")
            local window = by_type["kickside.core.projections:advance"]
            test.eq(type(window), "table", "missing retention_by_type for kickside.core.projections:advance")
            test.eq(window.jobs_ms, 48 * 3600000, "projections:advance.jobs_ms")
            test.eq(window.job_runs_ms, 24 * 3600000, "projections:advance.job_runs_ms")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
