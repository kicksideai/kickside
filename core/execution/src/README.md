# kickside/execution

Execution identity: the principal codec, actor keys, delegation encoding and the live
capture/resolve/bind/run_as path; and the execution trace context (`kickside.execution:trace`): the
canonical trace_context vocabulary, its row codec and the opaque correlation token. It uses the
shared text normalization in `kickside/contract`.

Requests authenticated with an MCP credential check current status and optional
provider authority epochs through the Users-owned `kickside.contract:scope_resolver`.
MCP records the issuing native policy ids and security groups with a new credential.
Each request runs with the policies its account holds then, together with MCP's
control-plane denies. Component subtree restrictions and dispatcher tool ceilings only
narrow authority. Access added to a policy or role reaches the credential on its next
request, within the credential's own tools and restrictions; access that is taken away
stops on the next request and returns with the policy or role. A credential ends only
through revocation, expiry, or the end of its account's authority epoch.

`execution_identity.capture_authority(identity)` checks canonical admission and the
ambient issuing actor, then returns `{policy_ids, groups, epochs?}`. The durable
credential provider stores this protected snapshot and returns it through credential
restrictions. Required epoch omission or mismatch refuses admission. Resolver
providers may expose optional `authority_epochs` and `initial_authority_epochs`
maps of provider keys to nonnegative generations. Providers without the capability
retain their existing behavior. Legacy credentials without snapshots bind to the
initial epochs; unavailable historical issuing policies cannot be reconstructed.

Users owns the durable generations and advances them in password/status mutation and
deletion transactions. Changes to a person's roles and to the policies of a role or
module leave them unchanged.
Deletion retains generation tombstones. Normal logout-all remains independent of
durable MCP credentials. Resolution of a workload or of a credential with an authority
snapshot passes the optional `authority_only` hint. In a deferred resolution of a bot
principal, Users then leaves the signed-in baseline role out. Status, memberships and
policies are resolved live with and without it.
No runtime-private session record is rewritten.

`execution_identity.authorize(identity, opts)` validates a declared principal through
that same Users resolver and applies live credential/link restrictions. It returns
the principal and authoritative metadata without creating an actor or scope.
Declaration ACL checks use this method. `resolve` authorizes through it and then
checks actor-create permission before constructing the execution frame. Options
retain the existing execution-root and trusted deferred-owner admission.

Call `execution_identity.capture_workload` when admitting work that will run
after the request ends. For MCP requests, the dispatcher supplies the admitted
component scope. The saved identity carries the principal, authorizer, execution
root, any external link and the admitted scope. Workers can then authorize the
recorded principal without looking up the setup key. A later owner or link
revocation still takes effect. Ordinary interactive calls using the bearer
continue to validate it.

The stored payload of a session token stays as login minted it. Each request resolves the
person's current memberships and policies through Users, and declared-principal
authorization uses the same live lookup.

## SPEC: Framework maintenance actors

`execution_identity.is_maintenance_key` is the single exact membership classifier
for both current actors and persisted owner/grant keys. Each owning module adds
one `registry.entry` per framework actor with
`meta.type: kickside.execution.maintenance_actor` and the exact `meta.actor_id`.
Only administrator-installed registry declarations contribute; ordinary actor
creation declarations, actor metadata, and component-instance metadata do not.
The actor ID must use the `system:` namespace and contain only letters, digits,
underscores, dots or hyphens after the colon. Membership compares raw IDs without
trimming or other normalization; the prefix alone grants nothing.

Execution's trusted reader explicitly binds its own registry-read scope,
independently of the caller's registry visibility, including explicit denials. It caches the validated exact set per registry
version, replacing it after install, update or uninstall; removed declarations
also cease recognizing persisted owner/grant keys. Only the owner-scope read populates the cache; a direct visibility-restricted
read cannot contaminate it. Read or declaration failures remain visible errors,
never an empty-set cache. Execution carries no inventory
of other modules' actors. Hosts reserve declared actor creation to trusted
framework code; declarations grant no actor-minting, delegation, registry, or
other native capability. Separate capability checks remain required.

Existing owners, grants and thread owners whose declarations remain installed
keep their classification without migration. Unlisted keys (including `system:knowledge.injection`) receive ordinary
caller checks, remain visible in grant enumeration and count in last-admin checks.
They still cannot encode a selectable v2 principal, whose ID cannot contain colons.
Remove obsolete injection grants through authorized sharing operations; recover
legacy work only by verifying its owner and refreshing its protected identity
through supported identity/convergence operations. Quarantine unverifiable stored
execution rows; never clear their identity to obtain framework execution.
