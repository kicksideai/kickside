# KickSide Uploads

KickSide-owned upload API, storage pipeline, preview endpoints, file-management
traits, default upload type declarations, and derived artifact storage.

## What it provides

- Upload API, durable core-job submission, upload tokens, and status callbacks.
- Default `upload.type` registry entries for text, images, and documents.
- **Processors**:
  `kickside.uploads.text:processor`,
  `kickside.uploads.images:processor`, and
  `kickside.uploads.documents:processor`. They run after the native upload
  completes and write upload artifacts.
- Repositories for original upload records, deduplicated artifact blobs, and
  artifact aliases.

## Boundary

`kickside/uploads` owns upload persistence, processor routing, and upload
artifact policy. Pure converters, such as `kickside/doc2md`, stay below this
layer and are imported by upload processors.

## File persistence

`kickside.uploads:uploads.store_file` stores an authenticated owner's bytes and upload
record with completed storage and no processing intent. It uses the same identity,
storage and type resolution path as `upload_file`, and creates an independent record
so it cannot suppress ingestion through content deduplication. `upload_file` keeps
content deduplication and queues the declared ingestion pipeline. Result snapshots
use `store_file` so storing a permitted tool result does not require access to
another component or start jobs.

## Component-owned originals

Modules with asset lifecycle management call
`kickside.uploads:adopt_component_upload({upload_id, component_id, version_id, lease_until})`
with the authenticated uploader and destination component WRITE. Uploads copies
the completed original, up to 25 MiB, into a new immutable version and returns
its `upload_id`. Personal upload retention stays independent. The caller reserves
the version ID and a UTC lease of at most 15 minutes before the call and keeps
the reservation until collection finishes. Uploads verifies the source checksum
when available. The configured Uploads volume opens the exact staging address
exclusively before the copy. The write uses that open handle. Collection fences
future opens and unlinks the file before dropping its record.

Trusted component workers with durable source authorization use
`kickside.uploads:component_assets.copy_completed_upload(request, authorize)` to copy
through the same reservation and checksum path after the uploader's access
ends. The worker needs `uploads.asset.copy` on the destination component with
the owner implementation in the policy context. It supplies the source upload
ID, component ID, reserved version, implementation, lease deadline in
milliseconds and byte limit. The predicate receives the filename, MIME type,
public metadata and whether the upload has a root completion callback. A pending source
returns a retryable conflict with code `upload_pending`.

Consumers open `kickside.uploads:content_provider` with the version ID as
`upload_id`. The raw descriptor includes the destination `source_ref.component_id`,
SHA-256, MIME type and size. Metadata, content and the original download require
component READ. The module's retention worker uses
`kickside.uploads:reap_component_upload({component_id, version_id, owner_impl})`, which checks
the stored owner and implementation and safely acknowledges an already absent version.

## Upload lifecycle and completion callbacks

An upload moves through storage, processing, and completion:

1. The client or module submits bytes: `POST /uploads` (multipart), the presigned
   flow (`POST /uploads/presigned`, then `POST /uploads/complete`), or
   `kickside.uploads:uploads.upload_file(actor_id, data, filename, size, mime_type, storage_id, metadata, parent_upload_id)`.
   A presigned URL is signed for the declared `size` and lives one hour, or
   the shorter number of seconds given in `expires_in`; a longer request gets one
   hour. `expires_at` states when the URL ends. A value that is not a positive
   number is refused with 400. `POST /uploads/complete`
   compares the declared size with the stored object: `409 upload_not_received` means
   the PUT has not finished and complete can be repeated, `400 size_mismatch` deletes
   the upload, and `503 storage_unavailable` means the storage could not be asked,
   which needs `s3:GetObject`. Without `s3:ListBucket` S3 answers 403 for an object that
   is not there yet, so an unfinished upload is answered with 503 too.
   `uploads.complete_s3_upload` takes the `object_key` that was issued for the upload, or none.
2. Uploads stores the original and queues the processing pipeline that the
   matching `upload.type` declares (text extraction, Markdown conversion, OCR,
   archive expansion). Each stage writes artifacts; the primary artifact holds
   the readable text an agent or Knowledge base consumes.
3. When processing settles as `completed` or `error`, Uploads runs every
   completion callback attached to the upload.

