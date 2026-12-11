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

Every step after the account uses the owner's session and the API that owns
the data: Appearance settings, Models, Keeper and the Hub catalog. Optional
steps offer **Skip for now**, and **Finish later** opens the workspace at any
point. While first-run is installed the workspace shows the owner a **Finish
setup** prompt (a `ui.prompt` contribution) that opens the wizard in the same
tab. The prompt declares the eligibility function `kickside.first-run:resumable`,
the same owner decision the setup endpoints use, so it appears and holds
splashes such as the first-agent dialog only for the owner, and for nobody on an
instance sealed without a recorded owner.

Progress derives from those owners' data and nothing else: the saved workspace
name, logo and layout (Appearance), a usable model (Models), the installed
modules and their required setup (Keeper), and issued agent tokens (Keeper). A
reload or restart resumes on the first step those facts do not cover. Skipping
an optional step is remembered only in that browser.

**Enter workspace**.

Every step after the account uses the owner's session and the API that owns
the data: Appearance settings, Models, Keeper and the Hub catalog. Optional
steps offer **Skip for now**, and **Finish later** opens the workspace at any
point. While first-run is installed the workspace shows the owner a **Finish
setup** prompt (a `ui.prompt` contribution) that opens the wizard in the same
tab. The prompt declares the eligibility function `kickside.first-run:resumable`,
the same owner decision the setup endpoints use, so it appears and holds
splashes such as the first-agent dialog only for the owner, and for nobody on an
instance sealed without a recorded owner.

Progress derives from those owners' data and nothing else: the saved workspace
name, logo and layout (Appearance), a usable model (Models), the installed
modules and their required setup (Keeper), and issued agent tokens (Keeper). A
reload or restart resumes on the first step those facts do not cover. Skipping
an optional step is remembered only in that browser.

**Enter workspace** asks Keeper to uninstall `kickside/first-run` and confirms
with Keeper's inventory that it is gone, so a lost response still ends in the
right state. If the package remains, the page offers Retry. Nothing of
first-run remains after removal: no registry entries, no stored progress.

## Who may continue

The account endpoint creates the administrator only while the instance has
none and only for a direct request from this machine: the setup server and
`PUBLIC_API_URL` are loopback, the peer address is loopback, no `Forwarded`,
`X-Forwarded-*`, `X-Real-IP`, `CF-Connecting-IP` or `Via` header is present,
the body is `application/json`, and `Host` and `Origin` name the loopback
origin of `PUBLIC_API_URL` exactly. Opening `/setup` through another loopback
name or port redirects to that origin first, because the application's session
lives there. The response signs the new administrator in: Users issues the
session in the same call that creates the account.
Users creates the account, its membership and the seal in one transaction and
records the account as the owner. Hosted provisioning records its
administrator as the owner the same way.

The owner endpoints (`<api>/first-run/state` and `recommendations`) answer
only the recorded owner while Users reports that account in the administrator
group. Errors carry a stable `code`. On a sealed instance `/setup` sends an
anonymous visitor to sign in, resumes for the owner, and tells any other
account that setup belongs to the owner.

An instance reachable from other machines offers no account form. Start such an
instance with `KICKSIDE_USERS_DEFAULT_ADMIN_EMAIL` and
`KICKSIDE_USERS_DEFAULT_ADMIN_PASSWORD`, or restart a pending instance with a
loopback-only bind and a loopback `PUBLIC_API_URL`, open `/setup` on the host,
create the administrator, and restore the original network settings.

## Host bindings

| Requirement | Kind | Purpose |
| --- | --- | --- |
| `kickside.first-run:web_router` | `http.router` | Serves `GET /setup`. |
| `kickside.first-run:public_router` | `http.router` | Serves `POST <prefix>/setup/account`. |
| `kickside.first-run:api_router` | `http.router` | Authenticated owner endpoints under `<prefix>/first-run`. |
| `kickside.first-run:admin_security_scope` | `security.scope` | Administrator group that reaches the owner endpoints. |
| `kickside.first-run:ui_server` | `http.service` | Serves the page bundle at `/kickside-first-run`. |

The setup server whose bind address decides local setup is
`kickside.users:setup_server`. First-run needs the `kickside/users` release
that reports the owner's administrator standing and the `kickside/ui` release
that applies contribution eligibility. The Models step loads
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
realm. It reuses
Hub's Keeper client and install helpers, Models' API store, provider specs and
readiness rule, and Appearance's logo upload from their sources, and supplies
the authenticated API those modules import.
