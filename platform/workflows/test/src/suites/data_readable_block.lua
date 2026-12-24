-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Test helper block returning a multi-table dashboard snapshot payload.

type Map = { [string]: any }

local function snapshot_block(_input: any): Map
    return {
        generated_at = "2026-12-23T12:00:00Z",
        summary = {
            total_runs = 42,
            pass_rate = 95.2,
            open_failures = 2,
        },
        by_area = {
            { area = "Auth", passed = 20, failed = 1, pass_rate = 95.2 },
            { area = "Billing", passed = 15, failed = 0, pass_rate = 100.0 },
            { area = "Workflows", passed = 5, failed = 1, pass_rate = 83.3 },
        },
        recent_runs = {
            { id = "run-a", area = "Auth", status = "passed", duration_ms = 1200, started_at = "2026-12-21T10:00:00Z", note = "nightly ok" },
            { id = "run-b", area = "Auth", status = "failed", duration_ms = 2400, started_at = "2026-12-22T14:30:00Z", note = "Timeout on login" },
            { id = "run-c", area = "Billing", status = "passed", duration_ms = 900, started_at = "2026-12-23T09:15:00Z" },
            { id = "run-d", area = "Workflows", status = "failed", duration_ms = 3100, started_at = "2026-12-23T11:45:00Z", note = "Retry exhausted" },
        },
    }
end

return { snapshot_block = snapshot_block }
