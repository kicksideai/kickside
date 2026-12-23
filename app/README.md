# kickside/kickside

KickSide is a modular application platform for building AI-enabled business
systems. It combines identity and access, durable data and workflows, agents,
knowledge, integrations, automation, and module-owned user interfaces in one
registry-driven host. The core works without an AI provider; install CRM,
knowledge bases, visual workflows, research, connectors, and reusable business
Blocks only when the workspace needs them.

## Quick start

Run from an empty directory. No checkout, no build, no configuration:

```sh
mkdir kickside && cd kickside
wippy run kickside/kickside -c --profile quickstart
```

The console prints:

```text
KickSide is ready: open http://localhost:8085/setup to create the administrator account
```

Open <http://localhost:8085> on the same machine and create the administrator
account. The workspace opens and offers a checklist: name the workspace, add a
logo, connect an AI model, install modules and connect an external agent. Every
item is optional. The checklist is offered at each sign-in until you finish or
skip it, which removes setup from the workspace.

`quickstart` is an explicit local-evaluation profile, not the default profile.
It serves only on `127.0.0.1`, so only a browser on this machine can reach the
fresh instance. The base configuration uses SQLite for application data and
durable SQLite registry history; `quickstart` additionally selects the local
address. No fixed administrator credentials exist.

When the server is reachable from other machines (another bind address, a
container port mapping, a proxy, or a non-loopback `PUBLIC_API_URL`), the
browser form is not offered; the console and `/setup` say so. Start such an
instance with an administrator email and password
(`KICKSIDE_USERS_DEFAULT_ADMIN_EMAIL` / `KICKSIDE_USERS_DEFAULT_ADMIN_PASSWORD`,
or the quickstart variables):

```sh
wippy run kickside/kickside -c --profile quickstart \
  --set vars.quickstart_admin_email=you@example.com \
  --set vars.quickstart_admin_password="<your-password>"
```

To use another port:

```sh
wippy run kickside/kickside -c --profile quickstart \
  --set vars.local_port=9090 \
  --set vars.local_public_api_url=http://localhost:9090
```

## Restart an Existing Instance

The first command above resolves the published application and creates
`wippy.lock`. After that, restart from the same directory using the lock:

```sh
wippy run -c --profile quickstart
```

This does not resolve new package versions. Use the module command for initial
installation and the update controls when you intentionally want to change the
locked application graph.

## Update an installation

Use **System → Modules → Update all**, review and apply the plan, then restart
from the same directory. Module migrations update existing data. Keep the lock,
databases, uploads, and encryption key together; updates do not require manual
data conversion.

## Cluster Mode (Multi-Ingress)

Run multiple KickSide ingress nodes behind any standard HTTP + WebSocket load
balancer using the built-in `cluster` profile. Every node connects to the same
PostgreSQL database, shares `ENCRYPTION_KEY` and `PUBLIC_API_URL`, and joins
the Wippy cluster mesh (gossip + internode Ed25519 + Raft):

```sh
export ENCRYPTION_KEY="<shared-64-hex-key>"
export KICKSIDE_PG_HOST="pg.internal"
export KICKSIDE_PG_DATABASE="kickside"
export KICKSIDE_PG_USERNAME="kickside"
export KICKSIDE_PG_PASSWORD="<pg-password>"

wippy run kickside/kickside --profile cluster \
  --set vars.cluster_node_name=node-1 \
  --set vars.cluster_advertise_addr=10.0.0.1 \
  --set vars.cluster_peers=10.0.0.1:7946,10.0.0.2:7946,10.0.0.3:7946 \
  --set vars.cluster_secret_key="$CLUSTER_GOSSIP_SECRET" \
  --set vars.cluster_identity_key="$NODE1_ED25519_SEED" \
  --set cluster.internode.trusted_peer_keys.node-1="$NODE1_ED25519_PUB" \
  --set cluster.internode.trusted_peer_keys.node-2="$NODE2_ED25519_PUB" \
  --set cluster.internode.trusted_peer_keys.node-3="$NODE3_ED25519_PUB" \
  --set vars.local_public_api_url=https://kickside.example.com \
  --set vars.uploads_dir=/mnt/shared/kickside-uploads
```

Key requirements for multi-node deployments:

- **Shared PostgreSQL:** Set `KICKSIDE_PG_HOST`, `KICKSIDE_PG_DATABASE`,
  `KICKSIDE_PG_USERNAME`, and `KICKSIDE_PG_PASSWORD` (or `vars.postgres_*`).
