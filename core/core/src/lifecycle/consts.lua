-- lifecycle consts: the system lifecycle reaper's shared vocabulary. The reaper is a
-- single scope:system component (a thread) owned by the system actor; a deletion is
-- reported as an event on its thread, and a projection on that thread fans the report
-- out by deleting every component the named owner still owns. No new machinery -- it is
-- a provisioned component-kind declaration + a projection + grants, riding the existing thread engine.

local autoinit = require("autoinit")

local M = {}

-- The declared framework actor that owns the lifecycle thread and supplies the
-- reaper's authority (execution_identity owns the shared exact inventory).
M.SYSTEM_ACTOR = "system:lifecycle"
M.SYSTEM_SCOPE = "wippy.security:process"

-- The provisioned class/id of the singleton lifecycle component (one global instance).
M.CLASS = "lifecycle"

-- Reserved component meta key recording an owner; list_system filters on it.
M.OWNER_META_KEY = "owner"

-- Deletion report event types appended to the lifecycle thread.
M.EVENT = {
    PRINCIPAL_DELETED = "kickside.lifecycle.events:principal.deleted",
    COMPONENT_DELETED = "kickside.lifecycle.events:component.deleted",
}

-- Registered name of the resident boot process.
M.BOOT_NAME = "kickside.core.lifecycle:boot_process"

-- Migration namespaces that own the tables boot convergence reads, followed
-- through every convergence path: core (threads, projections, retention),
-- component (components and their meta, read through the component query),
-- jobs (the projection cursors' jobs) and users (the Users scope resolver that
-- resolves a component's stored execution identity reads users, delegation
-- epochs, bot accounts, groups and profiles). Convergence waits until every
-- migration in these namespaces is applied; a namespace without registered
-- migrations has none pending, as when the application binds another scope
-- resolver.
M.CONVERGE_SCHEMA = {
    "kickside.core.migrations",
    "kickside.component.migrations",
    "kickside.core.jobs.migrations",
    "kickside.users.migrations",
}

-- A failed migrations wait other than its deadline is retried after this
-- pause.
M.SCHEMA_RETRY_MS = 1000

-- Deterministic id of the singleton lifecycle thread. A thread IS its component, so
-- this is both the component id (autoinit) and the thread id callers append to.
function M.thread_id(): string
    return autoinit.component_id(autoinit.SYSTEM_SCOPE_KEY :: string, M.CLASS) :: string
end

return M
