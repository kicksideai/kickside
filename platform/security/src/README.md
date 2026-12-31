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
  **owns** the DB → `security.scope` projection. Boot-reconciles and listens for
  admin write notifications,
  idempotently. It retains legacy group-set bindings during staged consumer upgrades and runs under
  a dedicated trust group because `wippy.security:process` denies registry writes.
- `kickside.security.api` — `scope_catalog` (read model) plus the admin endpoints
  for scopes, policies, and roles.
- `kickside.security.runtime` — public live group-selection boundary.
- `kickside.security.projection` — Security-owned routing keys and derived entries.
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

`GET /security/projection` resolves the caller's native groups and live selected
policy IDs through the same resolver and scope constructor as Users. `current`
reports whether that authority is available without writing registry entries or
registering a legacy group set. `scope_name` keeps the stable group-set identifier;
readiness does not require a materialized union scope. Resolution errors propagate
through the API error response.

Custom-scope writes persist the DB selection. The
projection service updates their `security.scope` catalog entries on reconcile.

Session minting unions native policies from every built-in membership with the
source IDs selected by the user's custom scopes, then creates one native scope.
It creates no per-login union-group entries. Native compatibility bindings
remain projected for existing application calls to `security.named_scope`. The
scope catalog continues to merge DB selections, role descriptors, and built-in groups.

Access is plain role-based access. A person holds groups (roles); a group is a
list of allow permissions (policy IDs), composed from other groups where a
`kickside.security.group_composition` declares it. Custom roles and the
permissions an administrator adds to a built-in role are stored rows of policy
IDs. The resolver turns a person's groups into policy IDs at request time from
registry declarations (compositions, authored `security.scope` entries, the
policies naming each group) and the stored rows that target the visited groups,
read in one query. It returns no groups: native group policies are always
inlined, so generated entries never contribute authority. A change to a role
applies on the next request, and existing tokens and sign-ins stay valid. A group
that no declaration or enabled row feeds is not found. Groups the caller names in
`assigned` are a person's stored roles: one that is deleted or disabled grants
nothing and is listed in the answer's `unavailable`. Without `assigned`, every group
must have a declaration, a policy or an enabled row of its own. A disabled role gives
no rights: a custom role stands on its enabled stored row, and a policy, delegation or
composition that names the role gives its rights again when the role is enabled. The role catalog reads role permissions through the same resolver;
`base_policies` comes from the resolver without the rows that add permissions to that role itself.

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

Changes to a custom scope or a module's policies end no token and no sign-in; Users
decides what a changed role assignment does to them. A changeset that adds, narrows or removes module policies carries
its scope operations in the same registry version. The explicit
session-invalidation API retains its `allow_only` coverage contract for native
groups.

During staged upgrades, the existing
`kickside.security.binding:materialize_group_set` entry point, group-set table,
and registered bindings remain supported. Older Users versions continue to
receive a stable scope containing the union of all their memberships. The
projector retains binding identities for these registered
sets. New resolver callers do not register union groups. Native bindings for
composed application scopes and custom scopes remain available through
`security.named_scope`; the resolver reads their source IDs instead of
using the generated copies as its authorization input. This rollout contains no
retirement migration. Removing the old API/table or native bindings requires a
separate compatibility decision.

## Requirements

- `target_db` — required database backing `kickside_security_scopes`.
- `process_host` — required host for the projection service.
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

The projector uses the existing `delegation_fencer` requirement, which defaults
to `kickside.users.persist:delegation_fencer`. Hosts can bind another membership
owner. When a custom scope is deleted, the same reconciliation request
passes its exact ID in `deleted_group_ids` so the membership owner can remove
the corresponding rows. Disabling a custom scope or
deleting an overlay preserves memberships of the underlying role.
Existing `sessions_invalidator` bindings retain session and account
revocation. Execution identity resolves current source IDs and captures those
IDs in new authority snapshots; existing snapshots remain issuance audit data.

## Runtime compatibility

The live source-policy API is qualified on released Runtime 0.3.54a or newer.
Use that Runtime before switching Users to selected-policy authority. The
retained materialization entry point supports staged Users upgrades.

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
