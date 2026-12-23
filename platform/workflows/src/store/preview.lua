-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Strict structural-allowlist Mini-DAG preview builder computed on save/publish.
-- Security invariant: NEVER reads or serializes node.config, prompts, webhook URLs,
-- secrets, credentials, connection IDs, headers, expressions, note bodies, or raw refs.
-- Produces a bounded JSON snapshot (<= 1024 bytes, <= 12 nodes, <= 24 edges).

local json = require("json")

local M = {}

local MAX_NODES = 12
local MAX_EDGES = 24
local MAX_LABEL_LEN = 40
local MAX_BYTES = 1024

local ALLOWED_BRANCH = {
    ["true"] = "true",
    ["false"] = "false",
    ["error"] = "error",
    failed = "error",
}

local function sanitize_label(raw: any, max_len: number): string
    if type(raw) ~= "string" then return "" end
    -- Strip control characters and angle brackets so labels are pure plain text.
    local s = raw:gsub("%c", " "):gsub("[<>]", ""):gsub("%s+", " "):gsub("^%s+", ""):gsub("%s+$", "")
    if #s > max_len then s = s:sub(1, max_len) end
    return s
end

-- Map real KickSide workflow node kinds + block ref prefix onto the strict 8-value
-- icon category allowlist. The ref itself is never stored in the output.
local function allowlisted_kind(node: any): string
    local kind = tostring(type(node) == "table" and node.kind or "")
    if kind == "start" then return "trigger" end
    if kind == "finish" or kind == "error" then return "end" end
    if kind == "branch" or kind == "cycle" or kind == "for_each" or kind == "combine" then return "condition" end
    if kind == "flow" then return "subflow" end
    if kind == "block" then
        local ref = tostring(type(node) == "table" and node.ref or ""):lower()
        if ref:find("agent", 1, true) or ref:find("llm", 1, true) then return "agent" end
        if ref:find("inbox", 1, true) or ref:find("review", 1, true) or ref:find("decision", 1, true) or ref:find("approval", 1, true) then
            return "review"
        end
        if ref:find("code", 1, true) or ref:find("script", 1, true) or ref:find("tool", 1, true) or ref:find("query", 1, true) then
            return "tool"
        end
        return "action"
    end
    return "action"
end

local function default_label_for(kind: string, k: string): string
    if kind == "start" then return "Start" end
    if kind == "finish" then return "Finish" end
    if kind == "error" then return "Error" end
    if kind == "branch" then return "Condition" end
    if kind == "cycle" then return "Loop" end
    if kind == "for_each" then return "For each" end
    if kind == "combine" then return "Combine" end
    if kind == "flow" then return "Workflow" end
    if k == "agent" then return "Agent" end
    if k == "review" then return "Review" end
    if k == "tool" then return "Tool" end
    return "Step"
end

local function clamp_int(v: number, lo: number, hi: number): number
    if v ~= v then return lo end -- NaN guard
    local n = math.floor(v + 0.5)
    if n < lo then return lo end
    if n > hi then return hi end
    return n
end

