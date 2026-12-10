# kickside/first-run

Creates the first administrator of a fresh KickSide instance from the browser,
then removes itself.

## How it works

On boot, while the instance has no administrator and the setup server listens
only on loopback (the quickstart profile), the module prints:

```text
KickSide is ready: open <PUBLIC_API_URL>/setup to create the administrator account
```

The `/setup` page then shows the account form to a browser on the same machine.

An instance whose setup server is reachable over the network does not offer
the open form. The claim endpoints accept a one-time `ks_setup_` token issued
by `kickside.users:first_admin`, but this module prints no token: Lua `print`
in a function writes through the runtime logger, and a claim token must not
reach log stores. Start such an instance with an explicit administrator email
and password.

A cookieless account request is accepted only when every check passes: the
setup server and `PUBLIC_API_URL` are loopback, the peer address is loopback,
no `Forwarded`, `X-Forwarded-*`, `X-Real-IP`, `CF-Connecting-IP` or `Via`
header is present, the body is `application/json`, and `Host` and `Origin` are
literally `http://localhost:<port>`, `http://127.0.0.1:<port>` or
`http://[::1]:<port>`. Anything else needs the claim cookie. An operator who
tunnels a fresh, unclaimed loopback instance to the internet exposes the form.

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
| `kickside.first-run:public_router` | `http.router` | Serves `POST <prefix>/setup/claim` and `POST <prefix>/setup/account`. |

The setup server whose bind address decides local setup is
`kickside.users:setup_server`. `PUBLIC_API_URL` is read from the host environment.

## Development

From this module directory:

```sh
make lockrefresh
make lint
make test
(cd test && wippy test --profile postgres --set vars.pg_database=kickside_test_first_run)
```
