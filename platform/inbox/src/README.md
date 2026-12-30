# kickside/inbox

Central review/approval inbox. Action results, reminders, and notices land here
for human review.

- **Items** are thread events reduced by the owner inbox projection
  (`pending -> approved | rejected | dismissed | resolved`). Built-in actions
  use their specific status; other declared actions use `resolved`. There is no
  parallel count/log table; callers derive counts from the same projected item
  list.
- **Item types are declarative**: a module registers a `registry.entry` with
  `meta.type = inbox.item_type` carrying render metadata (`value`, `name`, `icon`,
  `category`, `component_tag`, `component_base_path`, and optional
  `action_owner: component`). The UI maps an item's
  `item_type` to the item type's web component — adding an item type needs no
  inbox change. The host owns pending action controls unless the declaration
  explicitly assigns them to its component. Item metadata cannot change that
  ownership. The bundled `notice` item type is the base reference to copy.
- **Public meta**: after Core commits the projection, its declared post-commit
  worker writes component-wide renderable summary counts to the user's singleton
  inbox component meta using flat, explicit `<thing>_count` fields
  (`pending_count`, `item_count`, `resolved_count`, `archived_count`,
  `unread_count`, `urgent_count`, `high_count`). `pending_count` is the
  actionable inbox badge.
- **Realtime**: the post-commit worker writes public meta, and the component engine emits
  `component.<id>` / `component.meta.changed`. The UI uses that canonical topic
  as its live invalidation signal and reloads the list from `/inbox`; there is no
  parallel inbox realtime topic.
- **Resolution consistency**: the canonical `inbox.item_type` declaration owns
  its allowed `actions`, optional side-effect-free `on_validate`, and optional
  idempotent `on_resolve`. Inbox invokes both callbacks synchronously under the
  resolver's actor and scope, and appends the one terminal `item.resolved` event
  only after they succeed. Item metadata is data, never executable binding
  authority. Because a callback may succeed immediately before an append fails,
  providers must bind the supplied stable `resolution_id` to exactly one action
  and form payload, make an identical retry idempotent, and reject a retry whose
  action or form differs. Inbox does not yet persist a terminal claim before
  invoking callbacks, so this provider contract is required. Pending items also
  resolve against the current live item-type declaration; declaration updates
  must remain backward-compatible with existing pending items until declaration
  version freezing is designed.
- **Workflow port**: `kickside.inbox.sink:inbox_item` is the canonical writable
  destination. It is a first-class `kickside.automation.port` backed by
  `kickside.inbox.sink:inbox_sink` and posts to the ambient actor's inbox.
  Workflow builders discover it from the same ports catalog as every other sink;
  there is no separate inbox dropdown/catalog path.

When a producer closes an item with a note that carries `metadata.status_label`
(plain text, one or two words), the list, the item's header and its footer show
that word instead of the status, for example `Expired` instead of `Resolved`.

The list shows an item's `metadata.preview` (plain text, one line) under its
title when the producer sets one, else the first text line of its Markdown
`content`.

Empty item `metadata` and submitted `form` values serialize as JSON objects
(`{}`), using map-capacity Lua tables at storage and response boundaries.

## API

| Method | Path | Purpose |
|---|---|---|
| GET | `/inbox` | list items (`id`, `status` = `pending\|resolved\|archived\|all`, `unread` = `true\|false`, `type`/`item_type`, `priority`, `q`, `page`, `limit`) |
| GET | `/inbox/item-types` | declared item types + render metadata |
| POST | `/inbox` | enqueue an item |
| POST | `/inbox/{id}/state` | update read/unread (`read: boolean`) and/or archive (`archived: boolean`) state |
| POST | `/inbox/bulk` | batch `mark_read`, `mark_unread`, `archive`, `unarchive`, `dismiss`, or `delete` (up to 100 caller-owned ids) |
| GET | `/inbox/{id}/files/{index}` | read attached file bytes as the current viewer |
| POST | `/inbox/{id}/{action}` | apply an action declared by the item's canonical item type |
| DELETE | `/inbox/{id}` | permanently remove an item |

## Agent Traits

