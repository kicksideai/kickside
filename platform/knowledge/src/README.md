# kickside/knowledge

Knowledge bases for the KickSide engine — KB registry, the document/graph
engine contract, ingestion/injection workers, concept-graph enrichment, and a
user-facing CRUD API.

## What it owns

- **Contracts** (`kickside.knowledge:*`)
  - `knowledge_bases` — the global registry that creates/finds/lists/deletes
    KBs as components and manages their feed sources, with rollback metadata on
    reversible operations.
- **Registry** — the canonical binding for `knowledge_bases`.
- **Lifecycle ownership** — every KB deletion goes through `knowledge_bases`,
  which deletes placement dependents before submitting the KB to its engine's
  deletable teardown and component removal. Higher-level
  packages may reference a KB, but they do not own or intercept its lifecycle.
  Deletion checks DELETE access on every placement descendant before changing
  any component, then deletes descendants children-first through the component
  service. Each kind's `kickside.contract:deletable` binding tears down its data.
  A denied child or failed teardown stops KB deletion with a conflict and the
  number of children already removed. Only readable blockers are identified;
  invisible children produce a generic conflict with no id. Children remain
  attached until deleted; none move to the root. Traversal is iterative, checks
  a 30-second deadline before every read and delete, and rejects trees above
  1,000 descendants before any deletion, asking the caller to delete in parts.
- **Engine seam** — the model-agnostic `kb_store_lifecycle` contract that the
  knowledge control plane uses to create/read/update/delete a KB engine's
  per-component store row. Node/edge/embedding/summary/graph operations never
  cross this seam. The engine owns its storage schema and binds the lifecycle contract.
- **Workers** — ingestion/injection (`injection`). Concept-graph enrichment,
  digest, and node/graph reading belong to the KB engine.
- **Agent surface** — KB memory recall, query/ingest tools, a Knowledge Manager
  trait for engine discovery and KB lifecycle, and a `wippy.agent:memory`
  binding (`agent`, `traits`).
  The engine-neutral KB Reader uses QueryKB to return compact ranked passages,
  then re-reads a selected passage in digest-checked UTF-8 content pages. The
  engine's chunk policy owns the evidence; selected pages retain line breaks,
  tables, and attribute/value pairs.
  The Knowledge Manager tool is available through that trait in agent chat. It
  intentionally declares no MCP scopes, so Keeper's strict MCP dispatcher does
  not expose it to non-root MCP sessions.
- **HTTP API** — list/create/get/update/delete KBs, share + list access, ingest
  content/url, delete content by external identity, upload tokens, and search.

## Authorization

Handlers perform **no authentication or coarse authorization**. The host mounts
the endpoints on a router with `token_auth` + `endpoint_firewall`; the firewall
enforces the endpoint capability and returns 401/403. In-code checks use the
runtime primitives only: `component.validate_access(id, component.ACCESS.*)` for
per-KB domain access, and the published `kickside.users.persist:user_repo` seam
for the share user-existence check. The access-listing endpoint reads
`component_access` directly via `kickside.component.persist:component_reader`.

## Dependencies

- `kickside/component` — KBs are components; lifecycle, meta, access context, and
  the component reader all flow through `kickside.component:*`.
- `kickside/uploads` — document ingestion + upload tokens.
- `wippy/dataflow` — injection + enrichment dataflows.
- `wippy/agent`, `wippy/llm` — agent context/memory binding and embedding +
  extraction models.
- `kickside/contract` — the `embeddable` / `queryable` / `deletable` /
  `content_provider` contracts the KB provider bindings implement.

The module persists KBs as components through `kickside.component`; engine-owned
storage remains behind each engine's contracts. Its HTTP endpoints attach to the
required `api_router`, which must enforce auth + endpoint_firewall.

## Adding a KB engine

Add one `registry.entry` with `meta.type = kickside.kb_engine` per public
`kb_type`. The entry is the routing contract: declare `impl_id`,
`query_binding`, `store_contract` and `store_binding` (the binding of the store
contract that serves this engine's rows; empty uses the contract's default
binding), UI tags, stats labels, and default config there. The knowledge control plane resolves
create, read/list, query, delete, and source projection from that descriptor
instead of branching on engine names.

Knowledge detail responses return stored configuration overrides in `config`.
An empty override map is a JSON object. Engine defaults are resolved when used.

Engines may set `store_stats_batch: true` on a descriptor with a named store
binding. The existing `get_store` operation then returns a complete `stats`
object with the detail row when asked for `stats = true`, and statistics alone
for the authorized page of `component_ids`. REST and Knowledge tool lists
group that page by binding. A present empty snapshot yields zero counts.
Stores that have not opted in retain the existing public metadata fallback.
For an opted-in component still awaiting a store, the read returns its identity
while leaving the statistics absent. The catalog uses metadata notifications
to refresh the authorized snapshot for the affected IDs.

Engines that support durable content ingestion declare source projections in
the descriptor. Those workers materialize canonical KB content events into the
engine’s storage. Public content writes go through the KB-owned thread;
source materialization does not add a public store-mutation contract.

Ask uses the selected `analysis_model` for synthesis and defaults to
`class:fast` when the setting is omitted or empty. `false` disables answers.
Search analysis requires a named model. Document summarization uses its own model.
The Ask response contains `success`, `query`, `answer`, `results`, and `count`.
`results` contains the ranked source passages, including their IDs and metadata.
When answers are disabled or no model is assigned to the default `class:fast`, Ask returns
the query results with `mode: "query"` and a short explanation in `answer`.
MCP AskKB includes that explanation and numbered passages in its `answer` text
and returns the same source records in `sources`.
Ask reports that no answer was found if retrieval returns no passages and no
agent will run. An agentic query can continue retrieving when its initial search
is empty.
Generated synthesis answers cite these passages with one-based references such
as `[1]`; the reference identifies `results[0]` in the JSON response. The API
does not declare a separate top-level `citations` field.
Ask returns generation errors to the caller, including blank provider responses.
An agentic failure does not invoke a second answering driver. Configuration reads
and retrieval errors are propagated before generation.
