# kickside/inbox

Review and approval items with declared renderers and realtime updates.

This module installs independently into a [KickSide](https://kickside.ai) host.

## Quick start

In **System → Modules**, select the package from the Wippy Hub and review its
requirements. For CLI dependency setup, run from the host application directory:

```sh
wippy add kickside/inbox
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
Edit frontend source under `ui/` and run `make -C ../../ build MOD=inbox` from this directory;
commit regenerated tracked assets with the source.

## Use

Open **Inbox** to review your items and submit the actions their types expose. An Inbox review step delivers to the person running the Flow. Blocks/Dataflow park the run until that person submits a decision. A successful submission records the decision, and the Flow run shows the outcome of subsequent steps.

The review step has an Approve port and a Reject port. Rejecting is a normal outcome: the run follows the Reject port when the Flow routes it. When the Flow routes only Approve, a rejection ends the run as completed, and the run's output is the review result with `outcome` set to `reject` and the reviewer's form.

## Reference

- [Module reference](src/README.md)

### Agent tools

Tool names link to their input/output schemas. Capabilities and the caller’s
resource access determine which tools are available.

| Tool | Selection and paging inputs |
| --- | --- |
| [`ListInboxItems`](src/traits/_index.yaml) | `status`, `unread`, `item_type`, `priority`, `q`, `limit` |
| [`GetInboxItem`](src/traits/_index.yaml) | `id` |
| [`SubmitToInbox`](src/traits/_index.yaml) | See the operation schema |
| [`UpdateInboxItems`](src/traits/_index.yaml) | `ids`, `action` (`mark_read`, `mark_unread`, `archive`, `unarchive`) |
| [`ResolveInboxItem`](src/traits/_index.yaml) | `id`, `action`, `form`, `comment` (approval-gated) |
| [`DeleteInboxItem`](src/traits/_index.yaml) | `id` (approval-gated) |

### Host requirements

Bind these exact requirement IDs through the module’s dependency declaration
or Hub plan. Existing explicit bindings take precedence over defaults.

| Requirement | Declared default |
| --- | --- |
| [`kickside.inbox:api_router`](src/_index.yaml) | `app:api` |
| [`kickside.inbox:ui_server`](src/_index.yaml) | `app:gateway` |
| [`kickside.inbox.security:user_security_scope`](src/security/module_access/_index.yaml) | `kickside.security.groups:members` |

## Links

- [KickSide](https://kickside.ai)
- [Module authoring](https://github.com/kicksideai/docs/blob/main/building-modules/index.md)
- [Wippy documentation](https://wippy.ai)
- [Wippy Hub](https://hub.wippy.ai/kickside/inbox)

## License

[KickSide Community License 1.0](LICENSE). Vendored dependencies retain their own licenses.
