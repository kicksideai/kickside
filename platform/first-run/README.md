<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/first-run

Creates the first administrator of a fresh KickSide instance from the browser,
then removes itself.

## How it works

On boot, while the instance has no administrator and both the setup server and
`PUBLIC_API_URL` are loopback (the quickstart profile), the module prints:

```text
KickSide is ready: open <PUBLIC_API_URL>/setup to create the administrator account
```

The `/setup` page then shows the account form to a browser on the same machine.
`POST <prefix>/setup/account` accepts it only when every check passes: the
setup server and `PUBLIC_API_URL` are loopback, the peer address is loopback,
no `Forwarded`, `X-Forwarded-*`, `X-Real-IP`, `CF-Connecting-IP` or `Via`
header is present, the body is `application/json`, and `Host` and `Origin` are
literally `http://localhost:<port>`, `http://127.0.0.1:<port>` or
`http://[::1]:<port>`. An operator who tunnels a fresh loopback instance to the
internet exposes the form.

An instance reachable from other machines offers no browser form. For a fresh
instance that will be exposed, set `KICKSIDE_USERS_DEFAULT_ADMIN_EMAIL` and
`KICKSIDE_USERS_DEFAULT_ADMIN_PASSWORD` before the first start.

If the instance already started without an administrator and setup is still
pending, stop it and keep its database and runtime data. Restart it with a
loopback-only bind and a loopback `PUBLIC_API_URL`. Open `/setup` directly from
a browser on the host, create the administrator, and restore the original
network settings.

After the account is created, the page signs in as the new administrator,
uninstalls `kickside/first-run` through Keeper and opens the application, where
the welcome wizard continues. Once an administrator exists the bootstrap is
sealed: `/setup` shows "This KickSide is already set up" and the setup endpoints
answer `410`. The module ships no migrations; the bootstrap state belongs to
`kickside/users`.

## Host bindings

| Requirement | Kind | Purpose |
| --- | --- | --- |
| `kickside.first-run:web_router` | `http.router` | Serves `GET /setup`. |
| `kickside.first-run:public_router` | `http.router` | Serves `POST <prefix>/setup/account`. |
| `kickside.first-run:env_storage` | `env.storage` | Holds `PUBLIC_API_URL`; unset keeps the form closed. |

The setup server whose bind address decides local setup is
`kickside.users:setup_server`. Boot never fails on first-run: without
`PUBLIC_API_URL` it prints how to configure it and the form stays closed.

## Development

From this module directory:

```sh
make lockrefresh
make lint
make test
(cd test && wippy test --profile postgres --set vars.pg_database=kickside_test_first_run)
```