`POST /uploads` returns `{ success: true, uuid, component_id }`. When the
same user uploads bytes that already belong to an existing upload, the response
returns that upload's `uuid` and includes `deduped: true`. A newly created upload
omits `deduped`.

Each completed stage records its outcome in private upload metadata under the
current job lease. Automatic retries of that job skip the completed prefix and
enter the first incomplete stage. A new processing job, including a user-requested
retry, starts every stage. Stages that succeed without producing all required
outputs return `completed = false`; later stages may run, but the completed prefix
cannot advance past the unfinished stage. An absent `completed` field preserves
the successful-stage contract. The execution limit applies independently to each attempt.

A stage that cannot read a file for want of a model or a module returns
`success = true` and its reason code as `metadata._missing_text`. The upload completes and
keeps the file. While it has no text, `missing_text_reason` in the upload, its content and
`view_files` says why, and the same bytes uploaded again are processed again. Uploads owns
the sentences; a code it does not know gets a general one. `transcriber_missing`,
`transcriber_unavailable` and `model_missing` are also read from `asr_error` and `ocr_error`.

Stage artifact writes reuse the upload's role and ordinal slots. Conversion
replaces primary content and its metadata, while automatic retries that skip
conversion preserve OCR's recorded per-page outcomes. Rendering reuses available
page images and writes only the missing pages. Artifact selection orders by
ordinal, creation time and artifact id, including installations with historical
duplicates. Immutable source artifacts remain addressable across source changes.
`create_artifact` keeps its existing append semantics for other callers.

For OCR, an extracted scan can supply a page when its declared MIME type is JPEG, PNG, GIF or WebP and it fits the image budget. A generic binary attachment or an oversized scan triggers a render of its PDF page. The original artifact remains available. Rendered pages start at the configured DPI and quality. Only a page exceeding the budget is rendered again. Its artifact records the effective DPI, quality and pixel dimensions.

`rasterize_max_bytes` defaults to 3932160 bytes before base64 encoding. `rasterize_max_long_edge` defaults to 2576 pixels. Set the latter to zero to disable the preferred edge limit. The downstream vision provider can still enforce its own limits.

The installation-wide `kickside.uploads.rasterize` setting
`rasterize_page_selection` applies to every upload. Its default, `sparse`, selects
pages with little or no extractable text. `all` also OCRs pages that already have
text, increasing model calls and slowing processing. A nonblank OCR result
replaces the selected page's text; failed or blank OCR keeps its existing text.
A blank result commits a blank page only when it has no usable text layer.
Changing the setting does not reprocess completed uploads. Incomplete stages
read the current policy on retry; a new processing job starts every stage.

Page-count failures produce one warning. When renderer failures leave pages
without images, the stage emits one warning with the affected page range and
the classification of a representative batch or page probe. Both warnings use
fixed messages and bounded error classifications.

Work that depends on a processed file attaches a completion callback instead of
polling upload status. A callback is an upload token minted by the module that
owns the follow-up work:

```lua
local execution_identity = require("execution_identity") -- kickside.execution:execution_identity
local upload_tokens = require("upload_tokens")           -- kickside.uploads.persist:upload_tokens

local identity = assert(execution_identity.capture_workload())
local row = assert(execution_identity.to_row(identity))
local upload_id = uuid.v4()
local token = assert(upload_tokens.pack({
    upload_id = upload_id,                    -- the record Uploads creates for these bytes
    function_id = "my.module:on_file_ready",  -- runs when processing completes
    on_error_id = "my.module:on_file_failed", -- optional; runs when processing fails
    actor_id = row.actor_id,
    actor_context = row.actor_context,
    params = { record_id = record_id },       -- returned to the callback unchanged
}))
```

Attach the token as the `upload_token` multipart field of `POST /uploads`, as
`upload_token` in the presigned or complete request body, or as
`metadata.__upload_token` for `upload_file`. Several tokens may be attached as
`metadata.__upload_tokens`.

Multipart `POST /uploads` returns HTTP 400 before storing the file when its
explicit `upload_token` is malformed or expired. If the field is omitted,
Uploads admits the file without a completion token.

Uploads admits a durable Jobs job under the identity frozen in the token once
per upload, token and outcome. The job may retry up to eight attempts, so the
callback must be idempotent. The function receives:

