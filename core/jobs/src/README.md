# kickside/jobs

Durable leased-job engine: slots, claims, leases, supervised execution and wake demand.

- `kickside.core.jobs` — shared job vocabulary, the component-facing
  durable job API, the runtime policy and the atomic thread-fact emitter.
- `kickside.core.jobs.persist` — claim/lease/lifecycle and wake demand over `kickside_job`.
- `kickside.core.jobs.service` — the supervised worker pool that claims and executes jobs.
- `kickside.core.jobs.migrations` — the `kickside_job` schema. The retired
  `kickside_effect_intent` and `kickside_effect_attempt` tables remain until
  the contract-phase migration drops them; nothing writes them.

A Hub update that changes the worker code upgrades the pool in place: the pool
keeps its PID, slots and assignments. Before admitting new claims or replacement
slots, the upgraded pool checks its own migrations through the migration
framework. Pending migrations defer admission through the existing retry timer;
registry and wake notices do not bypass that deadline. Running children remain
alive, cancellation remains available, and retention waits for the schema too.
Once ready, the pool stops reading migration status for that incarnation. A slot
running an execution lets it finish under the code it started with, then exits
and is replaced by a slot on the new code; idle slots are replaced at once. The
drain of an in-flight execution is bounded by that execution's own declared
`max_execution` ceiling (payload `max_execution_ms`, else policy
`proc.max_execution`); past it the ordinary timeout termination and retry policy
apply. The next worker receives `job.previous_execution_timed_out = true`
when the claimed row retains the Jobs execution-timeout diagnostic. A control
wake may reset the attempt count while preserving that diagnostic. A successful
worker completion clears it. An upgrade never terminates or re-runs an execution.

The pool has five seconds for shutdown coordination, including dispatch,
assignment release and cleanup waits in the database or runtime. A CANCEL
event, including during service stop, replacement or context cancellation,
closes admission and lets each running execution settle under its own
execution ceiling. A drain triggered by the pool's registry subscription closing
asks each slot to cancel through its existing termination fence. If coordination
exceeds the deadline, the pool exits with an error. Shutdown cleanup can
finish separately, reusing confirmed slot exits and the original claim and
run-owner fences to refund assignments that never started.

Before a hot upgrade or rollback, the pool handles lifecycle events already
taken from its mailbox. The runtime carries later events to the replacement
at the same PID. If a rollback removes the shutdown cleanup process before
a concurrent stop can hand off an assignment, the existing lease recovery
handles any release still pending when the root exits.

The pool reads its next pending and lease deadlines in one query. The pending
branch seeks the first timestamp after the dispatch snapshot. The lease branch
reads the earliest non-null deadline of any running job, including expired
leases that still need reclamation. Each branch takes one row from its existing
index. SQLite explicitly selects the partial lease index, as Jobs health does,
so this bound also holds without statistics. Equal deadlines prefer lease
reclamation. An expired lease is ready for a reclaim pass even if a wake or
idle report was selected first.

A job carries no execution identity: a `worker_ref` target runs under the worker frame and
resolves the identity held by its own owner record.

Sits below `kickside/core`: core depends on jobs (thread append publishes demand through the jobs wake
library); jobs depends on no core entry.

PostgreSQL migration 04 creates the Jobs-owned `updated_at` trigger function, so
Jobs can initialize its database without Core migrations. Migration 23 rebinds
legacy installations to that function without changing Core's function. Undoing
23 retains the Jobs trigger; undoing 04 removes its tables and function.

## Scheduling clock

Jobs owns scheduling time through `clock`, backed by runtime `time.now()`.
Claims, lease checks, pool deadline delays, listing `due`, backlog ages and worker
freshness all compare against that runtime clock. SQL binds the runtime instant;
pool delays subtract runtime time from the earliest stored deadline. Database
host time and transaction-start time do not determine eligibility. SQLite keeps
microsecond timestamp comparisons, including the worker freshness boundary.

## History retention

