<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Retention And Storage

KickSide defaults are tuned so a standard single-node SQLite installation stays
bounded and does not leak disk space under high-frequency workflows or
automations. Every retention window is configurable: runtime windows are
admin-editable in **Settings** with zero restart, and host/deployment overrides
apply cleanly through `.wippy.yaml` or `wippy run -o`.

## Default Retention Windows

### Workflows (`kickside.workflows`) — Settings UI (**Application → Workflows**)

- `retention.runs`: **`3d`** (`1d..3650d`) — maximum age for settled terminal workflow runs.
- `retention.max_runs_per_workflow`: **`200`** (`0..100000`, `0` disables count cap) — hard per-workflow cap on retained settled terminal runs.
- `retention.count_cap_min_age`: **`15m`** (`1m..24h`) — grace period before the count cap evicts newly settled runs.

### Dataflow (`wippy/dataflow`) — Host / `.wippy.yaml` / `-o`

- `userspace.dataflow:retention_enabled`: **`true`** — enables the native Dataflow retention service.
- `userspace.dataflow:diagnostic_retention_days`: **`"0"`** — step inputs, outputs, and `iteration.result` / `iteration.error` diagnostics stay until their run is deleted; a positive number of days deletes them separately when the run outlives it.
- `userspace.dataflow:finished_retention_days`: **`"3"`** — days to keep unowned finished Dataflow families (`"0"` disables).
- `userspace.dataflow:retention_interval_seconds`: **`"300"`** (`60..86400`) — seconds between retention passes (5 minutes by default).
- `userspace.dataflow:retention_batch_size`: **`"1000"`** (`1..1000`) — maximum rows or roots per candidate page.

### Core (`kickside.core`) — Settings UI (**Application → Core retention**)

- `retention.events`: **`7d`** — default hot window for thread events without a per-thread override.
- `retention.receipts_orphan`: **`3d`** — committed write receipts in `kickside_write_receipt`.

### Background Jobs (`kickside.core.jobs`) — Settings UI (**Application → Background jobs**)

- `retention.jobs`: **`3d`** — settled background jobs (`done`, `dead`, `cancelled`).
- `retention.job_runs`: **`3d`** — terminal job execution attempt rows.
- `retention.thread_cleanup_receipts`: **`3d`** — acknowledged thread-cleanup receipts and completed fences.
- Per-type overrides (`meta.job_retention_jobs` / `meta.job_retention_runs`): high-frequency loops (`kickside.automation:round`, `command_dispatcher`) default to **`48h`** / **`24h`** and can be tuned via host `retention.by_type` overrides.

### Automation (`kickside.automation`) — Settings UI (**Application → Automations**)

- `retention.history`: **`3d`** — per-round automation history entries.
- `retention.ledger_resolved`: **`3d`** — settled or dead delivery ledger tombstones.
- `retention.receipts`: **`3d`** — settled or orphan delivery receipts.
- `retention.prepared`: **`7d`** — settled or discarded prepared item payloads.
- `retention.ops`: **`30d`** — completed automation control operations.

### Uploads, Users, And MCP — Host / `.wippy.yaml` / `-o`

- **Uploads (`kickside.uploads`):** `retention.incomplete_upload` = **`24h`** (`1h..365d`), `retention.deleted_read_model` = **`30d`** (`1d..365d`), `retention.orphan_blob` = **`30d`** (`1d..365d`).
- **Users (`kickside.users`):** expired auth tokens, handoff nonces, and orphaned sessions are reclaimed immediately at expiry on Core retention passes (`batch: 500`); active and non-expiring records are never touched.
- **MCP (`kickside.mcp`):** `retention.idle_client` = **`90d`**, `retention.retired_credential` = **`30d`**.

### Safety Invariants

Retention never deletes live or unsettled state:

- **Workflows:** Active (`pending`, `running`, including runs parked on human
  Inbox waits) and runs with `terminal_event_pending = true` are never pruned.
  When a run settles (`acknowledge_event`), its `creation_payload_json` (up to
  1 MiB) is cleared immediately. Count-cap pruning always respects
  `retention.count_cap_min_age` (`15m` default) so in-flight automation
  deduplication and UI polling remain safe, and always deletes the backing
  Dataflow records before deleting `workflow_runs`.
- **Core:** Active projection cursors and retention pins always protect events
  above their floor. Retention pin tombstones are never pruned because they
  fence delayed commands.
- **Jobs:** Live jobs and jobs with active run history or pending dead-outcome
  handlers are never pruned.

## Changing Retention Live In Settings UI

Administrators can change Core, Background Jobs, Automations, and Workflows
retention settings at runtime with **zero restart**:

1. Open **System → Settings** (`/system/settings`).
2. Under **Application**, select one of:
   - **Core retention** (`kickside.core`)
   - **Background jobs** (`kickside.core.jobs`, **Retention** category)
   - **Automations** (`kickside.automation`)
   - **Workflows** (`kickside.workflows`)
3. Edit the duration (`3d`, `7d`, `72h`, `15m`) or count (`200`, or `0` to
   disable the per-workflow run cap) and click **Save**.

How live updates work:

- **Overrides only:** The database (`kickside_settings`) stores only admin
  overrides. Clicking **Reset** deletes the override row and restores the
  host/module default immediately.
- **Server validation:** Every retention setting declares a `validate_func` that
  rejects out-of-range or malformed values before persisting.
- **Destructive-change confirmation:** All retention windows declare
  `confirm_decrease`, so shortening a window (or lowering a count cap, including
  moving `max_runs_per_workflow` from `0` unlimited to a finite cap) prompts for
  explicit confirmation before saving.
