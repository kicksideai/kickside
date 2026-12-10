# Port config field editors

A port declares an ordinary editor on a flat config field, for example
`config_schema: { resource_id: { type: string, picker: wc-resource-picker, role: editor } }`.
The tag resolves through the existing Wippy view component loader.

- Reuse the per-field `picker` dispatch in [SchemaForm.vue](platform/widgets/ui/src/multiselect/app/SchemaForm.vue#L214) and the registry/event bridge in [WcMount.vue](platform/widgets/ui/src/app/WcMount.vue#L46).
  An editor receives the whole current `config` and a one-field `schema`. It emits
  `change` or `config-changed` with `{ [fieldKey]: value }`. The form applies that field
  and gives sibling editors the updated config. Keep the existing schema-form picker adapter.
- `role: editor` opts out of instance selection. A lone legacy `picker` still selects the
  instance, with or without `role: primary`. Keep the one-selector validation in
  [binding_validation.lua](platform/automation/src/binding_validation.lua#L313),
  mirror it in [ports.ts](platform/widgets/ui/src/app/ports.ts#L43) and exclude ordinary
  editors from event source instance requirements in [engine/ports.lua](platform/automation/src/engine/ports.lua#L327).
- Render source options even when no instance picker exists in
  [SourceInstance.vue](platform/automation/ui/src/trigger-config/app/SourceInstance.vue#L34).
  Installed triggers retain their structural locks and allow explicitly declared editors.
- Share the schema form for destination editors in
  [SyncCreateDestination.vue](platform/sync/ui/src/app/SyncCreateDestination.vue#L55).
  On manage, expose the declared editors while keeping destination selection locked.
  [Sync reconfigure](platform/sync/src/sync.lua#L292) accepts config for the installed port.
  A destination preset by the owner keeps its existing lock.

Cover two-editor source and sink fixtures, legacy selector compatibility, sibling
updates and edit-mode locks. Run UI tests, SQLite and PostgreSQL suites, and lint.
