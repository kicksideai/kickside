# kickside/self-reflection

Optional read-only registry and application introspection for agents.

This module installs independently into a [KickSide](https://kickside.ai) host.

## Quick start

In **System → Modules**, select the package from the Wippy Hub and review its
requirements. For CLI dependency setup, run from the host application directory:

```sh
wippy add kickside/self-reflection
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
Development uses Make and the Wippy CLI.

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

## Use

Administrators can attach Self Reflection to an agent for read-only inspection of the registry entries they can already access. After updating, the bound administrator scope keeps access. Member catalogs omit Self Reflection and saved member agents or MCP credentials can no longer use it.

## Reference

- [Module reference](src/README.md)

### Agent tools

Tool names link to their input/output schemas. Capabilities and the caller’s
resource access determine which tools are available.

| Tool | Selection and paging inputs |
| --- | --- |
| [`SelfReflection`](src/traits/_index.yaml) | `limit`, `cursor` |

### Host requirements

Bind these exact requirement IDs through the module’s dependency declaration
or the System → Modules install plan. Select your application's administrator scope.

| Requirement | Default | KickSide application binding |
| --- | --- | --- |
| [`kickside.self_reflection.security:admin_scope`](src/security/_index.yaml) | `kickside.self_reflection.security:unassigned_admin` | `app.security:admin` |

The default scope is unassigned. KickSide's root administrator already has
access through the application's administrator policy. The host's registry
configuration dispatches `security.scope` as an internal kind.

## Links

- [KickSide](https://kickside.ai)
- [Module authoring](https://github.com/kicksideai/docs/blob/main/building-modules/index.md)
- [Wippy documentation](https://wippy.ai)
- [Wippy Hub](https://hub.wippy.ai/kickside/self-reflection)

## License

[KickSide Community License 1.0](LICENSE). Vendored dependencies retain their own licenses.
