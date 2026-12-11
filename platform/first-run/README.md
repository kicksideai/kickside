<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/first-run

Sets up a fresh KickSide instance from the browser, from the administrator
account to the workspace, then removes itself.

## Setup page

`/setup` is one full-screen page. Its steps are:

1. **Your account** on a local instance, or **Your password** for an owner who
   signs in through a hosted sign-in link with a generated password.
2. **Workspace**: the workspace name.
3. **Logo and layout**: the logo and the navigation layout.
4. **AI model**: connect a provider and choose a model for each capability.
5. **Modules**: capability bundles, a described need or a catalog search fill
   one review list; Keeper plans each module and the page installs the payload
   Keeper returns, then runs the module's required setup.
6. **External agent**: an administrator MCP token for an external AI client.
7. **Ready**: a summary and **Enter workspace**.

Every step after the account uses the administrator's session and the API that
owns the data: Settings, Models, Keeper and Hub; each owner's policies decide
access. Optional steps offer **Skip for now**, and **Finish later** opens the
workspace at any point. While first-run is installed, the workspace offers
**Finish setup** as a splash ordered before other splashes, shown to callers
who reach the recommendation endpoint; it opens the wizard in the same tab.

Progress derives from those owners' data and nothing else: the saved workspace
name, logo and layout (Appearance), a usable model (Models), the installed
modules (Keeper) and their pending required setup (Hub), and issued agent
tokens (Keeper). A reload or restart resumes on the first step those facts do
not cover. Skipping an optional step is remembered only in that browser.

Known limitation: Keeper's token listing does not yet say which tokens are
still active, so a revoked or expired token still completes the External agent
step. wippyai/keeper#191 adds that state; first-run reads it once released.

**Enter workspace** asks Keeper to uninstall `kickside/first-run` and confirms
with Keeper's inventory that it is gone, so a lost response still ends in the
right state. If the package remains, the page offers Retry. After removal no
first-run registry entry or server-side record remains; the skipped-step note
stays in that browser's storage, where nothing reads it any more.

## Who may continue

The account endpoint creates the administrator only while the instance has
none and only for a direct request from this machine: the setup server and
`PUBLIC_API_URL` are loopback, the peer address is loopback, no `Forwarded`,
`X-Forwarded-*`, `X-Real-IP`, `CF-Connecting-IP` or `Via` header is present,
the body is `application/json`, and `Host` and `Origin` name the loopback
origin of `PUBLIC_API_URL` exactly. Opening `/setup` through another loopback
name or port redirects to that origin first, because the application's session
lives there. The response signs the new administrator in: Users issues the
session in the same call that creates the account. When the account is created
but no session can be issued, the page says the account exists and offers
sign-in.
Users creates the account, its membership and the seal in one transaction.

After the account exists, setup continues for any caller the endpoint policies
admit: the recommendation endpoint's `setup_access` capability, which the
host's administrator authority covers. Errors use the contract module's HTTP
error envelope, with a stable `details.code`. On a sealed instance `/setup`
sends an anonymous visitor to sign in and resumes for a signed-in caller.

An instance reachable from other machines offers no account form. Start such an
instance with `KICKSIDE_USERS_DEFAULT_ADMIN_EMAIL` and
`KICKSIDE_USERS_DEFAULT_ADMIN_PASSWORD`, or restart a pending instance with a
loopback-only bind and a loopback `PUBLIC_API_URL`, open `/setup` on the host,
create the administrator, and restore the original network settings.

## Host bindings

| Requirement | Kind | Purpose |
| --- | --- | --- |
| `kickside.first-run:web_router` | `http.router` | Serves `GET /setup` and `POST /setup/account`. |
| `kickside.first-run:api_router` | `http.router` | Authenticated recommendation endpoint `<prefix>/first-run/recommendations`. |
| `kickside.first-run:ui_server` | `http.service` | Serves the page bundle at `/kickside-first-run`. |

The setup server whose bind address decides local setup is
`kickside.users:setup_server`. First-run needs the `kickside/users` release
with the first-administrator contract. The Models step loads
the `kickside-model-setup` element when Models is installed and offers Skip when
it is not; modules install through Keeper's Hub API. `PUBLIC_API_URL` is read from the application
environment by name. Boot never fails on first-run: without `PUBLIC_API_URL` it
prints how to configure it and the account form stays closed.

## Development

From this module directory:

```sh
make lockrefresh
make lint
make test
make test-postgres PG_DATABASE=kickside_test_first_run
make test-ui
make build-ui
```

The page is a Vue application under `ui/`, built into `static/`. The signed-in
wizard is a workspace page rendered in its own document, so it registers the
Tabler icon collection itself; the shell's registration does not reach that
realm. Each step mounts its owner's published element by tag (Appearance's
`kickside-appearance-branding`, Models' `kickside-model-setup`, Hub's
`kickside-onboard-modules`) and reads facts through the owners' HTTP APIs,
such as Models' `GET /models/readiness` and Hub's `GET /hub/required-setups`.
