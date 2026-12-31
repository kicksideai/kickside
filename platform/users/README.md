# kickside/users

Authentication, user and group persistence, profiles, and administration.

This module installs independently into a [KickSide](https://kickside.ai) host.

## Quick start

In **System → Modules**, select the package from the Wippy Hub and review its
requirements. For CLI dependency setup, run from the host application directory:

```sh
wippy add kickside/users
wippy install
```

Apply host bindings and migrations through the application install plan.
Review the manifest and registry requirements before enabling the module.
Host resources and security groups bind through the install plan.


## Requirements

For repository validation, use the Wippy release pinned in
[CI](https://github.com/kicksideai/kickside/blob/main/.github/workflows/ci.yml). Use current Hub dependencies
for the contracts declared by the module.
The standalone harness uses SQLite and declares a PostgreSQL test profile.
Frontend development also uses Node.js 22, npm, and Make.

## Development

From this module directory:

```sh
make lockrefresh
make lint
make test
(cd test && wippy test --profile postgres --set vars.pg_database=kickside_readme_test)
```

Create a dedicated PostgreSQL database before the profile run and drop it
afterward. Set the `pg_host`, `pg_port`, `pg_username`, and `pg_password`
variables in the harness configuration for your test server.
Edit frontend source under `ui/` and run `make -C ../../ build MOD=users` from this directory;
commit regenerated tracked assets with the source.

After installing the UI dependencies, run the Share layout tests in Chromium.

```sh
npm --prefix ui exec -- playwright-core install chromium --only-shell
npm --prefix ui run test:browser
```

## Use

**System → Users** manages accounts and role assignments. KickSide’s default roles are Administrator and Member. Signed-in application access is applied during authentication; it is not stored as a separate User role. Users management is a separate policy from directory discovery and the signed-in user’s profile. Bots are ordinary User principals classified as bots; they cannot authenticate or own credentials. Configure their group access and grant an operator selection authority separately.

## Reference

- [Module reference](src/README.md)

### Contracts

| Definition | Methods |
| --- | --- |
| [`kickside.users:user_provisioning`](src/_index.yaml) | `get_user`, `create_passwordless_user`, `assign_group`, `complete_passwordless_user`, `apply_sourced_groups`, `mint_session` |
| [`kickside.users.profile:profile`](src/profile/_index.yaml) | `get`, `set`, `unset`, `list`, `get_namespace` |

System identities holding `'*'` are root-equivalent: they can call Users'
internal functions directly.

### Administrator accounts

The administrator role is the group the host names in
`kickside.users.env:admin_group_id`. Holding Users management does not include
it: only an administrator gives or takes away that role, or changes,
deactivates or deletes an account that holds it. The account endpoints, the group
endpoints and bot creation refuse anyone else with 403 and the stable
`code` `administrator_required`. The last active administrator cannot be
removed from the role, deactivated or deleted (403, `last_administrator`); bot
accounts do not count. A disabled role gives no rights here either. `GET /users/assignable-scopes` also returns
`administrator_role` and `can_manage_administrators` for the caller. Sign-in
group mapping, the first-administrator setup and provisioning act without a
person and are not subject to this.

### First administrator

Users creates the single bootstrap administrator from the browser of the
machine that runs the instance. Both endpoints attach to `public_router`
(served as `/api/public/...` in the application) and answer with `no-store`.

`GET /user/bootstrap` answers
`{success, state: "pending" | "sealed", local_setup, setup_origin?}`.
`local_setup` is true when the setup server binds to loopback, `PUBLIC_API_URL`
uses the scheme that server serves (https under a TLS mode, http otherwise) and
this request comes straight from this machine at the origin of `PUBLIC_API_URL`.
Origins compare as browsers compare them: `localhost.` and `localhost` are
different origins with different storage, so a visit through one continues at
the other through `setup_origin`.
`setup_origin` is present only when the request comes straight from this
machine through another loopback name or port; the page continues there,
because the application's session lives at that origin.

`POST /user/setup/account` takes `{email, full_name, password}` (at most 4096
bytes) and creates the administrator only for a direct request from this
machine: the setup server and `PUBLIC_API_URL` are loopback, the peer address
is loopback, no `Forwarded`, `X-Forwarded-*`, `X-Real-IP`, `CF-Connecting-IP`
or `Via` header is present, the body is `application/json`, and `Host` and
`Origin` name the loopback origin of `PUBLIC_API_URL` exactly. The account,
its administrator membership and the bootstrap seal commit in one transaction,
and the response signs the administrator in with the session password login
issues: `{success, token, security: {scope, is_admin}, expiration}`.

Errors use the contract module's HTTP error envelope with a stable
`details.code`:

| Code | Status | Meaning |
| --- | --- | --- |
| `invalid_proof` | 403 | Not a direct local request to a loopback-bound instance |
| `setup_closed` | 409 | Bootstrap is sealed or an administrator already exists |
| `invalid_request` | 400 | The body is not a JSON object |
| `account_created` | 201 | The account exists but no session was issued; sign in with the password just set |

Boot code reads the bootstrap state with `kickside.users:bootstrap_status`,
which returns `{state, claim?, loopback_setup, setup_scheme}` to holders of
[`kickside.users.security:bootstrap_read`](src/security/_index.yaml). `claim`
is `local` when `POST /user/setup/account` created the administrator and
the wizard is unfinished. Credential provisioning seals setup without a
claim. Enter workspace clears the local claim permanently.

### Host requirements

Bind these exact requirement IDs through the module’s dependency declaration
or Hub plan. Existing explicit bindings take precedence over defaults.

| Requirement | Declared default |
| --- | --- |
| [`kickside.users:bot_account_consumers`](src/_index.yaml) | `[]` |
| [`kickside.users:baseline_security_scope`](src/_index.yaml) | Empty string |
| [`kickside.users:env_storage`](src/_index.yaml) | `kickside.users.env:envs` |
| [`kickside.users:public_router`](src/_index.yaml) | Host supplies the value |
| [`kickside.users:api_router`](src/_index.yaml) | Host supplies the value |
| [`kickside.users:target_db`](src/_index.yaml) | Host supplies the value |
| [`kickside.users:user_security_scope`](src/_index.yaml) | `kickside.security.groups:members` |
| [`kickside.users:admin_security_scope`](src/_index.yaml) | Host supplies the value |
| [`kickside.users:login_role_resource`](src/_index.yaml) | Host supplies the value |
| [`kickside.users:ui_server`](src/_index.yaml) | Host supplies the value |
| [`kickside.users:setup_server`](src/_index.yaml) | Empty string |

`setup_server` names the HTTP service whose bind address decides whether local
first-administrator setup is allowed: the account endpoint creates the
administrator only while that service binds to a loopback address. The host
binds it; with the empty default, `loopback_setup` is false and the account
endpoint answers `invalid_proof`.

## Links

- [KickSide](https://kickside.ai)
- [Module authoring](https://github.com/kicksideai/docs/blob/main/building-modules/index.md)
- [Wippy documentation](https://wippy.ai)
- [Wippy Hub](https://hub.wippy.ai/kickside/users)

## License

[KickSide Community License 1.0](LICENSE). Vendored dependencies retain their own licenses.
