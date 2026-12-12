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
5. **Modules**: the Hub's picker offers jobs with add-ons, apps to connect and
   the catalog in one review list; Keeper plans each module and the page
   installs the payload Keeper returns, then runs the module's required setup.
   The step answers the picker's model capability question from Models'
   `GET /models/list?capability=` read.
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
modules (Keeper) against the profiles placed as included, their pending
required setup (Hub), and issued agent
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

The page asks Users (`GET /api/public/user/bootstrap`) whether the instance
is set up and whether this browser may create the administrator, and creates
it through Users' `POST /api/public/user/setup/account`. Users accepts only a
direct request from this machine to a loopback-bound instance with a loopback
`PUBLIC_API_URL`; see the Users README for the exact checks. Opening `/setup`
through another loopback name or port continues at the origin of
`PUBLIC_API_URL` first, because the application's session lives there. The
response signs the new administrator in. When the account is created but no
session can be issued, the page says the account exists and offers sign-in.

After the account exists, setup continues for any caller the endpoint policies
admit: the recommendation endpoint's `setup_access` capability, which the
host's administrator authority covers. Errors use the contract module's HTTP
error envelope, with a stable `details.code`. On a sealed instance `/setup`
sends an anonymous visitor to sign in and resumes for a signed-in caller.

Setup continues only on an instance that sets up its own administrator: while
Users' bootstrap is pending, and after Users created the administrator through
local setup or first-boot provisioning (Users' bootstrap `claim`). An
established instance keeps no claim, so first-run stays inert there after an
upgrade: `kickside.first-run:setup_open` is false, the Finish setup splash is
not offered, `/setup` and the wizard open the workspace, and System, Modules
removes the package like any other. `GET <prefix>/first-run/setup` answers
`{success, open}` to callers with `setup_access`.

An instance reachable from other machines offers no account form. Start such an
instance with `KICKSIDE_USERS_DEFAULT_ADMIN_EMAIL` and
`KICKSIDE_USERS_DEFAULT_ADMIN_PASSWORD`, or restart a pending instance with a
loopback-only bind and a loopback `PUBLIC_API_URL`, open `/setup` on the host,
create the administrator, and restore the original network settings.

## Host bindings

| Requirement | Kind | Default | Purpose |
| --- | --- | --- | --- |
| `kickside.first-run:web_router` | `http.router` | `app:web` | Serves `GET /setup`. |
| `kickside.first-run:api_router` | `http.router` | `app:api` | Authenticated endpoints `<prefix>/first-run/setup` and `<prefix>/first-run/recommendations`. |
| `kickside.first-run:ui_server` | `http.service` | `app:gateway` | Serves the page bundle at `/kickside-first-run`. |

The setup server whose bind address decides local setup is
`kickside.users:setup_server`. First-run needs the `kickside/users` release
with the first-administrator endpoints. The Models step loads
the `kickside-model-setup` element when Models is installed and offers Skip when
it is not, and the wizard starts without Models' readiness route; modules install through Keeper's Hub API. `PUBLIC_API_URL` is read from the application
environment by name. Boot never fails on first-run: without `PUBLIC_API_URL` it
prints how to configure it and Users keeps the account form closed.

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
