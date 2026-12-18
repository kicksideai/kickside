-- The automation identity writer (design v4 §6.2; IDENTITY-1 §2, §5): the
-- identity command's executor applies a selected execution identity through
-- it from any frame (the operator's call, the drive's round, the dispatcher).
--   write(args) -- runs under its own system identity, the trusted deferred
--                  owner that resolves the operator's live frame (self
--                  selection, rechecked by the Users resolver) and calls apply
--                  there
--   apply(args) -- under the operator's frame: the component's
--                  SET_EXECUTION_IDENTITY, which checks ADMIN, may_act_as and
--                  the identity generation fence and records the audit row
-- args = { component_id, operator_id, principal, request_id,
-- expected_identity_generation }.

local component = require("component")
local execution_identity = require("execution_identity")
local references = require("declaration_references")
local authority = require("declaration_authority")
local registry = require("registry")
local errors = require("errors")

local command = require("command")
local sql = require("sql")
local types = require("types")
local support = require("engine_support")

local M = {}

M.OWNER = "kickside.automation:identity_writer"
local APPLY = "kickside.automation:identity_apply"
local PROBE = "kickside.automation:round_access_probe"
local GRANT = "kickside.component.binding:grant_subtree_func"
-- Read and write: what a round needs on the automation root.
local READ_WRITE = 3

type Map = { [string]: any }

-- The writer over its seams; the module-level write binds the real modules.
function M.new(dependencies: any): any
    local component = dependencies.component
    local execution_identity = dependencies.execution_identity
    local references = dependencies.references
    local authority = dependencies.authority
    local registry = dependencies.registry
    local command = dependencies.command
    local sql = dependencies.sql
    local types = dependencies.types
    local support = dependencies.support

    local function write(args: any): (any?, error?)
        local a: Map = type(args) == "table" and args or {}
        local operator, operator_err = execution_identity.principal_of_key(a.operator_id)
        if operator_err or not operator then return nil, operator_err end
        local db, db_err = sql.get(types.db_id())
        if db_err or not db then
            return nil, errors.new({kind = errors.UNAVAILABLE, retryable = true,
                message = "automation database unavailable: " .. tostring(db_err)})
        end
        local pending, pending_err, reason = command.identity_pending(db, {
            automation_id = a.component_id, component_id = a.component_id, command_id = a.request_id,
            operator_id = a.operator_id, principal = a.principal,
            expected_identity_generation = a.expected_identity_generation, command_generation = a.command_generation,
        })
        db:release()
        if pending_err then return nil, pending_err end
        if not pending then return nil, errors.new({kind = errors.PERMISSION_DENIED, retryable = false, message = reason}) end
        local captured = pending.input.operator_identity
        local identity = captured or {
            version = execution_identity.VERSION,
            principal = operator,
            authorized_by = operator,
            component_id = a.component_id,
            captured_at = execution_identity.utc_now(),
        }
        local valid, identity_err = execution_identity.validate(identity)
        if not valid then return nil, identity_err end
        if (identity.component_id ~= nil and identity.component_id ~= a.component_id) or not execution_identity.same_principal(identity.principal, operator)
            or not execution_identity.same_principal(identity.authorized_by, operator) then
            return nil, errors.new({kind = errors.PERMISSION_DENIED, retryable = false,
                message = "identity command does not retain its authenticated operator"})
        end
        identity = support.copy_map(identity)
        identity.component_id = a.component_id
        local rows, rows_err = component.list_system({component_ids={a.component_id},limit=1})
        if rows_err then return nil, rows_err end
        if type(rows) ~= "table" or not rows[1] then
            return nil, errors.new({kind=errors.NOT_FOUND,message="automation component is unavailable"})
        end
        local kind, kind_err = registry.get(rows[1].impl_id)
        if kind_err then return nil, kind_err end
        if type(kind) ~= "table" then
            return nil, errors.new({kind=errors.INVALID,message="automation declaration kind is unavailable",
                details={error_kind="declaration"}})
        end
        local context, context_err = component.get_private_context(a.component_id)
        if context_err then return nil, context_err end
        local declared, declared_err = references.collect(type(kind.meta) == "table" and kind.meta.inputs or nil,
            type(context) == "table" and type(context._portable_input) == "table" and context._portable_input or {})
        if declared_err or not declared then return nil, declared_err end
        local selected = support.copy_map(identity)
        selected.principal = a.principal
        -- A different executor must be able to open the automation the way a round does (round/deliver.lua):
        -- the same function runs under its identity, so the two cannot drift.
        local other_executor = not execution_identity.same_principal(a.principal, operator)
        -- A selected install names its executor when the root has just been created: the operator, who holds ADMIN on
        -- it, gives the executor the access a round opens the root with, through the component's own grant.
        if a.grant_executor_access == true and other_executor then
            local granted, grant_err = execution_identity.run_as(identity, GRANT, {
                root_component_id = a.component_id,
                subject = {subject_id = a.principal.id, subject_type = "user"},
                access_mask = READ_WRITE,
            }, { deferred_owner = M.OWNER, execution_root = a.component_id })
            if grant_err then return nil, grant_err end
            if type(granted) ~= "table" or granted.success ~= true then
                return nil, errors.new({kind=errors.PERMISSION_DENIED,retryable=false,
                    message="the selected account cannot be given access to the automation: "
                        .. tostring(type(granted) == "table" and granted.error or "no answer"),
                    details={error_kind="access", missing="executor_access"}})
            end
        end
        if (a.require_root_write == true or a.grant_executor_access == true) and other_executor then
            local probed, probe_err = execution_identity.run_as(selected, PROBE, { automation_id = a.component_id },
                { deferred_owner = M.OWNER, execution_root = a.component_id })
            if probe_err or type(probed) ~= "table" or probed.success ~= true then
                local reason = probe_err or (type(probed) == "table" and type(probed.error) == "table" and probed.error.message) or "no answer"
                return nil, errors.new({kind=errors.PERMISSION_DENIED,retryable=false,
                    message="the selected account cannot run this automation (" .. tostring(reason)
                        .. "); give it a role and share the automation with it first",
                    details={error_kind="access", missing="executor_access"}})
            end
        end
        local valid, selected_err = authority.check(selected, execution_identity.actor_key(a.principal), declared, M.OWNER)
        if selected_err then return nil, selected_err end
        if not valid then
            return nil, errors.new({kind=errors.PERMISSION_DENIED,retryable=false,
                message="selected execution identity lacks a declared resource grant",details={error_kind="access"}})
        end
        return execution_identity.run_as(identity, APPLY, a, { deferred_owner = M.OWNER, execution_root = a.component_id })
    end

    return { write = write }
end

M.write = M.new({ component = component, execution_identity = execution_identity, references = references,
    authority = authority, registry = registry, command = command, sql = sql, types = types, support = support }).write

function M.apply(args: any): (any?, error?)
    local a: Map = type(args) == "table" and args or {}
    return component.set_execution_identity(a.component_id, a.principal, a.request_id, a.expected_identity_generation)
end

return M