| Field | Value |
| --- | --- |
| `upload_id` | The processed upload |
| `status` | `completed` or `error` |
| `error` | The failure message when `status` is `error` |
| `mime_type`, `size`, `type_id` | The upload's detected type and size |
| `storage_id`, `storage_path` | Where the original is stored |
| `metadata` | Upload metadata without `_`-prefixed internal keys |
| `params` | The token's `params` |
| `trace_context` | The trace the token started |

Read derived content from the upload's artifacts (the primary artifact for
text) with the same authority. A failed upload without `on_error_id` runs no
callback.

A completion token binds the upload ID and disables content deduplication.
Identical bytes with a fresh token create a new upload and run processing again;
reusing an existing upload ID returns `CONFLICT`. An archive runs no callback
itself: each extracted member carries the archive's tokens, rebound to that
member, and runs them when it settles.

Knowledge ingestion uses this flow: `kickside.knowledge.api:upload_token` mints
a token for `kickside.knowledge.injection:on_upload_complete`, and the
Knowledge URL fetch tool attaches one before it stores fetched content.

## Deletion

Deleting a single upload publishes its deletion on the owner's Uploads thread.
Deleting an Uploads component or principal drains the stored owner's upload rows,
artifacts, bytes, and read model without provisioning a thread. Type-specific
delete stages that only cascade to another upload of the same owner can declare
`delete_scope: single_upload`. The owner sweep visits those uploads directly.
A universal `upload.delete_stage` can declare `owner_func` for owner teardown,
or `maintenance_func` for a narrow static-identity operation required on every
deletion. Either receives only `upload_id` and `owner_id` from the stored upload
row. When neither maintenance function applies, the ordinary `func` runs as
the recorded uploader. Stages without a maintenance entry retain their existing
uploader authority.

## Packed storage and delivery

Available starting with Uploads 0.3.2. The default storage adapter accepts
relative filesystem paths, `fs://<resource-id>/<path>` and
`s3://<resource-id>/<key>`. Relative paths use the record's `storage_id`; packed
paths name their native resource directly. Bind
`kickside.uploads:storage_runtime_policy` to the exact resources the host permits.
Packed locations are trusted storage metadata, not arbitrary client input.

Three deployment modes are supported with zero code changes:
1. **Local single-box (default):** `kickside.uploads.env:storage_s3` is empty; uploads,
   component assets, and derived artifacts persist on `storage_id` (`app:uploads`).
2. **Cluster with shared filesystem:** `storage_s3` stays empty and every node mounts
   a shared RWX volume at `app:uploads:directory`.
3. **Cloud cluster with S3 (zero node affinity for headless workers):** when
   `kickside.uploads.env:storage_s3` is set, Stage 1 (`upload_file`, `store_file`,
   `upload_delivery_file`, archive children, and `store_component_file`) and Stage 2
   derived artifacts (`artifact_content_repo.create_blob`) write directly to
   `s3://<storage_s3>/...`. Non-string streams (HTTP multipart) spool through ephemeral
   `.upload-write-*` scratch and stream to S3 as an `io.Reader` with guaranteed cleanup;
   headless workers read `s3://` via ephemeral `.upload-read-*` scratch deleted on close.

Successful processing stages may return `relocation = { storage_path = ..., blobs =
{ { blob_id = ..., storage_path = ... } } }`. Uploads rejects directories and
size mismatches, checks blob ownership, and commits new locations and private
cleanup intent in one database transaction. Cleanup rechecks live references
before deleting old bytes. A failed removal does not roll back the new locations;
its intent remains for processing retries or deletion. Cleanup preserves
concurrent metadata edits and does not advance public recency.

`kickside.uploads:uploads.delivery_url(upload_id, options)` returns a URL or an
error. Options include `audience` and `expires_in` (seconds). S3 uses a signed
object URL; filesystem content uses a tokened raw URL. The caller must authorize
read access to the upload or validate a trusted source relationship before
calling this internal helper: it does not perform that authorization itself.

