<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/webhooks

Secret-protected, schema-validated incoming event endpoints.

This module installs independently into a [KickSide](https://kickside.ai) host.

## Quick start

In **System → Modules**, select the package from the Wippy Hub and review its
requirements. For CLI dependency setup, run from the host application directory:

```sh
wippy add kickside/webhooks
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
Edit frontend source under `ui/` and run `make -C ../../ build MOD=webhooks` from this directory;
commit regenerated tracked assets with the source.

## Use

Create a webhook resource and use its secret-protected public URL to submit schema-validated events. Publish an event source port to consume those committed events through Automation. A webhook acceptance confirms the source fact, not downstream completion.

### Host requirements

Bind these exact requirement IDs through the module’s dependency declaration
or Hub plan. Existing explicit bindings take precedence over defaults.

| Requirement | Declared default |
| --- | --- |
| [`kickside.webhooks:target_db`](https://github.com/kicksideai/kickside/blob/main/platform/webhooks/src/_index.yaml) | Host supplies the value |
| [`kickside.webhooks:api_router`](https://github.com/kicksideai/kickside/blob/main/platform/webhooks/src/_index.yaml) | Host supplies the value |
| [`kickside.webhooks:public_router`](https://github.com/kicksideai/kickside/blob/main/platform/webhooks/src/_index.yaml) | Host supplies the value |
| [`kickside.webhooks:ui_server`](https://github.com/kicksideai/kickside/blob/main/platform/webhooks/src/_index.yaml) | Host supplies the value |

## Links

- [KickSide](https://kickside.ai)
- [Module authoring](https://github.com/kicksideai/docs/blob/main/building-modules/index.md)
- [Wippy documentation](https://wippy.ai)
- [Wippy Hub](https://hub.wippy.ai/kickside/webhooks)

## License

[KickSide Community License 1.0](https://github.com/kicksideai/kickside/blob/main/platform/webhooks/LICENSE). Vendored dependencies retain their own licenses.
