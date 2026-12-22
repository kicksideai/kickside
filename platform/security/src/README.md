# KickSide Security

The admin surface for app-owned **roles**, **scopes**, and **policy composition**.

- A **policy** (`security.policy`) is a grant declared by its owning package. A
  policy tagged `meta.private = true` is internal and is never offered when
  composing a scope; only **public** policies are selectable.
- A **scope** is a set of source policy IDs. Built-in groups resolve through
  `security.named_scope`; custom scopes are admin-authored rows in
  `kickside_security_scopes`. Their `security.scope` registry entries are catalog
  descriptors, not native runtime scope handlers.
- A **role** is a named membership used by the scope catalog and Users.

Internal/system scopes (e.g. `app.security:ingress`) and private policies are
hidden from the admin UI.

## Slice layout

Hexagonal layers under the `kickside.security` prefix; children import the root,
never the reverse:

- `kickside.security` — shared vocabulary (`consts`, `types`), the requirement
  interface (`api_router`, `ui_server`, `target_db`, `process_host`), the DB
  resolver (`db_config`), and the UI mount.
- `kickside.security.persist` — `scope_store`: DB CRUD for custom scopes
  (`kickside_security_scopes`). The only layer that touches SQL.
- `kickside.security.service` — `scope_projection.service`: the supervised process that
  keeps the generated role entries up to date (see "Entries for published
  modules"). It runs under a dedicated trust group because `wippy.security:process`
  denies registry writes. `clear_deleted_scope` removes a deleted custom role's
  assignments.
- `kickside.security.api` — `scope_catalog` (read model) plus the admin endpoints
  for scopes, policies, and roles.
- `kickside.security.runtime` — public live group-selection boundary.
- `kickside.security.migrations` — schema.

## API (admin-only; firewalled `api_router`)

| Method | Path | Purpose |
|---|---|---|
| GET | `/security/scopes` | Scope/role catalog (`?id=<scope-id>` filters by role. `?view=permissions` shows assignable permissions for default roles and preserves saved custom and extension selections. `?include_internal=true` includes internal scopes). `?include_unavailable=true` includes retired selections on stored roles and extensions with their `id` and `available=false`. |
| POST | `/security/scopes` | create/update a custom scope |
| DELETE | `/security/scopes?slug=` | remove a custom scope |
| GET | `/security/policies` | Policy inventory (`?include_private=true` includes private entries). `?assignable=true` lists named module access, module management, and tool access grants available in the role editor. A declaration can exclude infrastructure grants with `meta.assignable: false`. |
| GET | `/security/projection` | current scope resolution status |

For an extended role, `GET /security/scopes` returns its original grants in
`base_policies` and its saved selections in `overlay_policies`. `policies`
continues to describe the role’s effective grants.

`GET /security/projection` resolves the caller's groups through the same
resolver and scope constructor as Users. `current` reports whether that
authority is available. `scope_name` keeps the stable group-set identifier.
Resolution errors propagate through the API error response.

A custom-scope save writes its row and nothing else; the next request resolves
the role from it. A delete removes the row, then the role's assignments, so no
person keeps a group that no longer resolves. The cleanup also runs on a
repeated delete, so a retry finishes an interrupted one.

Session minting unions native policies from every built-in membership with the
source IDs selected by the user's custom scopes, then creates one native scope.
It creates no per-login union-group entries. The scope catalog merges DB
selections, role descriptors, and built-in groups.

Access is plain role-based access. A person holds groups (roles); a group is a
list of allow permissions (policy IDs), composed from other groups where a
`kickside.security.group_composition` declares it. Custom roles and the
permissions an administrator adds to a built-in role are stored rows of policy
IDs. The resolver turns a person's groups into policy IDs at request time from
registry declarations (compositions, authored `security.scope` entries, the
policies naming each group) and the stored rows that target the visited groups,
read in one query. It returns no groups: native group policies are always
inlined, so generated entries never contribute authority. A change to a role
applies on the next request. A group that no declaration or enabled row feeds is
not found. The role catalog reads role permissions through the same resolver;
`base_policies` comes from the resolver without the rows that add permissions to that role itself.

### Entries for published modules

Published modules read roles through the runtime's policy group index, which
only registry entries feed: Mail up to 0.1.9 (composed groups on its functions),
Work up to 0.1.73 (`security.named_scope`), Users 0.2.8 (`materialize_group_set`),
saved dataflow runs (binding ids) and Keeper's role picker. For them the service
writes one `kickside.security.scopes.bindings:<hex policy id>` per granted policy
and one `kickside.security.scopes.metadata:<hex group id>` per role, from the same
declarations and rows the resolver reads. It runs a pass at boot and after registry
commits. A role or delegation write runs its own pass and then answers; it needs
no running service. When another registry commit comes first, the write still
answers and the pass after that commit includes it. A Keeper install carries the
entries in its own registry version. A write keeps its answer when its pass fails
and tells the service, which repeats the pass. The service ends with an error when
a pass fails; the supervisor shows it as failed and starts it again until a pass
succeeds. No current module decides
access from these entries. They go when no published version reads them.

Users calls `kickside.security.runtime:resolve_groups`. This Security-owned
function carries its own configured database and registry authority. Users
neither imports Security persistence nor takes its private DB policy, so the
modules can use different databases. The resolver reads the rows of all visited groups in
one query, checking target and enabled state before using each row. Internal reads use only Security's database and registry policies;
the caller's inspection denials remain on its own execution scope. Calling the
internal reader directly grants no additional authority.
Memberships without DB selections require no SQL query. Native token
validation unions these source IDs with current native group policies and applies the credential ceiling. Existing stored sessions use the
same live lookup and keep their bearer tokens.

A removed membership ends the person's sessions and delegations; an added
membership applies on the next request. Groups carry no denies. An internal
role (role descriptor `internal`, a restricted `security.scope`, a policy with
`meta.internal`, a custom role with `internal`) or an unknown group cannot be
assigned to a person. The separate explicit session-invalidation API retains its
`allow_only` coverage contract for native groups.

## Requirements

- `target_db` — required database backing `kickside_security_scopes`.
- `process_host` — required host for the scope service.
- `api_router` — required firewalled router for the endpoints.
- `ui_server` — required HTTP server for the UI bundle.

## Generated execution delegation

The native writer shares Execution's canonical policy IDs/resources and the existing
native group evaluator. A save requires an active ordinary user, named by its
canonical user ID through `kickside.contract:directory`, and an existing
component root (or `*`). Component checks existence in its own configured database
and returns only a boolean. Security administration and per-policy native registry-write
authority are both required. POST/DELETE `/security/delegations` accept a
principal, root and explicit operator groups; GET returns safe provenance. A failed
request returns its error and the same request can be sent again. Revocation retains policy IDs and composed references without granting
native authority. Revocation remains available when a target/root disappears or
the directory is unavailable. Existing scopes and unmanaged declarations keep their behavior.

The custom role delete cleanup uses the existing `delegation_fencer`
requirement, which defaults to `kickside.users.persist:delegation_fencer`.
Hosts can bind another operation. It passes the deleted role's exact ID in
`deleted_group_ids` so the membership owner can remove the corresponding rows.
Disabling a custom scope or deleting an overlay preserves memberships of the
underlying role.
Existing `sessions_invalidator` bindings retain session and account
revocation. Execution identity resolves current source IDs and captures those
IDs in new authority snapshots; existing snapshots remain issuance audit data.

## Runtime compatibility

The live source-policy API is qualified on released Runtime 0.3.54a or newer.
Users 0.2.9 or newer resolves sessions through `resolve_groups`; Users 0.2.8
registers a group set through `materialize_group_set`. Security, Users, Mail and
Work can be updated alone and in any order.

## Jobs operator health

`GET /jobs/health` on the existing `kickside.security:api_router` returns
`{success: true, health: ...}` with the unchanged result of `jobs.health()`.
Security already loads Jobs through Component; its operator HTTP surface exposes
this instance diagnostic without adding HTTP requirements to Jobs consumers.

This is instance-wide operator data, not tenant-administrator data. It includes
worker identities, heartbeat timestamps, job IDs and database-wide counts across
owners. It excludes job payloads and stored error text. The router must enforce
authentication and `endpoint_firewall`. Like the other Security admin endpoints,
the handler requires `access` on its own endpoint,
`kickside.security.api:jobs_health.endpoint`. Member allowlists do not grant this
permission. Existing wildcard instance-operator policies authorize it; permission
to list security scopes alone does not. There is no new group requirement.

A failed health read returns HTTP 500 with a stable public error,
`Jobs health is unavailable`, without internal diagnostics. The server logs the
underlying error.
