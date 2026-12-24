<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/sync

Data synchronization implemented as an automation kind.

This module installs independently into a [KickSide](https://kickside.ai) host.

## Quick start

In **System → Modules**, select the package from the Wippy Hub and review its
requirements. For CLI dependency setup, run from the host application directory:

```sh
wippy add kickside/sync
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

Edit frontend source under `ui/` and run `make -C ../../ build MOD=sync` from this directory;
commit regenerated tracked assets with the source.

## Acquisition and LLM settings

Published `trigger.poll.page_size`, `max_pages_per_run`, and `max_items_per_run`
map to `round.page_size`, `round.max_pages`, and `round.max_items`. Their bounds
and acquisition behavior remain unchanged. `transform.temperature`,
`transform.max_tokens`, and the runtime values of `transform.generation_policy`
reach the transform LLM strategy; [Transform configuration](https://github.com/kicksideai/kickside/blob/main/platform/transform/README.md#llm-runtime-configuration)
defines their validation and omitted-option defaults.

## Use

Create a **Data Sync** Automation, select an event or collection source port, configure a transform, and select a writable destination. Validate against captured source envelopes before enabling it. The shared Automation engine owns scheduling and delivery; deleting the sync retains destination records.

### Contracts

| Definition | Methods |
| --- | --- |
| [`kickside.sync:sync_contract`](https://github.com/kicksideai/kickside/blob/main/platform/sync/src/_index.yaml) | `reconfigure` |

The Sync kind also implements `kickside.automation:prepared_installable`.
`prepare_install` validates the declaration and returns the same pure plan as
`install`, without creating components, drives, jobs or provider effects. The
existing selected installer persists that plan before creating the Automation
under its selected principal. Identical requests replay the recorded result;
changed input for the same request conflicts. Interrupted installs recover from
the reserved plan without preparing again. Ordinary installs remain unchanged.
Release this capability together with the pending-publication deletion protection
in [#512](https://github.com/kicksideai/kickside/pull/512).

### Host requirements

Bind these exact requirement IDs through the module’s dependency declaration
or Hub plan. Existing explicit bindings take precedence over defaults.

| Requirement | Declared default |
| --- | --- |
| [`kickside.sync:ui_server`](https://github.com/kicksideai/kickside/blob/main/platform/sync/src/_index.yaml) | Host supplies the value |

## Links

- [KickSide](https://kickside.ai)
- [Module authoring](https://github.com/kicksideai/docs/blob/main/building-modules/index.md)
- [Wippy documentation](https://wippy.ai)
- [Wippy Hub](https://hub.wippy.ai/kickside/sync)

## License

[KickSide Community License 1.0](https://github.com/kicksideai/kickside/blob/main/platform/sync/LICENSE). Vendored dependencies retain their own licenses.

### Source scope changes

A source port can declare `meta.scope_narrowing.fields` with
`<config_field>: { narrows_when: <value> }` for a narrowing value, or
`<config_field>: { narrows_on_change: true }` for a change of collection
scope. A changed collection scope restarts the main pull from the configured
history boundary. Reconciliation can remove previously synced items outside
the new scope. The shared port form allows edits to fields declared
`role: editor`.

To confirm a narrowing edit through the API, send `input.confirm_scope_narrowing: true`
and the top-level `expected_revision` from `config._context_revision` on
`GET /api/v1/automations/{id}/config`. A concurrent change rejects the save,
so reload and inspect the current configuration before confirming again.