- **Shared secrets & URL:** All nodes must share the same `ENCRYPTION_KEY`,
  `vars.local_public_api_url`, and 32-byte base64 `vars.cluster_secret_key` (or
  `vars.cluster_secret_file`).
- **Per-node identity & local state:** Give each node a unique
  `vars.cluster_node_name`, Ed25519 `vars.cluster_identity_key` (or
  `vars.cluster_identity_key_file`), and local `vars.instance_data_dir` /
  `vars.cluster_raft_data_dir`. Pin every node's public key under
  `cluster.internode.trusted_peer_keys.<node_name>`.
- **Shared uploads storage:** Point `vars.uploads_dir` at a shared filesystem
  (NFS/EFS) or override `app:uploads` with an S3/object-storage adapter so
  uploads written on one ingress node are readable from every node.
- **Load balancer:** Standard round-robin HTTP + WebSocket proxy works out of
  the box (sticky sessions are optional, not required).

## Where Your Data Lives

Everything is stored under `./.wippy/` in the directory you ran from — that
directory IS your instance:

- `./.wippy/app.db` — application data (SQLite by default).
- `./.wippy/.env` — the auto-generated `ENCRYPTION_KEY` (created on first boot when you
  do not supply one). Tokens are signed with it; keep it stable for the life of
  the instance.

Registry history is durable SQLite at `./.wippy/registry.db` by default.
The `postgres` profile selects PostgreSQL history instead. Preserve the
deployment lock, configuration, and registry history with the application data.

Keep the directory to keep the instance. Delete the directory for a clean
install. Never edit the files under `./.wippy/` by hand.

## Production Configuration

For deployment-managed environments, supply credentials and the key through the
environment instead of browser setup:

```sh
export ENCRYPTION_KEY="<64-hex-character-key>"          # openssl rand -hex 32
export KICKSIDE_USERS_DEFAULT_ADMIN_EMAIL=admin@example.com
export KICKSIDE_USERS_DEFAULT_ADMIN_PASSWORD="<initial-admin-password>"
wippy run kickside/kickside -c   # first boot
wippy run -c                     # later boots from the same directory
```

Bootstrap credentials are read only on the first boot of a fresh database.
`PUBLIC_API_URL` must match the address users reach the app on — set it in the
environment or via the `local` profile vars when running behind a proxy.

A deploying platform can also set these optional variables:

- `KICKSIDE_INSTALL_MODULES`: comma-separated Hub modules (`org/name`, at most
  20) that the first boot installs. Administrators see the progress on the
  Modules page; a finished run is not repeated.
- `KICKSIDE_HANDOFF_SECRET`: shared secret for one-time sign-in links
  (`/login/handoff#token=...`, verified by `POST /api/public/user/handoff`).
  Empty disables handoff sign-in. A token with `"set_password": true` marks
  the account so that its next password change needs no current password.
  While the platform-generated password is in use, a handoff sign-in shows
  a "Set your password" form before the app opens.

## Postgres

The packed profiles work identically in a direct Hub run and in a source
checkout. Switch storage with the `postgres` profile:

```sh
wippy run kickside/kickside -c \
  --profile bootstrap_admin --profile local --profile postgres \
  --set vars.local_port=8085 \
  --set vars.local_public_api_url=https://app.example.com \
  --set vars.bootstrap_admin_email=admin@example.com \
  --set vars.bootstrap_admin_password="<initial-admin-password>" \
  --set vars.postgres_host=db.example.com \
  --set vars.postgres_port=5432 \
  --set vars.postgres_database=kickside \
  --set vars.postgres_username=kickside \
  --set vars.postgres_password="<database-password>" \
  --set vars.postgres_history_dsn="host=db.example.com port=5432 dbname=kickside user=kickside password=<database-password> sslmode=require" \
  --set vars.postgres_sslmode=require
```

The application connection uses `postgres_host`, `postgres_port`,
`postgres_database`, `postgres_username`, `postgres_password`, and
`postgres_sslmode`. Registry history requires its own libpq DSN in
`vars.postgres_history_dsn`; the profile does not derive it from those fields.
Use the same database or another database intended for registry history.
`vars.postgres_history_schema` defaults to `wippy_registry`.
Supply a correctly escaped libpq DSN when values contain special characters.
For a PostgreSQL server without TLS, set `vars.postgres_sslmode=disable` and
`sslmode=disable` in the history DSN. Preserve uploads and the encryption key.

For larger installs, apply `--profile postgres --profile postgres_large`
(bigger pool and lease limits) or `--profile postgres --profile postgres_enterprise`
(highest limits). These tuning profiles retain the PostgreSQL history DSN and schema settings.

