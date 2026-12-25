# Workflows source

This package implements the optional visual Workflow definition, publish, and run lifecycle.
Its architecture and canonical vocabulary are documented in [`../README.md`](../README.md).

Workflow and Workflows are the product terms. Internal wire compatibility remains
`kickside.flow/v1`, `kind: "flow"`, `flow_ref`, `flow-id`, and `.flow.json`; these
identifiers must not be renamed or removed without an explicit versioned migration.

Reusable executable steps belong to the `kickside.block/v1` registry declaration contract.
Workflows consumes that contract; it does not define private node extension systems.

Block providers own their execution adapters and any configuration web components.
Workflows discovers those declarations at runtime and remains installable without any
particular provider.

## Readable outputs (`kickside.data:readable`)

`src/data/` binds `kickside.data:readable` at `kickside.workflows.data:readable`
(`list`, `describe`, `plan`, `query`, `lookup`). Each published Workflow visible under
the caller's `READ` ACL exposes `workflow:<workflow_id>` plus any top-level structured
Finish fields as `workflow:<workflow_id>.<field>`, backed by the latest completed
published run's Finish output. No foreign-module SQL or extra storage tables are used.

## Run completion

`run_sink.config.completion = {component_id, token_fields}` selects a typed
`kickside.workflows:run_completion.complete` receiver with launch-principal WRITE
authority before reservation. The declaration participates in admission hashing;
the resolved scalar token (1–16 distinct names of 1–128 bytes, finite values,
4096 encoded bytes total) is private in the existing creation payload.

The existing terminal publisher appends its deduplicated audit event, delivers
completion under the stored identity with live authorization through a function
with no added policies, and clears `terminal_event_pending` only after
`{acknowledged: true}`. Every terminal status
is delivered at least once, including immediate failures and recovered runs.
Claim, audit append, and acknowledgement stay outside the receiver frame.
Error byte cuts preserve complete UTF-8 characters and trim only an incomplete
final sequence. Failures remain pending; only `false` from Component's boolean
`kickside.component.system:exists` point lookup acknowledges target deletion as
a no-op. Receivers fence duplicates and validate domain token
fields. No new persistence, service, or reservation path is introduced. See the
module README for the exact callback envelope and deletion release prerequisite.

## A run in the chat

A workflow run started from a chat (the agent's `run_flow` tool), an agent's delegated run and a flow builder run show in the conversation as `<kickside-run-state>`, a component tag artifact built by `kickside.workflows.runs:run_state_artifact`,
which Workflows names as Dataflow's `session_artifact`. The card reads `GET /api/v1/workflow-runs/{dataflow_id}/state` once and again when the
run's dataflow announces a change; a step's output is read when the step is opened
(`GET /api/v1/workflow-runs/{dataflow_id}/steps/{node_id}`). Access: READ on the workflow of a workflow run, otherwise
the caller's own run. The agent reads the same state as text with WorkflowsRead `action=run_state`. A failure
carries its `code` (the cause's own code where the engine kept one); the card picks its sentence by that code and shows
the server's text behind Error details. The card renders in chats with tool approval on `wippy/session >=0.9.16` and Web Host `>=1.0.78`.