- **Immediate wakeup:** Saving or resetting a setting broadcasts a committed
  revision on `kickside.settings:changes`, which immediately wakes the Core
  retention sweeper, the Jobs coordinator, and the Workflows maintenance loop.

## Changing Retention Via Deployment Config (`.wippy.yaml` Or `-o`)

Use host overrides when managing configuration declaratively in infrastructure,
or when tuning Dataflow, Uploads, MCP, or batch-size settings that are not
exposed in the Settings UI. Any setting overridden in the Settings UI takes
precedence over host/module defaults until reset.

### Registry Policy Overrides

Pass `-o` flags to `wippy run` or add an `override:` block in `.wippy.yaml`:

```yaml
override:
  # Workflows
  kickside.workflows:policy:meta.retention.runs: 7d
  kickside.workflows:policy:meta.retention.max_runs_per_workflow: 500
  kickside.workflows:policy:meta.retention.count_cap_min_age: 30m

  # Core
  kickside.core:policy:meta.retention.events: 14d
  kickside.core:policy:meta.retention.receipts_orphan: 7d

  # Background jobs
  kickside.core.jobs:policy:meta.retention.jobs: 7d
  kickside.core.jobs:policy:meta.retention.job_runs: 7d
  kickside.core.jobs:policy:meta.retention.thread_cleanup_receipts: 7d

  # Automation
  kickside.automation:policy:meta.retention.history: 7d
  kickside.automation:policy:meta.retention.ledger_resolved: 7d
  kickside.automation:policy:meta.retention.receipts: 7d

  # Uploads & MCP
  kickside.uploads:policy:meta.retention.deleted_read_model: 14d
  kickside.uploads:policy:meta.retention.orphan_blob: 14d
  kickside.mcp:policy:meta.retention.retired_credential: 14d
```

### Dataflow Dependency Parameter Overrides

KickSide wires `wippy/dataflow` retention parameters in
`app/src/app/deps/_index.yaml` onto the `userspace.dataflow.env:*` registry
entries. Override them at launch with `-o` or in `.wippy.yaml`:

```sh
wippy run -c \
  -o userspace.dataflow.env:diagnostic_retention_days:default=7 \
  -o userspace.dataflow.env:finished_retention_days:default=14 \
  -o userspace.dataflow.env:retention_interval_seconds:default=600 \
  -o userspace.dataflow.env:retention_batch_size:default=1000
```

To disable the native Dataflow retention service completely (not recommended on
SQLite):

```sh
wippy run -c -o userspace.dataflow.retention:service:lifecycle.auto_start=false
```

### Per-Thread Event Retention

Individual threads can override the global `kickside.core` event window through
`PUT /api/v1/threads/{id}/retention` (minimum `1` day) or module thread
declarations. A thread without an explicit override inherits the active
`kickside.core` `retention.events` value (`7d` by default).

## SQLite Storage Reclamation & Upgraded Databases

SQLite does not automatically return deleted pages to the operating system
unless `auto_vacuum` is enabled.

### Fresh Installs & Automatic Reclamation

- Core migration `26_sqlite_auto_vacuum` enables `PRAGMA auto_vacuum = INCREMENTAL`
  on fresh SQLite databases (and on upgraded databases with `page_count <= 4096`,
  about 16 MiB, to avoid stalling large databases during boot).
- After pruning rows — or whenever `PRAGMA freelist_count > 4096` (including
  pages freed by Dataflow, Workflows, or Jobs) — Core's retention sweeper runs
  bounded `PRAGMA incremental_vacuum(1024)` followed by
  `PRAGMA wal_checkpoint(PASSIVE)`.
- Workflows' maintenance loop also runs `PRAGMA incremental_vacuum(2048)` and
  `PRAGMA wal_checkpoint(PASSIVE)` after pruning runs or sweeping orphaned
  Dataflow records.

### Upgrading Pre-Migration-26 SQLite Databases (> 16 MiB)

An existing SQLite database larger than 16 MiB that predates Migration 26 stays
on `auto_vacuum = 0` (`NONE`) so startup never blocks. On boot, Core's retention
sweeper inspects `PRAGMA auto_vacuum`, `PRAGMA page_count`, and
`PRAGMA freelist_count`, and logs a `WARN` if `auto_vacuum ~= 2`.

To switch an upgraded SQLite database to `INCREMENTAL` and reclaim accumulated
free space on disk, run a one-time offline `VACUUM` during a maintenance window
(ensure at least 1x the current DB size is available as free disk space):

```sh
# 1. Stop KickSide cleanly so no process holds app.db open.
# 2. Back up the database first.
cp ./.wippy/app.db ./.wippy/app.db.bak

# 3. Enable incremental auto_vacuum and compact once.
sqlite3 ./.wippy/app.db 'PRAGMA auto_vacuum = INCREMENTAL; VACUUM; PRAGMA wal_checkpoint(TRUNCATE);'

# 4. Verify auto_vacuum = 2 (INCREMENTAL).
sqlite3 ./.wippy/app.db 'PRAGMA auto_vacuum; PRAGMA page_count; PRAGMA freelist_count;'

# 5. Restart KickSide. Future retention passes shrink app.db incrementally online.
```

## PostgreSQL Guidance

On PostgreSQL (`--profile postgres`, `postgres_large`, `postgres_enterprise`),
SQLite `PRAGMA` reclamation is a no-op. Keep PostgreSQL's built-in `autovacuum`
enabled so dead tuples removed by Core, Jobs, Automation, Workflows, and
Dataflow retention are reclaimed continuously without table bloat. For
high-frequency workflow installations, ensure `autovacuum_vacuum_scale_factor`
is tuned appropriately on `dataflow_data`, `dataflow_commits`, `workflow_runs`,
and `kickside_job_run`.