## Start without the setup

`--profile bootstrap_admin` with `vars.bootstrap_admin_email` and
`vars.bootstrap_admin_password` starts the workspace with its administrator
already created. Setup (the account and workspace screens and the Finish setup
checklist) is skipped: the setup module is installed only while the workspace
waits for its first administrator, so it is absent and `/setup` goes to the
sign-in page. A person still sees the "Your first agent" dialog on their first
visit while they own no agent; that is first-visit onboarding for every user,
not part of setup.

## Silent logging

By default the application log is published to the event bus so agents can read
it through Keeper's log tools. Add `--profile silent` to a start that does not
need that, such as a test run. The log is then not published, so agents cannot
read it through Keeper's log tools in that start; console logging is unchanged.

## Modules in setup

The **Modules** item of the Finish setup checklist (also System -> Modules
later) offers cards that install packages resolved against the live Hub catalog
at install time. **Connect your AI tool** (the MCP server) is preselected. The
other cards are **Read and search documents**, **Track team work**, **Automate
repeat work**, **Investigate with sources**, **Manage customers and prospects**,
**Send email from workflows**, **Organize and plan a workspace**, **Visual
Workflows** and **Web search providers**. Knowledge, Memory, Agents, inbox and
automations, and Sign in with Google ship with the base install and are listed
as already included. The cards are declared in
`src/app/composition/_index.yaml`.

## Development

Run from `kickside/app`:

```sh
make build      # build frontend/applications/main into static/app/main
make dev        # Vite dev mode for the main app
make lint       # type-check the main app
make run        # build and run the app
```

Source development starts with `make refresh-deps`. Each module's README lists
its test targets.

## Frontend Boundary

The app package owns the host-rendered shell declared by `app.views:main`:

```yaml
kind: registry.entry
meta:
  type: view.page
  title: KickSide
  url: /app
  base_path: app/main
  entry_point: app.html
proxy:
  enabled: true
```

The main Vue app lives in `frontend/applications/main` and handles host-level
navigation, authentication shell, web component mounting, branding, and global
proxy bootstrap.

Feature surfaces are not added directly to this host app. Platform modules
declare their own web components through `view.component` plus `http.static`, and
the host mounts them by registry declaration.

## Static Assets

- `static/app/main` is generated by `make build` and embedded on publish.
- `static/login.html` and similar direct static files are outside the host app.
- Module UI bundles live with their modules under `platform/<module>/static`.

Do not edit generated bundles by hand. Change source, rebuild, and commit source
and generated static output together when the static output is part of the
published package.

## Documentation

Published documentation is one `registry.entry` per page with
`meta.type: wippy.documentation.page`; agents can discover pages directly by
that type or use `app:documentation` for list/read convenience.

- [KickSide Development Handbook](https://github.com/kicksideai/docs/blob/main/building-modules/index.md) -
  canonical vocabulary, architecture, Blocks, Flows, components, contracts,
  ports, events, frontend, testing, live development, and publishing guidance.
- [Discovery, Addressing, And Context](https://github.com/kicksideai/docs/blob/main/building-modules/discovery-addressing-and-context.md) -
  exact registry ids, typed search, components versus declarations, public
  tool/Block catalogs, and actor-safe invocation.
- [KickSide Module Template](https://github.com/kicksideai/module) -
  GitHub template with initialization, backend, API,
  migration, contract, port, web component, SQLite/Postgres harness, CI,
  and the development handbook.
- [Frontend Documentation](https://github.com/kicksideai/docs/blob/main/building-modules/frontend.md) -
  host and module-owned web component conventions.

## Requirements

For repository validation, use the Wippy release pinned in
[CI](https://github.com/kicksideai/kickside/blob/main/.github/workflows/ci.yml). Use current Hub dependencies
for the contracts declared by the module.
SQLite or PostgreSQL supplies application persistence. Frontend builds use
Node.js 22, npm, and Make.

## Reference

- [Module reference](src/app/README.md)

### Agent tools

Tool names link to their input/output schemas. Capabilities and the caller’s
resource access determine which tools are available.

| Tool | Selection and paging inputs |
| --- | --- |
| [`read_kickside_documentation`](src/app/registry/documentation/_index.yaml) | `page`, `limit`, `cursor` |


## License

[KickSide Community License 1.0](LICENSE).

[KickSide](https://kickside.ai) · [Module authoring](https://github.com/kicksideai/docs/blob/main/building-modules/index.md)
