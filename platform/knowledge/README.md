# kickside/knowledge

Knowledge-base management, ingestion, retrieval, and provider bindings.

This module installs independently into a [KickSide](https://kickside.ai) host.

## Quick start

In **System → Modules**, select the package from the Wippy Hub and review its
requirements. For CLI dependency setup, run from the host application directory:

```sh
wippy add kickside/knowledge
wippy install
```

Apply host bindings and migrations through the application install plan.
Review the manifest and registry requirements before enabling the module.
Host resources and security groups bind through the install plan.


## Engine ingestion

An engine declares its primary-thread projections in `meta.projections`. The first
projection that consumes `kickside.knowledge.events:content.upserted` supplies the
ingest receipt and status cursor. Creation provisions the declared cursors before
returning; ingestion addresses that cursor without registering another projection.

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
Edit frontend source under `ui/` and run `make -C ../../ build MOD=knowledge` from this directory;
commit regenerated tracked assets with the source.

## Use

Create a knowledge base with an installed engine, ingest content, and inspect processing state before querying it. Select the base on an agent capability and share it with the execution principal. The engine owns document, graph, and embedding storage; Knowledge owns the base lifecycle and engine-neutral interfaces.

### KB10 chunk enrichment budget

During indexing, KB10 can ask a model to add context to chunks that lack a
prefix. The default per-document budget is eight batches of 32 chunks, so up
to 256 chunks can receive generated context. Chunks beyond the budget are
still embedded and searchable. A chunk that already has a prefix keeps it
without using the model budget.

KB10 reads `chunk_enrichment_batch_size` (1–64) and
`max_chunk_enrichment_batches` (0–100) from the knowledge base's engine
configuration. A materialization worker can override these settings. With
32 chunks per batch, 1,352 chunks without prefixes need 43 batches for full
coverage. Increasing the budget permits more model calls during indexing.
A model failure can still leave chunks without a generated prefix.

### Recover a document from its original upload

After indexing resumes, compare the expected upload IDs with the documents in the
knowledge base. For a document still missing from search, the original uploader
can request re-ingestion if they have write access to that knowledge base.

Send `POST /api/v1/knowledge/{id}/ingest-upload` with an `Idempotency-Key` header
and a JSON body such as `{"upload_id":"<upload-id>","reingest":true}`. For a batch,
send `upload_ids` with up to 50 IDs. Reuse the same key when retrying the same
request. Check each entry in `results`, then verify that each accepted document
finishes indexing and appears in search. A batch can return HTTP 200 with individual
failures.

Re-ingestion requires the retained upload and its matching source event. A newer
deletion, a superseding source version, or a changed artifact produces a conflict.
If the upload never reached the knowledge base, the ordinary ingest request uses
the same endpoint with `upload_id` and no `reingest` flag.

### Link a Google Drive folder

On an existing KickSide install, update the App to 0.2.49 or later before
updating the Drive modules. On a custom host, upgrade Automation to 0.2.37 or
later before installing Sync 0.1.101 or later. The Drive UI also requires Google
0.1.34 or later and Knowledge 0.1.100 or later. The Drive import, search, and
original-file link were verified with App 0.2.50, Uploads 0.3.31, and KB10 0.2.32.
Pasting a Drive file or folder link or ID requires Google 0.1.37 or later,
which provides `kickside.google.source:resolve_drive_item`.
Including sub-folders requires Google 0.1.38 or later, which adds the
`include_subfolders` option and relative paths to the Drive source catalog.
Knowledge offers this option on bases whose engine can display those paths.
On older Google versions, linked folders sync their direct children.

1. Configure the Google OAuth application and connect an account with the
   `https://www.googleapis.com/auth/drive.readonly` scope. Choose an account that
   can read the folder and its files.
2. Open **Knowledge**, edit the target knowledge base, and find **Google Drive
   source**. Select the connection, choose **My Drive** or **Shared drives**,
   and open the folder you want to import. Select **Link this folder**. This
   requires write access to the knowledge base and read access to the connection.
3. The link creates a Data Sync that imports and reconciles the folder. It polls
   every 15 minutes. Newly linked folders propagate observed removals during polling;
   older links use a separate reconciliation pass to remove missing files. That pass
   also provides a fallback for new links and runs every 24 hours by default; host
   configuration may change that cadence.
   Select **Include sub-folders** when linking a folder to include descendants;
   otherwise only direct children are read. Recursive sync is limited to 5,000
   folders, 64 levels, and a bounded traversal cursor. An oversized or
   unverifiable tree reports an error and is not used to remove documents.
   Turning recursion off requires confirmation and starts reconciliation of
   files no longer in scope. If a sub-folder moves out of the selected tree,
   its documents can remain searchable until the next reconciliation pass.
   Select **Sync now** to request an immediate collection, or
   **Show failed files** to see failed deliveries and their reasons when you have
   access to the sync history. Open **Automations** to manage the link.
4. Open the KB10 knowledge base and search for text from an imported file. Open
   the search result and choose **Source** in the reader to view the original in
   Google Drive.

## Reference

- [Module reference](src/README.md)

### Contracts

| Definition | Methods |
| --- | --- |
| [`kickside.knowledge:kb_store_lifecycle`](src/_index.yaml) | `create_store`, `get_store`, `update_config`, `delete_store` |
| [`kickside.knowledge:maintainable`](src/_index.yaml) | `schedule_resummarize`, `schedule_reembed`, `maintenance_status` |
| [`kickside.knowledge:knowledge_bases`](src/_index.yaml) | `create`, `find`, `upsert`, `update`, `delete`, `list` |

### Engines

An engine declares `meta.type: kickside.kb_engine` on its registry entry or
component binding. Set the optional boolean `meta.accepts_files: true` to admit
uploads without extracted text:

```yaml
meta:
  type: kickside.kb_engine
  accepts_files: true
```

Knowledge resolves this capability from the target component's engine descriptor.
Uploads with empty or non-text content produce the canonical
`kickside.knowledge.events:content.upserted` event with `has_text: false` and no
`content` field. The event retains `source_ref.upload_id`, an artifact reference
when available, and filename, MIME type and size in metadata. An upload without
a primary artifact uses the upload provider's original file reference. File-only
versions use a `file:` prefix to distinguish them from extracted text versions.
Authentication, access and unreadable-file errors still fail ingestion.

The engine stores these files as unindexed until text becomes available. Text
uploads retain their existing event shape. Engines that omit `accepts_files` or
set it to `false` retain the existing empty and non-text upload rejection.

### Agent tools

Tool names link to their input/output schemas. Capabilities and the caller’s
resource access determine which tools are available.

| Tool | Selection and paging inputs |
| --- | --- |
| [`QueryKB`](src/traits/_index.yaml) | `limit`, `cursor`, `fields` |
| [`RetrieveKB`](src/traits/_index.yaml) | `limit`, `cursor`, `fields` |
| [`EmbedToKB`](src/traits/_index.yaml) | See the operation schema |
| [`FindKnowledgeBases`](src/traits/_index.yaml) | `limit`, `cursor`, `fields` |
| [`AskKB`](src/traits/_index.yaml) | `limit` |
| [`SearchKB`](src/traits/_index.yaml) | `limit`, `cursor`, `fields` |
| [`Knowledge`](src/traits/_index.yaml) | `limit`, `cursor`, `fields` |
| [`FetchUrl`](src/traits/kb_ingest/_index.yaml) | See the operation schema |
| [`EmbedContent`](src/traits/kb_ingest/_index.yaml) | See the operation schema |
| [`DeleteContent`](src/traits/kb_ingest/_index.yaml) | See the operation schema |
| [`SelectKB`](src/traits/kb_ingest/_index.yaml) | See the operation schema |

### Host requirements

Bind these exact requirement IDs through the module’s dependency declaration
or Hub plan. Existing explicit bindings take precedence over defaults.

| Requirement | Declared default |
| --- | --- |
| [`kickside.knowledge:api_router`](src/_index.yaml) | Host supplies the value |
| [`kickside.knowledge:ui_server`](src/_index.yaml) | Host supplies the value |
| [`kickside.knowledge.security:user_security_scope`](src/security/_index.yaml) | `kickside.security.groups:members` |

## Links

- [KickSide](https://kickside.ai)
- [Module authoring](https://github.com/kicksideai/docs/blob/main/building-modules/index.md)
- [Wippy documentation](https://wippy.ai)
- [Wippy Hub](https://hub.wippy.ai/kickside/knowledge)

## License

[KickSide Community License 1.0](LICENSE). Vendored dependencies retain their own licenses.