`retention.jobs` and `retention.job_runs` set the default windows.
`retention.by_type` can override both windows for up to 64 job types.
For each type, the worker prunes a bounded page of expired runs before
checking jobs. It keeps jobs that still own run history. When a run page
fills the sweep budget, the next sweep starts at the following type.
Each sweep bounds the rows and types it examines and resumes through the
existing retention timer. Expiry removes a thread's blank cleanup fence when
its last job and run are gone. The sweep also pages through empty fences and
keeps fences that protect work, a cleanup receipt, or a cleanup sequence.

Wake retention inspects at most `retention.batch` fanout keys per wake pass
and saves the last inspected key and the rotation's upper key in Jobs storage.
The pool resumes from those keys after a restart. Keys added above the upper
key enter the next rotation, so new arrivals at the tail cannot postpone
revisiting older keys. The pool continues immediately until it reaches the
upper key, then waits for `retention.sweep_interval` before starting another
rotation. A wake key with a pending or running
subscriber retains its generation. PostgreSQL skips wake keys held by a
publisher and checks them again on the next rotation.

## Dependency interface

The host must supply `target_db`; it is injected into both the jobs migration and the
module-owned `db_config`. The worker, APIs, job client and lease logic
all resolve that config, so runtime SQL always follows the host's database mapping.

`jobs.get_job(id)` reads the exact job returned by enqueue and returns `(row, nil)`, `(nil, nil)` when absent, or `(nil, err)` on failure. The owning caller authorizes its resource before reading the job. Thread listings remain scoped to canonical thread owners.

`jobs.list_owner_jobs({kind = "component", id = owner_id}, filters?, limit?, after?)`
returns `(rows, nil, has_more)` for exactly that native owner locator. As with
thread listings, the caller must authorize the owner before calling Jobs; Jobs
never resolves consumer permissions. Other owner kinds and IDs are excluded.
The default limit is 100; a supplied limit must be a positive integer. Filters
are `status`, `job_type`, `queue_tier`, and the legacy `thread_id` owner-ID filter.
Pages order by `created_at DESC, id DESC` through the owner chronology index.
Continue with `{id = last_row.id, owner_id = last_row.owner_id}` until `has_more`
is false. A missing, foreign, or filter-mismatched anchor returns INVALID.
Rows expose `owner_kind`, `owner_id`, `slot`, the encoded canonical `job_identity`,
and the same fields as `list_jobs`. Pass the returned identity unchanged to
`jobs.purge_slot({job_identity = row.job_identity, owner_locator = owner})` to
retire an orphaned slot even when the owner's own key/state is gone.
Keep the anchor until the next page is read; deleting it invalidates continuation.

Job listings and exact job reads include boolean `slot` and derived `due` fields.
`due` means the stored status is `pending` and `scheduled_at` is at or before the
database's current time. Pending-work counts use `due`, rather than status alone.
A pending slot without a schedule is idle; a future schedule waits until its due
time. An erroneous pending one-shot without a schedule is stranded. Existing
status values and status filters remain unchanged. Health uses the same schedule
eligibility rule and additionally excludes work blocked by dispatch capacity or
concurrency keys from its claimable backlog.

`jobs.get_job_statuses(ids)` reads an exact set of job IDs in one query and returns an ID-to-status map; absent or malformed UUIDs are omitted. `jobs.get_job_statuses_tx(tx, ids)` reads through the caller's transaction on the configured Jobs database, including its uncommitted writes. It neither commits nor rolls back that transaction. Both are internal-owner APIs: callers authorize their resource before reading job state.

`jobs.wake_job(id, { control = true, ensure_due = true })` ensures dispatch without rescheduling an already due pending job or requesting another execution of a running job. It retains their retry, lease, schedule and demand state and still notifies the worker pool. Parked, disabled and future pending jobs receive the ordinary control wake. A ready job returns `already_due = true` alongside the existing result fields. Omitting `ensure_due` retains the existing control and demand wake behavior.

`jobs.enqueue` and `jobs.enqueue_tx` accept optional `demand = true` with `slot = true`. Enrollment and control demand commit together: parked work becomes due, and a running attempt retains a follow-up. Reusing an active one-shot identity with demand returns a conflict. Omitting demand retains the existing enqueue behavior.

Enqueue stores an explicit `max_attempts` immediately. Otherwise job reads
omit the limit until the first claim stores the current `retry.max_attempts`.
That limit applies to later attempts of the same job.

