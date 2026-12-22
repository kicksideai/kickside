-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")

return {run = test.run_cases(function()
    test.describe("instance lock", function()
        test.it("registers the instance lock service and boot gate on their own host", function()
            local host, host_err = registry.get("kickside.users:instance_host")
            test.is_nil(host_err)
            test.not_nil(host)
            test.eq(host.kind, "process.host")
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
        end)
    end)
end)}