| Trait | Tools | Purpose |
|---|---|---|
| `kickside.inbox.traits:inbox_submit` | `SubmitToInbox` | Escalate an item into the human review inbox. |
| `kickside.inbox.traits:inbox_reader` | `ListInboxItems`, `GetInboxItem` | Read, search, and inspect items in the caller's inbox. |
| `kickside.inbox.traits:inbox_manager` | `ListInboxItems`, `GetInboxItem`, `SubmitToInbox`, `UpdateInboxItems`, `ResolveInboxItem`, `DeleteInboxItem` | Read, submit, organize (read/unread, archive), and (approval-gated) resolve or delete inbox items. |

## Embedded Web Component Contract (`inbox.item_type`)

Any KickSide module can render custom Inbox items without modifying `kickside/inbox`
by declaring a `view.component` entry and a matching `inbox.item_type` entry with
`component_tag` (and optional `component_base_path`, `action_owner: "component"`).

When an item of that type is selected, the Inbox host loads `component_tag` via
`loadByTagName`, displays a loading placeholder until ready, and falls back to the
formatted native body if loading or mounting fails.

### Attributes & Properties Kept in Sync

The host sets both HTML attributes and structured JS properties on the custom element
and updates them reactively whenever the item changes:

| Attribute | JS Property | Value |
|---|---|---|
| `item-id` | `itemId` | Item ID |
| `item-type` | `itemType` | Declared `item_type` string |
| `title` / `item-title` | `itemTitle` | Item title |
| `content` | `content` | Markdown/text body |
| `data-meta` | `meta` | JSON-encoded metadata (attr) / parsed metadata object (prop) |
| `status` / `data-status` | `status` | `pending`, `approved`, `rejected`, `dismissed`, `resolved` |
| `action` / `data-action` | `action` | Committed resolution action (when resolved) |
| `priority` | `priority` | `low`, `normal`, `high`, `urgent` |
| `data-read` | `read` | `"true"`/`"false"` (attr) / boolean (prop) |
| `data-archived` | `archived` | `"true"`/`"false"` (attr) / boolean (prop) |
| `data-created-at` | `createdAt` | Unix seconds |
| `data-resolved-at` | `resolvedAt` | Unix seconds (when resolved) |
| `data-resolving` | `resolving` | `"true"` when an action is in flight |
| — | `item` | Full structured `Item` object |
| — | `form` | Submitted form object (when present) |
| — | `files` | Resolved file metadata array (when present) |

### Standard CustomEvents

Embedded web components may dispatch composed `CustomEvent`s on the host element:

- `inbox-resolve`: `{ id?: string, action: string, form?: Record<string, unknown> }`
- `inbox-mark-read`: `{ id?: string, read: boolean }`
- `inbox-archive`: `{ id?: string, archived: boolean }`
- `inbox-delete`: `{ id?: string }`
- `inbox-refresh`: `{}` — requests a fresh list/item reload from the Inbox host

Modules can also enqueue in-process via the `inbox_writer` library. Terminal
resolution always goes through `inbox_resolve`, which owns action validation and
callbacks before committing the event.

### What a notice shows

The `notice` body, also used by item types that declare no component, reads `content`
as Markdown and adds to it only what it recognises:

- A numbered list, a `- [ ]` list, or a bulleted list under a heading such as "Next
  steps" becomes rows to tick off. Ticks belong to the reader (profile field
  `inbox.ticked_rows`); they do not change the item.
- Each web address, email address, or in-app path in a row becomes a button on that row.
- A headed section of background longer than about 600 characters starts folded.
- The unchanged text is one click away under "Original text".

Content with none of these renders as plain Markdown. Two optional metadata keys show
an email conversation and a suggested reply:

```lua
metadata = {
  thread = { -- oldest first; only body is required
    { from = "Ada North <ada@acme.test>", date = "2026-01-05T09:00:00Z",
      subject = "Scope", body = "Plain text", url = "https://mail.example/1" },
  },
  draft = { to = "ada@acme.test", subject = "Re: Scope", body = "Plain text",
    url = "https://mail.example/draft/1" }, -- only body is required
}
```

Bodies are plain text. `url` opens a web address or an in-app path; anything else is
ignored, as is a malformed message or draft. The producer supplies these values: Inbox
reads no mailbox and sends nothing.

### Aggregate notices

