<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/first-run

Sets up a fresh KickSide instance from the browser, from the administrator
account to the workspace.

## Setup

Setup is two screens.

1. `/setup` creates the administrator account on a local instance, or asks an
   owner who signs in through a hosted sign-in link with a generated password
   to set one.
2. The workspace opens with one dialog, **Your workspace is ready**: a line
   that KickSide runs only while its terminal stays open (Ctrl+C stops it),
   **Open the checklist** and **Later**. The dialog returns at each sign-in for
   as long as setup is open; the navigation never shows setup.

The checklist is a workspace page. Every item is optional and runs on a
default until the person sets it:

- **Workspace name**: the name Appearance holds today.
- **Logo and layout**: the logo and the navigation layout.
- **AI model**: connect a provider and choose a model for each capability.
  Without one, agents wait until the person adds it.
- **Modules**: the modules every workspace includes are installed already. The
  Hub's picker offers jobs with add-ons, apps to connect and the catalog in one
  review list; Keeper plans each module and the page installs the payload
  Keeper returns, then runs the module's required setup. The item answers the
  picker's model capability question from Models' `GET /models/list?capability=`
  read.
- **External agent**: an administrator MCP token for an external AI client.

An item opens in place and holds its owner's element: Appearance's
`kickside-appearance-branding`, Models' `kickside-model-setup`, Hub's
`kickside-onboard-modules`. The checklist uses the administrator's session and
the API that owns the data: Settings, Models, Keeper and Hub; each owner's
policies decide access. **Back to workspace** leaves setup open. **Finish setup** and **Skip setup**
both end it.

An item's state derives from those owners' data and nothing else: the saved
workspace name, logo and layout (Appearance), a usable model (Models), the
installed modules (Keeper) against the profiles placed as included and their
pending required setup (Hub), and issued agent tokens (Keeper). A reload shows
what they report. Only whether the person went through the module picker is
stored, in the workspace (the `kickside.first-run` `modules_reviewed` setting,
read through `GET /first-run/setup`), because the included modules are
installed before setup starts. It survives sign-out and restarts.

Known limitation: Keeper's token listing does not yet say which tokens are
still active, so a revoked or expired token still completes the External agent
item. wippyai/keeper#191 adds that state; first-run reads it once released.

**Finish setup** and **Skip setup** clear the local setup claim through Users
and then uninstall First Run through Keeper: its routes, pages, splash and
endpoints are gone, and the items already set up stay with their owners. The
checklist checks Users and Keeper after a lost response and offers Retry if
completion is still pending. A cleared claim never returns. If the uninstall did
not reach Keeper, Hub's first boot removes First Run at the next start; it
installs First Run only while setup is open.

First Run is a `library` module: Hub brings it, a person never picks it, so the
module catalog does not offer it. Installed by name after setup ended, it stays
closed and the next start removes it.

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
error envelope, with a stable `details.code`. While the administrator's
claim is active, `/setup` sends an anonymous visitor to sign in and resumes
for a signed-in caller.

Setup continues while Users is waiting for the first administrator or that
administrator has an unfinished local setup claim. Credential provisioning
leaves setup closed. Closed setup redirects `/setup` and `/setup/continue`
home and hides the splash.

An instance reachable from other machines offers no account form. Start such an
instance with `KICKSIDE_USERS_DEFAULT_ADMIN_EMAIL` and
`KICKSIDE_USERS_DEFAULT_ADMIN_PASSWORD`, or restart a pending instance with a
loopback-only bind and a loopback `PUBLIC_API_URL`, open `/setup` on the host,
create the administrator, and restore the original network settings.

## Host bindings

| Requirement | Kind | Default | Purpose |
| --- | --- | --- | --- |
| `kickside.first-run:web_router` | `http.router` | `app:web` | Serves the setup pages. |
| `kickside.first-run:api_router` | `http.router` | `app:api` | Authenticated setup state, recommendations and completion endpoints. |
| `kickside.first-run:ui_server` | `http.service` | `app:gateway` | Serves the page bundle at `/kickside-first-run`. |

The setup server whose bind address decides local setup is
`kickside.users:setup_server`. First-run needs the `kickside/users` release
with the first-administrator endpoints. The AI model item loads
the `kickside-model-setup` element when Models is installed and offers Close when
it is not, and the checklist starts without Models' readiness route; modules install through Keeper's Hub API. `PUBLIC_API_URL` is read from the application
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
checklist is a workspace page rendered in its own document, so it registers the
Tabler icon collection itself; the shell's registration does not reach that
realm. Each item mounts its owner's published element by tag and reads facts
through the owners' HTTP APIs, such as Models' `GET /models/readiness` and
Hub's `GET /hub/required-setups`.
