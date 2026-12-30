<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/mcp

MCP server endpoints that expose application capabilities.

This module installs independently into a [KickSide](https://kickside.ai) host.

## Quick start

In **System → Modules**, select the package from the Wippy Hub and review its
requirements. For CLI dependency setup, run from the host application directory:

```sh
wippy add kickside/mcp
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
Edit frontend source under `ui/` and run `make -C ../../ build MOD=mcp` from this directory;
commit regenerated tracked assets with the source.

## Use

Create an MCP credential from **MCP**, choose allowed capabilities and resources, and copy its token once. Use the displayed endpoint and bearer token in the external client. Tool calls retain the credential’s authority ceiling and Component restrictions; module and role changes add or narrow its tools on the next request and never end it. A token ends through revocation, expiry, a password change, a changed account status, or disabling or deleting its owner. Use `kickside/mcp-client` for outbound connections to an external server.

Tools that declare an `output_schema` must return a JSON object that conforms to
that schema. MCP sends the object as `structuredContent` alongside its JSON text,
including when the tool is reached through `call_tool`.

Tools can attach images in the same `_images` list used by vision models. Each
entry has `type = "image"` and a `source` with `type = "base64"`, `mime_type`, and
`data`. MCP emits these as image content blocks after the JSON text. Declare the
schema for the metadata that remains after MCP removes `_images`. Each result can
carry up to ten images and eight MiB of base64 image data. MCP returns a text
notice when it omits an attachment under these limits. The tool controls who
can read the images and applies any required masking before returning them.

A failed result (`success = false`) can carry its own MCP text. Put a list of up
to ten text blocks (`type = "text"`, `text`) in `_mcp_content`; `_mcp_is_error`
may also be set. MCP sends these blocks in place of the JSON text, and the
`structuredContent` still has all other fields. MCP ignores an `_mcp_content`
value that is not such a list, and it always shows the JSON text of a
successful result. It removes `_mcp_content` and `_mcp_is_error` from the text
and the `structuredContent` of every result.

### Host requirements

Bind these exact requirement IDs through the module’s dependency declaration
or Hub plan. Existing explicit bindings take precedence over defaults.

| Requirement | Declared default |
| --- | --- |
| [`kickside.mcp:credential_eligibility`](https://github.com/kicksideai/kickside/blob/main/platform/mcp/src/_index.yaml) | Empty string |
| [`kickside.mcp:target_db`](https://github.com/kicksideai/kickside/blob/main/platform/mcp/src/_index.yaml) | Host supplies the value |
| [`kickside.mcp:api_router`](https://github.com/kicksideai/kickside/blob/main/platform/mcp/src/_index.yaml) | Host supplies the value |
| [`kickside.mcp:public_router`](https://github.com/kicksideai/kickside/blob/main/platform/mcp/src/_index.yaml) | Host supplies the value |
| [`kickside.mcp:ui_server`](https://github.com/kicksideai/kickside/blob/main/platform/mcp/src/_index.yaml) | Host supplies the value |
| [`kickside.mcp.security:user_security_scope`](https://github.com/kicksideai/kickside/blob/main/platform/mcp/src/security/module_access/_index.yaml) | `kickside.security.groups:members` |

## Links

- [KickSide](https://kickside.ai)
- [Module authoring](https://github.com/kicksideai/docs/blob/main/building-modules/index.md)
- [Wippy documentation](https://wippy.ai)
- [Wippy Hub](https://hub.wippy.ai/kickside/mcp)

## License

[KickSide Community License 1.0](https://github.com/kicksideai/kickside/blob/main/platform/mcp/LICENSE). Vendored dependencies retain their own licenses.