local function ordered_node_list(nodes: any, node_order: any): { any }
    local by_id: { [string]: any } = {}
    local fallback_ids: { string } = {}
    if type(nodes) == "table" then
        for key, n in pairs(nodes) do
            if type(n) == "table" then
                local id = tostring(n.id or key or "")
                if id ~= "" and not by_id[id] then
                    by_id[id] = n
                    fallback_ids[#fallback_ids + 1] = id
                end
            end
        end
    end
    table.sort(fallback_ids)
    local out: { any } = {}
    local seen: { [string]: boolean } = {}
    if type(node_order) == "table" then
        for _, raw_id in ipairs(node_order) do
            local id = tostring(raw_id or "")
            if by_id[id] and not seen[id] then
                seen[id] = true
                out[#out + 1] = by_id[id]
            end
        end
    end
    for _, id in ipairs(fallback_ids) do
        if not seen[id] then
            seen[id] = true
            out[#out + 1] = by_id[id]
        end
    end
    return out
end

local function ordered_edge_list(edges: any, edge_order: any): { any }
    local by_id: { [string]: any } = {}
    local fallback_ids: { string } = {}
    if type(edges) == "table" then
        for key, e in pairs(edges) do
            if type(e) == "table" then
                local id = tostring(e.id or key or "")
                if id ~= "" and not by_id[id] then
                    by_id[id] = e
                    fallback_ids[#fallback_ids + 1] = id
                end
            end
        end
    end
    table.sort(fallback_ids)
    local out: { any } = {}
    local seen: { [string]: boolean } = {}
    if type(edge_order) == "table" then
        for _, raw_id in ipairs(edge_order) do
            local id = tostring(raw_id or "")
            if by_id[id] and not seen[id] then
                seen[id] = true
                out[#out + 1] = by_id[id]
            end
        end
    end
    for _, id in ipairs(fallback_ids) do
        if not seen[id] then
            seen[id] = true
            out[#out + 1] = by_id[id]
        end
    end
    return out
end

-- Build normalized 0..100 coordinates from saved layout positions (or simple horizontal
-- fallback when a workflow has no saved layout coordinates yet).
local function normalize_positions(selected: { any }, layout: any): { { x: number, y: number } }
    local raw: { { x: number, y: number } } = {}
    local min_x, max_x = math.huge, -math.huge
    local min_y, max_y = math.huge, -math.huge
    local any_layout = false
    local lay = type(layout) == "table" and layout or {}
    for i, node in ipairs(selected) do
        local id = tostring(node.id or "")
        local p = lay[id]
        if type(p) == "table" and tonumber(p.x) ~= nil and tonumber(p.y) ~= nil then
            any_layout = true
            local x = tonumber(p.x) :: number
            local y = tonumber(p.y) :: number
            raw[i] = { x = x, y = y }
            if x < min_x then min_x = x end
            if x > max_x then max_x = x end
            if y < min_y then min_y = y end
            if y > max_y then max_y = y end
        else
            raw[i] = { x = (i - 1) * 100, y = 50 }
        end
    end
    local out: { { x: number, y: number } } = {}
    if not any_layout then
        local count = #selected
        for i = 1, count do
            local x = count <= 1 and 50 or clamp_int(((i - 1) / (count - 1)) * 100, 0, 100)
            out[i] = { x = x, y = 50 }
        end
        return out
    end
    -- Detect vertical TB layout (span_y significantly larger than span_x) and project
    -- horizontally so mini landscape previews read cleanly left-to-right!
    local span_x = max_x - min_x
    local span_y = max_y - min_y
    local transpose = span_y > span_x * 1.25
    for i = 1, #selected do
        local r = raw[i]
        local nx = span_x > 1 and ((r.x - min_x) / span_x) * 100 or 50
        local ny = span_y > 1 and ((r.y - min_y) / span_y) * 100 or 50
        if transpose then
            out[i] = { x = clamp_int(ny, 0, 100), y = clamp_int(nx, 0, 100) }
        else
            out[i] = { x = clamp_int(nx, 0, 100), y = clamp_int(ny, 0, 100) }
        end
    end
    return out
end

-- Build strict-allowlist preview table + bounded JSON string (<= 1024 bytes).
function M.build(nodes: any, edges: any, layout: any, node_order: any?, edge_order: any?): (any, string)
    local all_nodes = ordered_node_list(nodes, node_order)
    local all_edges = ordered_edge_list(edges, edge_order)
    local total_nodes = #all_nodes
    local total_edges = #all_edges
    if total_nodes == 0 then
        return { n = 0, e = 0, nodes = {}, edges = {} }, "{}"
    end

    local selected: { any } = {}
    local idx_by_id: { [string]: number } = {}
    local limit = math.min(total_nodes, MAX_NODES)
    for i = 1, limit do
        local node = all_nodes[i]
        selected[i] = node
        idx_by_id[tostring(node.id or "")] = i - 1 -- 0-based index for compact edges
    end

    local coords = normalize_positions(selected, layout)
    local out_nodes: { any } = {}
    for i = 1, #selected do
        local node = selected[i]
        local kind = tostring(node.kind or "")
        local k = allowlisted_kind(node)
        local label = sanitize_label(node.title, MAX_LABEL_LEN)
        if label == "" then label = default_label_for(kind, k) end
        out_nodes[i] = {
            id = "n" .. tostring(i),
            k = k,
            l = label,
            x = coords[i].x,
            y = coords[i].y,
        }
    end

    local out_edges: { any } = {}
    for _, edge in ipairs(all_edges) do
        if #out_edges >= MAX_EDGES then break end
        local src = idx_by_id[tostring(edge.source_id or "")]
        local dst = idx_by_id[tostring(edge.target_id or "")]
        if src ~= nil and dst ~= nil then
            local port = tostring(edge.source_port or ""):lower()
            local br = ALLOWED_BRANCH[port]
            if br then
                out_edges[#out_edges + 1] = { src, dst, br }
            else
                out_edges[#out_edges + 1] = { src, dst }
            end
        end
    end

    local payload: any = {
        n = total_nodes,
        e = total_edges,
        nodes = out_nodes,
        edges = out_edges,
    }
    local encoded, err = json.encode(payload)
    if err or type(encoded) ~= "string" then
        return { n = total_nodes, e = total_edges, nodes = {}, edges = {} }, "{}"
    end

    -- Enforce hard <= 1024-byte ceiling deterministically.
    if #encoded > MAX_BYTES then
        for _, n in ipairs(out_nodes) do
            if type(n.l) == "string" and #n.l > 16 then n.l = n.l:sub(1, 16) end
        end
        encoded = json.encode(payload) or "{}"
    end
    while #encoded > MAX_BYTES and #out_edges > 0 do
        table.remove(out_edges)
        encoded = json.encode(payload) or "{}"
    end
    while #encoded > MAX_BYTES and #out_nodes > 1 do
        table.remove(out_nodes)
        encoded = json.encode(payload) or "{}"
    end
    if #encoded > MAX_BYTES then
        return { n = total_nodes, e = total_edges, nodes = {}, edges = {} }, "{}"
    end

    return payload, encoded
end

function M.decode(raw: any): any?
    if type(raw) ~= "string" or raw == "" or raw == "{}" then return nil end
    local parsed, err = json.decode(raw)
    if err or type(parsed) ~= "table" then return nil end
    if type(parsed.nodes) ~= "table" then return nil end
    return parsed
end

M.MAX_NODES = MAX_NODES
M.MAX_EDGES = MAX_EDGES
M.MAX_LABEL_LEN = MAX_LABEL_LEN
M.MAX_BYTES = MAX_BYTES

return M
