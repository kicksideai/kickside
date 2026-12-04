# kickside/core

Durable threads, events, projections, retention, and lifecycle cleanup.

This module installs independently into a [KickSide](https://kickside.ai) host.

## Quick start

In **System → Modules**, select the package from the Wippy Hub and review its
requirements. For CLI dependency setup, run from the host application directory:

```sh
wippy add kickside/core
wippy install
```

Apply host bindings and migrations through the application install plan.
Review the manifest and registry requirements before enabling the module.
Host resources and security groups bind through the install plan.


## Requirements

For repository validation, use the Wippy release pinned in
[CI](https://github.com/kicksideai/kickside/blob/main/.github/workflows/ci.yml). Use current Hub dependencies
for the contracts declared by the module.
The standalone harness uses SQLite and declares a PostgreSQL test profile.
Development uses Make and the Wippy CLI.

## Development

From this module directory:

```sh
make lockrefresh
make lint
make test
(cd test && wippy test --profile postgres --set vars.pg_database=kickside_readme_test)
```

Create a dedicated PostgreSQL database before the profile run and drop it
afterward. Set the `pg_host`, `pg_port`, `pg_username`, and `pg_password`
variables in the harness configuration for your test server.

## Use

Declare a kind’s exact input/output events and append them through the Threads contract. Projection workers materialize committed facts and advance only after their writes commit. Realtime wakes readers to refetch; it does not replace the stored event or read model.

A component kind declares lifecycle projections with `meta.projections[].on: lifecycle`. Workers receive committed `kickside.component.events:created`, `updated`, and `deleted` events under the framework system identity. The cursor persists across updates and deletion. Use `on: child.lifecycle` to observe children; omit `on` to use the primary thread.

An authorized Threads caller can pass `ensure = true` to `register_projection`
when updating a projection's declaration. With `reset` omitted, an existing
cursor keeps its status, checkpoint, folded state and execution identity. A
changed declaration applies to all cursors at that projection address and
advances their generations. Repeating the same declaration preserves those
generations. Call `resume_projection` when the owner wants a paused cursor to
run again. Ordinary explicit registration resumes the addressed cursor.

### Registered filtered publication

A public process worker can opt into shared-database publication for registered
projections that prefetch a filtered range and name multiple destination
components in their stored worker configuration.

```yaml
meta:
  type: projection.worker
  registered_checkpoint:
    writer_ref: proc://vendor.projection:publish
    target_db_config: vendor.projection:db_config
    destinations_key: target_ids
```

The same package owns the declared private process and its database config
entry. Set `private`, `checkpointed_apply`, `filtered_checkpoint` and
`registered_checkpoint_writer` to `true` under the private process's `meta`.
The process inherits the registered actor's execution frame. When the target
config's `meta.db_id` names the shared Core and Jobs database resource, the
private process handles configurations with 2 to 32 distinct destination
components. Other configurations use the ordinary process.

An explicit registration records the calling principal for this path. Existing
registrations can opt in through explicit registration at their current
position. An `ensure` call retains an existing execution identity.

The private process receives `input.checkpoint`, with the fold body on
`input.projection.body`. Supply the body to the checkpoint cursor before calling
`kickside.core.projections:apply.checkpoint` with the ordered event IDs and
sequences for the committed prefix. Its in-process write callback receives the
shared transaction. Core checks the registered declaration, source binding,
destination WRITE, exact inputs, lease and reset before committing the callback,
fold, output events and cursor together.

## Reference

- [Module reference](src/README.md)

### Contracts

| Definition | Methods |
| --- | --- |
| [`kickside.core:source_delete_fence`](src/_index.yaml) | `fence` |
| [`kickside.core:read_models`](src/registry/read_models/_index.yaml) | `get` |
| [`kickside.core:threads`](src/registry/thread_contract/_index.yaml) | `create`, `ensure_thread`, `emit`, `purge`, `find`, `get_subject_version`, `upsert`, `update`, `delete`, `list`, `list_events`, `prune_boundary`, `retire_subjects`, `find_event_by_external`, `append_events`, `append_event`, `list_children`, `list_edges`, `list_classes`, `register_projection`, `list_projections`, `get_projection_cursor`, `catch_up_projection`, `get_projection_position`, `catch_up_projection_position`, `pause_projection`, `resume_projection`, `remove_projection` |

Each Lua Threads `append_events` write and `append_event` accepts an optional
`expect`. When passing `writes` to `append_events`, put `expect` inside each
guarded write. A top-level `expect` with `writes` returns INVALID. A write
guarded by a subject version can also check up to 64
additional subjects in the same thread.

```lua
expect = {
    subject = item_subject,
    version = item_version,
    also = {
        { subject = "schema", version = schema_version },
        { subject = parent_subject, version = parent_version },
    },
}
```

`also` accepts a single `{ subject, version }` object or an array of 1–64
of those objects. It requires a primary subject/version pair. All subjects in
the expectation must be distinct, use 1–256 UTF-8 bytes, and contain no ASCII
control characters. All versions must be non-negative integers.
An absent subject reads as zero. Under the append transaction's thread lock,
Core checks any supplied `head` first and reads all expected subject versions
in one query. It checks the primary version first, then each additional version
in array order, and reports the first mismatch. A version
mismatch returns CONFLICT with `reason = "version_mismatch"` and, for callers
with event-read access, the failing `subject`, current `version`, and
`expected` version. A failed expectation rolls back the entire append
transaction. A fully duplicate retry identified by event IDs or external
identities returns its original event receipts even after a guarded version
advances, subject to event-read access.

Use `get_subject_version({thread_id, subject})` to obtain an exact subject's
integer version for an append expectation. An unseen subject returns zero.
The caller needs live component WRITE and `threads.subject_version.read` on
the stored thread class.

Use `get_projection_position` to observe committed progress without waking a
worker. It requires live component READ and `threads.projection_position.read`
on the stored thread class. Use `catch_up_projection_position` to acknowledge
a committed sequence. It requires live component WRITE or ADMIN and
`threads.projection_position.wake` on the stored thread class. Both methods take
`thread_id`, `kind`, and optional `projection_key` and `cursor_key`. Blank or
omitted keys select `default`. Both return `{id, generation, last_seq, status}`.
Catch-up accepts `target_seq`, `deadline` and `max_ticks`. An omitted target uses
the sampled thread head. Success means the cursor covers the target before the
caller deadline, which also bounds PostgreSQL lock waits when requesting a wake.
A catch-up that needs to wake the worker checks access after
acquiring the job lock. Both catch-up entries carry their own permissions to
register a waiter and notify the worker pool.

### Host requirements

Bind these exact requirement IDs through the module’s dependency declaration
or Hub plan. Existing explicit bindings take precedence over defaults.

| Requirement | Declared default |
| --- | --- |
| [`kickside.core:target_db`](src/_index.yaml) | Host supplies the value |
| [`kickside.core.lifecycle:process_host`](src/lifecycle/_index.yaml) | Host supplies the value |
| [`kickside.core.lifecycle:user_lifecycle_grant`](src/lifecycle/_index.yaml) | Host supplies the value |
| [`kickside.core.lifecycle:admin_lifecycle_grant`](src/lifecycle/_index.yaml) | Host supplies the value |
| [`kickside.core.projections:api_router`](src/projections/_index.yaml) | Host supplies the value |
| [`kickside.core.retention:process_host`](src/retention/_index.yaml) | Host supplies the value |
| [`kickside.core.retention:user_security_scope`](src/retention/_index.yaml) | `kickside.security.groups:members` |
| [`kickside.core.retention:api_router`](src/retention/_index.yaml) | Host supplies the value |
| [`kickside.core.security:user_security_scope`](src/security/module_access/_index.yaml) | `kickside.security.groups:members` |
| [`kickside.core.threads:user_security_scope`](src/threads/_index.yaml) | `kickside.security.groups:members` |
| [`kickside.core.threads:process_host`](src/threads/_index.yaml) | Host supplies the value |
| [`kickside.core.threads:api_router`](src/threads/_index.yaml) | Host supplies the value |

## Links

- [KickSide](https://kickside.ai)
- [Module authoring](https://github.com/kicksideai/docs/blob/main/building-modules/index.md)
- [Wippy documentation](https://wippy.ai)
- [Wippy Hub](https://hub.wippy.ai/kickside/core)

## SPEC: Thread declaration completion

Explicit completion of an existing thread (including a pending natural key)
requires component WRITE or framework maintenance authority before retention,
projection/cursor registration, Jobs creation, or public-marker mutation.
A READ-only refusal leaves all of that state unchanged. Caller-supplied arguments
cannot grant trusted audit authority. Output-authorized emits
and trusted audit writes retain their existing internal completion authority.
Known: a permission change during a request is not coordinated with completion;
normal authorization applies at each checked boundary.


## SPEC: Subject retirement

Subject versions survive event expiry and pruning. A live entity may outlast its
last retained event; age alone never retires a subject.

An entity owner calls `kickside.core:threads.retire_subjects({thread_id = id,
subjects = {"i:<purged-id>", "c:<purged-comment-id>"}})` only after permanently
purging and durably fencing those identities from future commands, retries,
queued work, imports, restores and ID reuse, including draining or rejecting
in-flight writers. Grant the calling owner function `threads.subjects.retire` on
its exact thread class; ordinary component WRITE does not authorize retirement.
Core authorizes the class under the thread row lock shared with append/teardown.

Each call accepts 1–100 distinct exact subject names (normal subject validation),
deletes by the existing `(thread_id, subject)` primary key in one transaction,
and returns `{thread_id, retired}` (the number actually deleted). The owner pages
its existing purge work, retries the same page after ambiguous completion, and
records completion before dropping its durable cleanup address. Missing subjects
are harmless; missing threads return NOT_FOUND and deleting threads CONFLICT.
There is no implicit continuation or Core background task. Events, thread head,
prune boundary, projections and wake state do not change.

A retired subject reads as zero. Positive stale expectations fail in Core; stale
zero expectations and unguarded writes are excluded by the owner's permanent
identity fence. The API cannot validate another module's entity lifecycle.
Reusable IDs must keep their subject rows or adopt a fresh nonreusable subject
per incarnation and fence the old incarnation. Retained duplicate events still
return their original identity/version without a new write.

## License

[KickSide Community License 1.0](LICENSE). Vendored dependencies retain their own licenses.

The lifecycle reaper advances in report order. While owned components still
have live delete jobs, the reaper rearms its existing slot and holds the
cursor. A committed principal-cleanup page with more rows rearms immediately.
A dead or missing assigned child job leaves the cursor in place and reports the
component and job diagnostic.

## Review retained lifecycle custody before upgrading

From the host's authenticated API router, an instance operator can request one
read-only page at a time. The installed component policy checks
`component.custody.inspect` on the components resource. The standard instance
administrator role has this capability. Component sharing grants, including
ADMIN, do not authorize instance inspection. Keep this capability within the
instance operator role. Component, credential, delegated and subtree-confined
frames are refused. In a shared instance the report queue spans all accounts.

| Request | Result |
| --- | --- |
| `GET /lifecycle/custody-inventory?view=components&impl_id=…&limit=50` | Unresolved physical rows for one exact implementation ID. Each item contains a component ID, `incarnation_known` and the incarnation when recorded. |
| `GET /lifecycle/custody-inventory?view=reports&limit=50` | Pending legacy or malformed lifecycle reports from the reaper's durable checkpoint through the first page's event head. Each item contains a sequence, type and reason. Old reports have no reliable implementation or tenant attribution. |

Use the same view and implementation and URL-encode the returned `cursor` on
the next request. The limit is 1–100 physical rows or event positions. An empty
`items` with a cursor means the inspected window contained no matching records.
When the cursor is absent, check the report state and cursor status. `observed`
with an active cursor describes retained events through `through_seq`.
`pruned_history` means part of the pending range was already removed.
`source_gap`, an unavailable thread or cursor, an unexpected worker, or an
invalid position means the observed history is incomplete. A paused or invalid
cursor requires review even when the returned page is empty. On `restart`,
discard the report traversal and start at the current checkpoint.

Keep the existing lifecycle behavior installed during review. Record the
implementation, component ID and observed incarnation in the instance's
restricted upgrade record. For an unqualified report, record its sequence and
reason and seek the deletion-time record from the responsible module. Ask the
module or account custodian for independent registration or deletion evidence
that binds the exact physical object and the typed principal or parent. A
current ACL, matching UUID, public owner field or later login cannot establish
historical custody. If the incarnation or evidence is missing, record the
outstanding case and keep destructive activation on hold. Privileged review can
document that a future **new custody decision** is needed. Such a decision
requires explicit authority, a recorded disposition and a fresh check of the
same physical object when applied.

Component pages observe live rows. A component may disappear or be recreated
during traversal, and more reports can arrive after the captured head. An
empty traversal provides an observation for this review. Upgrade activation
requires a separate, atomic check when the upgrade is applied.