The tokened raw URL is `/api/public/uploads/<upload_id>/raw?token=<read token>`.
Its router has no session and no endpoint firewall, so the link opens in a new
browser tab. The handler accepts only a valid, unexpired read token for that
upload and answers 401 for every other request. An artifact read token opens
`/api/public/uploads/<upload_id>/artifacts/<artifact_id>/raw` in the same way.
When the browser can show the response as a page, text is served as
`text/plain`; PDF, raster image, audio and video content keep their type; all
other content is a download. A `fetch` request (`Sec-Fetch-Dest: empty`) gets
the stored content type. The `/api/v1` raw endpoints still need a session.

A component-owned upload gets no read token: its link stays
`/api/v1/uploads/<upload_id>/raw` and needs a session.

Authorized original/artifact API responses expose `raw_url`. The default S3
expiry is 15 minutes; consumers obtain a fresh authorized response after expiry.
The raw endpoints also support S3 content. Cross-origin browser delivery needs
GET/HEAD access allowed by the object host. Opening a signed URL directly does
not guarantee the record's filename; the UI download action supplies its name.

Consumers using these capabilities must require Uploads >=0.3.2. An older
installed package satisfying a wildcard dependency does not provide them.

## Trusted reader and provider attachments

`kickside.uploads:trusted_reader` is a read-only library over any upload,
regardless of its owner: `info`, `provenance` (the upload's metadata as the
uploader wrote it, without the private keys the upload API also hides, such as
`__upload_token`), `primary_text` (converted text, cut UTF-8 safely at
`max_chars` bytes), `source_image` (the original artifact of an image upload,
`nil` for documents) and `image_bytes` (one image artifact of that upload). Like
`delivery_url`, it does not authorize the caller: the importing module must
check its own access rule and the upload's provenance (for example a key it
wrote into `att.metadata` when it ingested the file) before calling it.

`kickside.uploads:attachment_ingest.ingest(att)` accepts optional
`att.metadata`; it is stored on the upload, for example `__upload_token` (which
binds the upload UUID and its completion callback) and provenance keys. The
module's own `source`, `thread_id` and `external_message_id` always win. The
filename and content type come from `att`, else from the provider fetcher's
answer.

Both are available starting with Uploads 0.3.9. Consumers using them must
require Uploads >=0.3.9: an older installed package satisfying a wildcard
dependency has no `trusted_reader` entry and drops `att.metadata`.

## Upload artifact contract

The `upload.type` entries in [types/_index.yaml](types/_index.yaml),
[documents/_index.yaml](documents/_index.yaml), and
[archive/_index.yaml](archive/_index.yaml) declare supported extensions and pipelines.
Use `extension_mime_types` to associate a lowercase extension with its default
MIME type when the client omits the content type or sends a generic one. Use
`extensions` for extensions that select a pipeline without assigning a MIME type.
The generic MIME catch-all applies after a declared extension match.

The content provider, upload list and detail, and artifact listing expose an effective
`content_description` with `kind`, `mime_type`, `text_available`, and
`inline`. The original and any artifact linked to its bytes share the upload's
concrete MIME. A derived artifact describes its own bytes. The extension map and
artifact metadata identify content with a missing or generic MIME. A CSV or TSV
with a stored `text/plain` MIME has effective kind `table`. Inline support also
includes types declared by registered renderers. Extracted-only and trusted text
reads stream a bounded prefix and report the full byte length.

An explicit `get_content({max_size = ...})` limit applies to both the default
and raw reads. The response includes the returned byte count in `size`, the full
stored byte count in `total_size`, and whether it was `truncated`. Trusted image
reads reject images larger than the requested limit after a bounded storage read.

| Types | Declared output |
| --- | --- |
| `bat`, `ps1`, `rb`, `sql`, `toml`, `yaml`, `yml` | Primary text artifact containing the uploaded source |
| Word `dot`, SPSS `sav`, and other declared documents | Primary converted Markdown and the original source artifact |
| `svg` | Original SVG image artifact and original download; source-only |
| `zip` | Container with extracted child uploads, each linked to its parent archive; no container primary |

