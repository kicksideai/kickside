<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/transfer

User-owned component export, archive packaging, and import.

This module installs independently into a [KickSide](https://kickside.ai) host.

## Quick start

In **System → Modules**, select the package from the Wippy Hub and review its
requirements. For CLI dependency setup, run from the host application directory:

```sh
wippy add kickside/transfer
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
Edit frontend source under `ui/` and run `make -C ../../ build MOD=transfer` from this directory;
commit regenerated tracked assets with the source.

## Use

Export and import components through the owning portability interfaces. Preserve the declared component identities, references, and backing-data envelope. The caller needs the required Component administration access; an imported file does not grant authority over unrelated resources.

The global `kickside.transfer` setting `multipart_memory_bytes` sets the multipart memory buffer for `POST /api/v1/transfer/import` and defaults to 2 GiB. The runtime writes file parts that exceed the buffer to the host temporary directory. Lower it only where that directory is writable.

### Host requirements

Bind these exact requirement IDs through the module’s dependency declaration
or Hub plan. Existing explicit bindings take precedence over defaults.

| Requirement | Declared default |
| --- | --- |
| [`kickside.transfer:api_router`](https://github.com/kicksideai/kickside/blob/main/platform/transfer/src/_index.yaml) | Host supplies the value |
| [`kickside.transfer:scratch_storage`](https://github.com/kicksideai/kickside/blob/main/platform/transfer/src/_index.yaml) | Host supplies the value |
| [`kickside.transfer:ui_server`](https://github.com/kicksideai/kickside/blob/main/platform/transfer/src/_index.yaml) | Host supplies the value |
| [`kickside.transfer.security:user_security_scope`](https://github.com/kicksideai/kickside/blob/main/platform/transfer/src/security/_index.yaml) | `kickside.security.groups:members` |

## Links

- [KickSide](https://kickside.ai)
- [Module authoring](https://github.com/kicksideai/docs/blob/main/building-modules/index.md)
- [Wippy documentation](https://wippy.ai)
- [Wippy Hub](https://hub.wippy.ai/kickside/transfer)

## License

[KickSide Community License 1.0](https://github.com/kicksideai/kickside/blob/main/platform/transfer/LICENSE). Vendored dependencies retain their own licenses.
