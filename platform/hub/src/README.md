<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/hub

Module discovery, install plans, requirements, and lifecycle management.

This module installs independently into a [KickSide](https://kickside.ai) host.

## Quick start

In **System → Modules**, select the package from the Wippy Hub and review its
requirements. For CLI dependency setup, run from the host application directory:

```sh
wippy add kickside/hub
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
Edit frontend source under `ui/` and run `make -C ../../ build MOD=hub` from this directory;
commit regenerated tracked assets with the source.

## Use

Use **System → Modules** to inspect packages, dependencies, and host requirements. Choose **Scan updates**, then **Update all** to plan the available updates together. If any module lacks required settings, the batch is not applied and the affected rows show which settings need attention. Open that module’s update dialog to configure its requirements. When the combined plan is applicable, Update all submits its returned bindings and dependencies in one install request. Planning does not reserve the registry: Keeper validates again when applying, and migration or bootloader errors can still occur after registry changes commit. Refresh module and migration status after an interrupted request before retrying. The owning modules ship data migrations; installation-specific data conversion is not part of the update procedure.

### First-boot recovery

First boot checks failed preflight checkpoints against Keeper inventory and
checks acknowledged installs against their required setup status. A descriptor
that reports `building` for ten minutes moves to administrator review. If its
status later reports `ready`, first boot records that result. Deselected
checkpoints are removed after verification or when they stopped before dispatch.

Keeper applies an install atomically. On the next start, first boot resolves
every install without a Keeper receipt the same way, whichever release wrote
it: an install that stopped when the container was replaced, a timeout, or an
invalid receipt. It reads Keeper inventory once for that component. If Keeper
has it, first boot verifies its required setup. If Keeper does not have it,
first boot installs it once more. If that install fails, the module stops with
`REINSTALL_FAILED` and its cause. Missing or invalid package settings also stop
the install.

A module that stopped with `REINSTALL_FAILED` or a Keeper error code requires
administrator review. After checking the package, migrations, and
required setup in Hub, use the administrator Settings API to edit
`kickside.hub/first_boot_install`. Stop the first-boot service if it is
running. Remove just the affected component from `modules` and `retained`
after confirming that it is fully installed and configured, or that it is safe
to install from scratch. Keep the other checkpoints and start the workspace
again.

First boot logs each module status change, each Keeper and required setup step
with its duration, and one line for each failed module with its code and cause.

### Agent tools

Tool names link to their input/output schemas. Capabilities and the caller’s
resource access determine which tools are available.

| Tool | Selection and paging inputs |
| --- | --- |
| [`InspectModuleArtifact`](https://github.com/kicksideai/kickside/blob/main/platform/hub/src/instruments/_index.yaml) | `limit`, `cursor` |
| [`InspectRegistryCandidates`](https://github.com/kicksideai/kickside/blob/main/platform/hub/src/instruments/_index.yaml) | See the operation schema |

### Host requirements

Bind these exact requirement IDs through the module’s dependency declaration
or Hub plan. Existing explicit bindings take precedence over defaults.

| Requirement | Declared default |
| --- | --- |
| [`kickside.hub:api_router`](https://github.com/kicksideai/kickside/blob/main/platform/hub/src/_index.yaml) | Host supplies the value |
| [`kickside.hub:ui_server`](https://github.com/kicksideai/kickside/blob/main/platform/hub/src/_index.yaml) | Host supplies the value |
| [`kickside.hub.instruments:admin_security_scope`](https://github.com/kicksideai/kickside/blob/main/platform/hub/src/instruments/_index.yaml) | Host supplies the value |

## Links

- [KickSide](https://kickside.ai)
- [Module authoring](https://github.com/kicksideai/docs/blob/main/building-modules/index.md)
- [Wippy documentation](https://wippy.ai)
- [Wippy Hub](https://hub.wippy.ai/kickside/hub)

## License

[KickSide Community License 1.0](https://github.com/kicksideai/kickside/blob/main/platform/hub/LICENSE). Vendored dependencies retain their own licenses.
