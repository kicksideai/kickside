-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The chat artifact of a run: a component tag artifact for <kickside-run-state>. Dataflow
-- links this library as its session_artifact and stores and announces what it builds, for
-- workflow runs, delegated agent runs and flow builder runs started from a chat.
-- A chat that requires tool approval shows agent content isolated, and the Host mounts
-- no component there; such a chat gets no run card and the call answers why.

local json = require("json")
local workflow_repo = require("workflow_repo")
local approval_projection = require("approval_projection")

type Map = { [string]: any }

local M = {}

M.SPECIFICATION = "wippy-component-tag-1.0"
M.TAG_NAME = "kickside-run-state"

local function str(value: any): string
    if type(value) == "string" then return value end
    return ""
end

local function workflow_title(workflow_id: string): string?
    if workflow_id == "" then return nil end
    local rows = workflow_repo.list({ id = workflow_id, limit = 1 })
    local row = type(rows) == "table" and rows[1] or nil
    if row and str(row.title) ~= "" then return row.title end
    return nil
end

-- The artifact content for a run: the tag with the props it reads its state from.
function M.content(dataflow_id: string, metadata: Map, title: string): (string?, string?)
    local props: Map = { ["dataflow-id"] = dataflow_id, title = title }
    local ref = type(metadata.flow_ref) == "table" and metadata.flow_ref or metadata.draft_ref
    if str(metadata.run_id) ~= "" and type(ref) == "table" and str(ref.id) ~= "" then
        props["run-id"] = metadata.run_id
        props["workflow-id"] = ref.id
    end
    local encoded, err = json.encode({
        specification = M.SPECIFICATION,
        wippy = { tagName = M.TAG_NAME },
        props = props,
    })
    if err then return nil, "Failed to encode run state content: " .. tostring(err) end
    return encoded, nil
end

-- The artifact that shows a run in its chat, { kind, title, content, meta }, or nil and
-- the reason the chat gets none.
function M.build(run: any): (Map?, string?)
    local protection, protection_err = approval_projection.artifact_field(run.session_id)
    if not protection then return nil, "Failed to read the chat's tool approval: " .. tostring(protection_err) end
    if protection.active then
        return nil, "This chat requires tool approval, and runs are not shown inline in such chats"
    end
    local metadata = type(run.metadata) == "table" and (run.metadata :: Map) or {}
    local ref = type(metadata.flow_ref) == "table" and metadata.flow_ref or metadata.draft_ref
    local title = str(metadata.title)
    if type(ref) == "table" then title = workflow_title(str(ref.id)) or title end
    if title == "" then title = "Run" end
    local content, content_err = M.content(run.dataflow_id, metadata, title)
    if not content then return nil, content_err end
    return {
        kind = "inline",
        title = title,
        content = content,
        meta = {
            content_type = "application/json",
            description = "Run state",
            status = "active",
            display_type = "inline",
        },
    }, nil
end

return M