The writable sink accepts optional `input.aggregate_key` and `input.source_id`
(also available in destination config). `source_id` names a component. One item
belongs to the tuple `(source_id, aggregate_key, ambient actor)` across deliveries.
The actor needs live READ access to that component on every write and read;
revoked or deleted sources hide their aggregate items from Inbox responses.
Items without `aggregate_key` keep their existing identity and resolution behavior.

An upsert with `status: pending` (the default) refreshes the title, body, priority
and metadata and reopens the aggregate. An upsert with `status: resolved`
explicitly closes it without requiring content. Both use existing `item.version`
events; resolution returns the writable contract's `updated` receipt. Resolving
an absent aggregate does not create an item. Replaying a delivery key has no new
effect, including after a later reopen. Supply a new `idempotency_key` for each
new snapshot and retain it for retries.

For example, call `kickside.inbox.sink:inbox_sink` through
`kickside.data:writable.write` with:

```lua
{ config = {}, sink_op = "upsert", origin = "review-source",
  idempotency_key = "review-snapshot-3",
  input = { source_id = component_id, aggregate_key = "pending-review",
    content = "3 files need review", metadata = { count = 3, link = "/review" } } }
```

When no work remains, send the same source and key with `status = "resolved"`
and a new delivery key. Inbox does not infer lifecycle from extension metadata.
In-process owners can use `inbox_writer.create({ aggregate_key = ..., source_id = ...,
item_type = ..., title = ..., ... })` and `inbox_writer.resolve_aggregate({
aggregate_key = ..., source_id = ..., idempotency_key = ..., metadata = ... })`.
The optional `metadata` of a resolution is the closing note of why the work
ended (for example `{ outcome = { state = "expired" } }`); its keys merge into
the item's metadata, so the item's renderer can show the outcome.
Source lifecycle resolution does not invoke human action callbacks. Human
actions still go through `inbox_resolve`; each refreshed aggregate version has
its own resolution identity so reopened work can receive a new decision.

### Reviews whose run ends

`inbox_writer.close(id, note)` closes a plain item of the current actor for its
producer; `note` merges into the metadata like the closing note above. A close and
an answer share the item's one resolution identity, so the first of them wins.

An Inbox review is closed this way when its wait ends without an answer: the step
times out, or the run is cancelled, fails or is stopped. The item then shows
`Timed out`, `Cancelled`, `Run failed` or `Run stopped`, and `metadata.closing_note`
carries the sentence the open item shows and an answer to it is refused with
(`inbox.closed`). A review left open by a run that ended before this behavior
existed is closed by the first answer to it, which is refused the same way.

### Inbox reviews after upgrade

An Inbox review goes to the person running the Flow. Owner-addressed notices
still use the Inbox writer under the owner identity authorized by the producer.
The review step retains the same run correlation and approve/reject result.

Saved review configurations keep their existing `assignee` value. An empty value
or a saved value matching the Flow runner continues to work. A new run with a
different saved assignee stops at the review step before creating an item. Open
the step, choose **Use Flow runner**, and publish the revised Flow. Headless
builders can remove `assignee` from the step's configuration before publishing.

Previously delivered, durably parked reviews remain in their original Inbox.
Only their recorded recipient can submit the decision. The upgrade leaves
historical items and Flow versions in place. An interrupted run whose review had
not finished arming follows the same validation as a new review.

## Files

Item creation, the Inbox sink, SubmitToInbox, and review Block config accept optional
`files: [{component_id, context?, title?}]` references. This reuses the generic
`content_provider` reference shape; for example, an upload reference uses
`component_id: "kickside.uploads:content_provider"` and `context: {upload_id: "..."}`.
References grant no access. Page queries return attachment counts and the existing
content-event version without calling providers or exposing references. The selected
reading view uses `GET /inbox?id=…&status=all` to resolve `get_info` under the viewer's
actor and scope, returning only filename, content type, size, and the provider's
optional `view_url`. Inaccessible references return `{locked: true}`. A metadata
outage affects the file section's manual retry, while the Inbox and item actions
remain available. Content versions invalidate the selected file metadata even when
the attachment count is unchanged.
Resolution responses return the committed outcome without file references or
provider reads, so unavailable preview storage cannot fail an approved decision.
The shared resource viewer fetches preview bytes through the item file endpoint,
which invokes `get_content` under the current viewer identity on every request.
Existing items without files retain their behavior. Content versions that omit
`files` preserve existing references; an explicit empty list removes them. No data
migration is required.