SVG is markup, so the `kickside/llm-ocr` contract deliberately excludes it from
raster-image OCR (see that module's README, Quick start). The artifact list prefers a
text primary when text is available. For SVG, `primary` identifies the original
`image/svg+xml` image artifact and its `content_description.text_available` is
`false`. The top-level `content_description` describes the uploaded source. The
paginated parts exclude source and primary artifacts. The upload metadata exposes
`primary_artifact_id`, and the artifact raw endpoint serves the original SVG bytes
under that ID.
The `ai_upload_svg` smoke scenario verifies the exact original image bytes and markup.

Without a completion token, upload records deduplicate identical bytes within one
owner's standalone uploads or within one parent archive. Separate archives retain separate child records and parent
provenance. Artifact blobs continue to share identical bytes independently of these records.


## Page images

`kickside.uploads:page_images` publishes `get_info({upload_id, cursor?, revision?})`
and `read_image({upload_id, page, revision, max_bytes?, max_width?, max_height?})`.
Each call uses the same original-read decision as `/raw`: actor and scope must
permit the uploads container READ or a protected readable reference. Ordinary
sessions keep their access; restricted scopes cannot use owner identity to bypass
this check. Existing holders of the uploads `module_access` policy can call the
capability, subject to that separate record check. Its page functions and libraries
use exact resource IDs in the runtime policy.

Discovery returns the source page count, at most 128 availability entries, limits,
and an opaque revision. `text_bound: true` and `text: {artifact_id, checksum}` appear
only when the primary text locator proves the current source checksum. Otherwise
`text_bound: false` omits text, and unproven text does not enter the revision.
Consumers requiring matching text and images must require `text_bound: true`.
Non-paged files return `not_paged`; paged formats without a renderer return
`unsupported`; children without a validated mapping return `page_mapping_unavailable`.

Reads accept one 1-based page and the discovery revision. Delivery ceilings are
4 MiB, 4096 pixels per side, PNG/JPEG; caller ceilings can only tighten them.
Source reads are bounded to 128 MiB. Matching proven full-page artifacts can be
reused; otherwise the installed rasterizer renders on demand. Images remain
request-scoped: no rendition cache, artifact, job or retention state is written.
There is no new HTTP endpoint. Cancellation leaves no generated image to clean up.

Ordinary document conversion and OCR rendering add an optional `source_checksum`
field to new primary-text and rendered-page artifact locators, including locators
returned by existing artifact APIs. Existing fields, processing selection, defaults
and settings remain unchanged. Historical locators remain readable; their unproven
text or rendition identity cannot establish a page-image source binding.

Renderer errors preserve kind, retryability and code. Unclassified older renderer
errors (a string or a message-only envelope) map to retryable
`UNAVAILABLE/page_render_failed`. Malformed classified envelopes are rejected.
An uncached PDF read invokes the adapter once. The current PDF API parses during
`open()` for page count and again during `render()`; removing those two parses
requires a converter API change. Uploads adds no separate count call to a read.

### Processing limits

The default hard ceiling `process_max_execution_ms` is 600000 ms (ten minutes).
`process_heartbeat_timeout_ms` defaults to 600000 ms (ten minutes). A processor
entry declares `meta.reports_progress: true` when it calls `jobs.heartbeat` through
the supplied `cancel_ref` between useful batches. A pipeline stage can declare
`reports_progress` directly; an explicit stage value overrides the processor.
Pipelines whose every stage declares progress support receive the job-wide
progress deadline and a default hard ceiling of 7200000 ms (two hours).

An existing explicit hard-ceiling override keeps its effective behavior. Setting
an explicit progress timeout opts that installation into progress deadlines for
compatible pipelines. Jobs already queued retain their captured limits; manual
retry captures current settings. A saved ceiling that differs from the current
setting also retains its original policy.

### Interrupted processing

A processing job that ends dead delivers its declared outcome and settles the
upload as failed. For uploads stranded by earlier releases, use Retry in the
processing preview. Retry preserves stored bytes and queues processing once when
the previous job is terminal or absent; pending or running work cannot restart.
This also supports earlier records without processing intents or job pointers.
A permanent failure to prepare a failure callback is recorded separately as
`callback_error` on the failure event; it does not undo the failed upload.

New attempts record terminal state, callback jobs, and the outcome event in
one transaction. Earlier workers could commit terminal storage separately.
Recovery can restore a provably unpublished outcome event from that storage.
If an earlier worker could have called an external integration, the recovered
event records the unverified delivery as `callback_error`. Already-published
outcomes keep their event and projection.