An independent job's optional `thread_id` is omitted when a retained fence shows that thread cleanup has started. The job retains its own owner, canonical identity, and payload. A write that overlaps an in-progress cleanup transaction can return a retryable conflict before admission.

`jobs.enqueue` and `jobs.enqueue_tx` accept optional boolean `replace`. Identical
immutable inputs return the existing job. With `replace = true`, different inputs
for a pending job owned by the same owner cancel the predecessor and insert its
successor in one transaction. The result retains `{id, job_identity, existing}`
and adds optional `replaced_job_id`; a replacement has `existing = false`.
A running predecessor retains its identity and returns a retryable `CONFLICT`
with `details.job_id`; no successor is accepted. A different owner returns the
existing non-retryable conflict. Omitting `replace` preserves immutable-input
conflicts. Caller-owned transactions roll back when enqueue returns an error.

Lease expiry fences the prior execution before requesting revocation. Recovery
makes the job claimable only after its registered execution child has ended.
A gone child recovers in the same pass; a live child retains the termination fence.
Heartbeats renew only matching, unexpired executions without a termination fence.

### Lease ownership and progress

See [lease ownership and progress](../README.md#lease-ownership-and-progress) for
heartbeat declaration, fencing, deadlines, and failure semantics.

### Dead outcomes

A native worker error with `retryable = false` is deterministic. It ends a
one-shot job dead and parks a slot unless a control wake is pending. When the
flag is omitted, Jobs classifies the error by kind.

A worker entry names the function that receives its dead jobs:

```yaml
meta:
  job_dead: app:process_dead
```

When a one-shot job ends `dead` (its final attempt failed for any reason,
including a ceiling, heartbeat or crash termination by its supervisor, or a
deterministic failure), the transaction that writes `dead` enqueues one outcome
job for that function with the dead job's owner and thread, identity
`(kickside.jobs.dead, <dead job id>, outcome)` and payload `{ job_id }`. The
handler reads the dead job with `jobs.get_job` (status, `last_error`) and maps
it to its own resource through the job id it recorded at enqueue. Delivery is at
least once: the outcome runs on the ordinary claim, lease and retry machinery,
infrastructure failures retry up to the largest attempt limit, and a
deterministic handler failure ends the outcome job dead. Handlers are
idempotent. A thread owner whose cleanup has started, or a worker entry removed
from the registry, receives no outcome. Enqueue refuses a job whose worker
declares an invalid `meta.job_dead`: the target must exist, be `function.lua`,
and admit an outcome without a concurrency key. Outcome jobs never generate
outcomes; a failed outcome is terminal and logged, including self-declarations
and mutual handler cycles. A later declaration change that prevents admission is
logged without undoing the original job's death.

`jobs.health()` is a read-only operator diagnostic. It uses existing indexes and
adds no schema, writes, claim checks or enqueue work. Each count reads at most
1,001 index entries: exact through 1,000, then the lower bound 1,000 with its
companion `<field>_capped` boolean set to `true`. Exactly 1,000 is not capped.

- `pending_jobs`, `running_jobs`, `dead_jobs`: jobs in each status. Terminal job
  failures use the `dead` status; execution history is not inspected.
- `due_unclaimed_count`: pending jobs with `scheduled_at <= now`, **due, not
  necessarily claimable**. Concurrency and capacity blocking are ignored.
- `overdue_unclaimed_count`: the same pending population past `health.overdue_grace`.
  `due_work_unclaimed` issues carry this lower bound as `{count, capped}`.
- `due_unclaimed_oldest_age_ms`: age of the oldest due pending job, read by an
  ordered index seek with `LIMIT 1`; zero when none exists. Independent of the cap.
- `expired_leases`: running jobs with an expired, non-null lease.
- `healthy_worker_count`: pulses within the lease window. The worker list remains
  limited to 256, with individual freshness reported as `healthy`.

`stranded_jobs.job_ids` samples at most 16 erroneous unscheduled pending one-shot
jobs from a window of at most 1,001 pending jobs in status-index order (priority
then schedule). The window is bounded before filtering for stranded work. The
sample is neither exhaustive nor globally ordered; it can omit stranded jobs,
so an absent issue does not prove their absence. This issue has no population
`count` or `capped` field. `healthy` means no issue is observed by these signals.

Diagnostic contract changes: due and overdue fields previously counted only
claimable jobs. They now include blocked jobs. `failed_slots`, `degraded_jobs`,
`undelivered_wake_keys`, `oldest_undelivered_control_wake_age_ms` and the
`slots_failed` issue are omitted because existing indexes cannot bound those
populations. Status counts replace failure-history inspection. No job data or
scheduler behavior changes; the scheduler's eligibility-aware backlog API stays
unchanged. Each health read is bounded independently of job-table size, including
large blocked, future-only, mixed-deadline and successful parked-slot backlogs.

After committing a transaction containing `jobs.enqueue_tx(tx, dbtype, params)`,
call `jobs.nudge_workers(): (integer, error?)`. Never nudge before commit or after
rollback. The result counts notified pools (`1` when delivered, `0` when no pool
is registered); an absent pool leaves committed demand for boot recovery. Return
or handle notification errors so delivery can be retried. The facade calls the
public `kickside.core.jobs:nudge_workers` entry using ordinary Jobs runtime
access. Jobs owns its transport permission and sends under its own identity;
callers need no persistence call grant or process-send authority.

`jobs.purge_slot(params: table): (integer?, error?)` removes a retired owner's
exact slot with its settled run history. Select it with either the nonempty
strings `namespace`, `scope`, and `key`, or the encoded `job_identity` returned
by owner listing plus `owner_locator = {kind = ..., id = ...}`. The two identity
forms cannot be mixed. Jobs checks both locator fields against the stored slot
and returns PERMISSION_DENIED for a foreign owner before deleting anything.
The known-key form also checks `owner_locator` when supplied; existing calls
without it retain their caller-authorized contract. The caller must authorize
the owner and retirement before invoking either form; a locator is not a
consumer permission grant. Each call deletes at most 100 settled runs;
it returns `1` when the slot is removed or `0` when absent. A retryable conflict
with `details.cleanup_pending` preserves the existing continuation contract:
`needs_continue = true` requests another page, while `wait_for = "lease_release"`
or `"run_history_settlement"` requires settlement before retry. Running leases
and unsettled history are retained. Callers import only `kickside.core.jobs:jobs`.

### Worker capacity declarations

A worker entry can declare a Settings-backed capacity shared with other worker
entries:

```yaml
meta:
  job_capacity: app.capacity
  job_capacity_settings:
    namespace: app.capacity
    global_limit_key: global_limit
    concurrency_key_limit_key: concurrency_key_limit
```

Workers in one group declare the same Settings values. Jobs for a declared
worker require a nonempty `concurrency_key`. Claims enforce the group-wide
global limit and the limit for each concurrency key. Both values are read from
the declared Settings namespace at claim time. Jobs for workers without this
declaration retain the ordinary single-flight behavior for a concurrency key.

Declarations and limits are observed once per claim/backlog operation; they are
not cached between operations. Invalid or unavailable declared Settings fail
admission rather than removing the limit. The declared group must remain stable
while its jobs are active. Enable declarations only after every Jobs claimant
sharing that queue has been upgraded to support capacity enforcement.

`jobs.complete_tx` accepts optional `demand_satisfied = true` when the worker proves under its durable source lock that the completed run covers the source head. It consumes ordinary demand received during that run; independent control wakes still rearm the slot. Omission retains the existing demand behavior.

When a successful reusable slot schedules optional future work with `rearm`, it can also set `rearm_on_demand = true`. A new ordinary wake brings that slot forward if its deadline is still in the future. This lets an event consumer wait for an item retry while remaining ready for new input. Omit the option for fixed deadlines such as source backoff or projection debounce. `rearm_on_demand` cannot be combined with `defer_demand` or parking. Existing deadlines retain the behavior they were written with until the slot next completes.

Failure transitions accept an optional final `{ retry_after_ms = milliseconds }`
argument on `fail_tx` and `fail_job`. The structured floor can exceed the policy
cap. Slots use `slot_retry`; one-shot jobs use `retry`. Both retain their configured
base as the lower bound of jitter. Worker failures carry native error details to
this argument before rendering the history error text. Malformed provider retry
hints are ignored so they cannot prevent failure settlement; explicit failure
transition arguments remain validated.

Completion options accept `park = true` independently of `record.status`. Parking
suppresses ordinary wake demand while preserving the requested history status;
a pending control wake retains priority. Without `park`, completion keeps its
existing record-based parking behavior.

`wake_multi(tx, keys, dbtype?, completion_job_id?)` accepts an optional completing
job ID. When fan-out locks jobs, it includes that row in the globally ordered
prelock without waking it unless it independently qualifies for a supplied key.
With no fan-out job locks, completion takes its sole job lock itself. Wake keys
are published before any job row is locked.

Within one transaction, Jobs locks wake rows by ascending key before job rows by
ascending ID. `enqueue_tx` changes to an existing slot and `wake_job` lock the
job's current and requested wake rows before the job row. A caller transaction
can therefore combine them with a later `wake_tx` of the same key, while a
concurrent wake of that key waits on the wake row and does not hold its job
rows. A transaction that wakes several keys wakes them in one `wake_multi` call.

## Live performance policy

The editable policy paths are Settings definitions in namespace
`kickside.core.jobs` (`kickside.core.jobs.policy.settings`):
`worker.count_postgres` (default **4**, range 1–256), `worker.count_sqlite` (1–2)
(both count the slots of ordinary jobs; dedicated job types get as many more),
`worker.awaited_slots` (1–256), `worker.claim_batch` (1–256), `fairness.shares`
(0–1000 per tier, nonzero total), `lease.timeout`, `lease.heartbeat`,
`retry.max_attempts` (1–1000000), `retry.retry_after_ms` (1–86400000),
`retry.max_delay_ms` (1000–86400000), and `proc.max_execution` (default **10m**).

Settings is optional. When it is installed, use Settings 0.3.5 or later: earlier
releases fail a policy read on a cold cache, which stops Core 0.3.50+ migration
`22_legacy_projection_slots`.

Precedence is administrator override, then the host assignment, then the
shipped default. The complete host policy stays in `kickside.core.jobs:policy`
meta so active workers can read it while a new module version is applied.
Settings stores only overrides. Jobs reads the keys `get_namespace` reports as
`overridden`. With older Settings releases, Jobs reads the Jobs namespace's
`list` rows marked `is_default: false`. In both cases, a value without an
override follows the host configuration. Each override is validated by
`kickside.core.jobs.policy:validate`, which resolves the whole policy with the
candidate: durations are positive, the lease timeout is a whole number of
seconds and at least 1s, and the heartbeat is strictly shorter. Edits that move
both lease values may need the heartbeat lowered before the timeout.

Without Settings, Jobs runs on its registry and host policy.

The singleton pool owner subscribes to Settings change notifications before its
first policy read. Each notification, registry commit and startup re-resolves the
policy from the current overrides and applies it through the existing
wake/idle/registry loop: there is no policy timer, revision table or polling. A
failed read or resolution leaves the owner and its busy workers on the last good
policy and retries on the owner's existing retry deadline. A smaller pool stops
assigning surplus slots, lets busy slots finish, then retires them. An in-place
upgrade hands the live slots, their assignments and the last good policy to the
new code.

Out-of-pool claim and recovery entry points resolve
the same committed policy through `kickside.core.jobs.policy:settings_overrides`,
which reads Settings under its own policy, so callers need no Settings access.
Fixed registry reads (`config.policy`) never include overrides.

Every claim entry point persists its execution snapshot in `kickside_job.lease_policy`
and passes it with the assignment. Dispatch, heartbeats, completion, retries,
cancellation fences and reclaim preserve that snapshot after database reloads;
live edits cannot shorten a running execution's renewal or termination window.
Migration 24 leaves pre-upgrade running rows with NULL `lease_policy`. Those jobs
started before live policy existed, so the shared execution-policy reader
resolves NULL to the registry/host policy on every execution path. It never
guesses timing from heartbeat/deadline timestamps or adopts later overrides.
New executions use the new lease pair and execution ceiling. First claims
resolve unspecified attempt limits. Retry delays travel with the claim and apply when
that execution fails. Job-specific attempt/execution limits retain precedence.
