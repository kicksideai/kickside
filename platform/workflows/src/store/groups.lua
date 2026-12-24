-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- User-defined workflow folders (groups) and per-workflow organization metadata.
-- Folders organize workflows 1-to-1; deleting a folder clears group_id on members
-- and never deletes workflows.

local store_state = require("store_state")
local uuid = require("uuid")

local MAX_GROUP_NAME = 60
local MAX_DESCRIPTION = 280
local ALLOWED_COLORS: { [string]: boolean } = {
    coral = true,
    blue = true,
    emerald = true,
    amber = true,
    violet = true,
    slate = true,
}

local function trim(s: any): string
    if type(s) ~= "string" then return "" end
    return (s:gsub("^%s+", ""):gsub("%s+$", ""))
end

local function normalize_color(raw: any): (string?, error?)
    if raw == nil or raw == "" then return "slate", nil end
    if type(raw) ~= "string" then
        return nil, errors.new({ kind = errors.INVALID, message = "folder color must be a string" })
    end
    local c = trim(raw):lower()
    if not ALLOWED_COLORS[c] then
        return nil, errors.new({ kind = errors.INVALID, message = "unsupported folder color: " .. c })
    end
    return c, nil
end

local function normalize_name(raw: any): (string?, error?)
    local name = trim(raw)
    if name == "" then
        return nil, errors.new({ kind = errors.INVALID, message = "folder name is required" })
    end
    if #name > MAX_GROUP_NAME then
        return nil, errors.new({ kind = errors.INVALID, message = "folder name must be at most 60 characters" })
    end
    return name, nil
end

local function in_clause(count: number, start_idx: number): string
    local placeholders: { string } = {}
    for i = 1, count do
        placeholders[i] = "$" .. tostring(start_idx + i - 1)
    end
    return table.concat(placeholders, ",")
end

return function(M: any, I: any)
    local T = I.T
    local now, query, exec = I.now, I.query, store_state.exec

    function M.list_groups(h: any): (any?, error?)
        local rows, err = query(h,
            "SELECT id, name, color, sort_order, created_by, created_at, updated_at FROM "
            .. T.GROUPS .. " ORDER BY sort_order ASC, LOWER(name) ASC, id ASC", {})
        if err then return nil, err end
        local out: { any } = {}
        for _, row in ipairs(rows or {}) do
            local r: any = row
            out[#out + 1] = {
                id = tostring(r.id or ""),
                name = tostring(r.name or ""),
                color = tostring(r.color or "slate"),
                sort_order = tonumber(r.sort_order) or 0,
                created_by = r.created_by,
                created_at = r.created_at,
                updated_at = r.updated_at,
            }
        end
        return out, nil
    end

    function M.get_group(h: any, group_id: string): (any?, error?)
        local rows, err = query(h,
            "SELECT id, name, color, sort_order, created_by, created_at, updated_at FROM "
            .. T.GROUPS .. " WHERE id = $1 LIMIT 1", { group_id })
        if err then return nil, err end
        local r: any = type(rows) == "table" and rows[1] or nil
        if not r then return nil, nil end
        return {
            id = tostring(r.id or ""),
            name = tostring(r.name or ""),
            color = tostring(r.color or "slate"),
            sort_order = tonumber(r.sort_order) or 0,
            created_by = r.created_by,
            created_at = r.created_at,
            updated_at = r.updated_at,
        }, nil
    end

    function M.create_group(h: any, name_raw: any, color_raw: any, actor_id: string?): (any?, error?)
        local name, nerr = normalize_name(name_raw)
        if nerr or not name then return nil, nerr end
        local color, cerr = normalize_color(color_raw)
        if cerr or not color then return nil, cerr end

        local order_rows, oerr = query(h, "SELECT COALESCE(MAX(sort_order), -1) AS max_order FROM " .. T.GROUPS, {})
        if oerr then return nil, oerr end
        local next_order = (tonumber(type(order_rows) == "table" and order_rows[1] and (order_rows[1] :: any).max_order) or -1) + 1

        local id = uuid.v4()
        local ts = now()
        local ierr = exec(h,
            "INSERT INTO " .. T.GROUPS .. " (id, name, color, sort_order, created_by, created_at, updated_at) "
            .. "VALUES ($1, $2, $3, $4, $5, $6, $7)",
            { id, name, color, next_order, actor_id, ts, ts })
        if ierr then return nil, ierr end
        return {
            id = id,
            name = name,
            color = color,
            sort_order = next_order,
            created_by = actor_id,
            created_at = ts,
            updated_at = ts,
        }, nil
    end

    function M.update_group(h: any, group_id: string, patch: any): (any?, error?)
        if type(group_id) ~= "string" or group_id == "" then
            return nil, errors.new({ kind = errors.INVALID, message = "folder id is required" })
        end
        local existing, gerr = M.get_group(h, group_id)
        if gerr then return nil, gerr end
        if not existing then
            return nil, errors.new({ kind = errors.NOT_FOUND, message = "folder not found" })
        end
        local p: any = type(patch) == "table" and patch or {}
        local name = existing.name
        local color = existing.color
        local sort_order = existing.sort_order

        if p.name ~= nil then
            local n, nerr = normalize_name(p.name)
            if nerr or not n then return nil, nerr end
            name = n
        end
        if p.color ~= nil then
            local c, cerr = normalize_color(p.color)
            if cerr or not c then return nil, cerr end
            color = c
        end
        if p.sort_order ~= nil then
            local so = tonumber(p.sort_order)
            if not so or so ~= math.floor(so) then
                return nil, errors.new({ kind = errors.INVALID, message = "sort_order must be an integer" })
            end
            sort_order = so
        end

        local ts = now()
        local uerr = exec(h,
            "UPDATE " .. T.GROUPS .. " SET name = $1, color = $2, sort_order = $3, updated_at = $4 WHERE id = $5",
            { name, color, sort_order, ts, group_id })
        if uerr then return nil, uerr end
        existing.name = name
        existing.color = color
        existing.sort_order = sort_order
        existing.updated_at = ts
        return existing, nil
    end

    function M.delete_group(h: any, group_id: string): (boolean, error?)
        if type(group_id) ~= "string" or group_id == "" then
            return false, errors.new({ kind = errors.INVALID, message = "folder id is required" })
        end
        local existing, gerr = M.get_group(h, group_id)
        if gerr then return false, gerr end
        if not existing then
            return false, errors.new({ kind = errors.NOT_FOUND, message = "folder not found" })
        end
        local clear_err = exec(h,
            "UPDATE " .. T.STATE .. " SET group_id = NULL WHERE group_id = $1", { group_id })
        if clear_err then return false, clear_err end
        local del_err = exec(h, "DELETE FROM " .. T.GROUPS .. " WHERE id = $1", { group_id })
        if del_err then return false, del_err end
        return true, nil
    end

    function M.set_workflow_group(h: any, workflow_id: string, group_id: any): (string?, error?)
        local normalized: string? = nil
        if group_id ~= nil and group_id ~= "" then
            if type(group_id) ~= "string" then
                return nil, errors.new({ kind = errors.INVALID, message = "group_id must be a string or null" })
            end
            local existing, gerr = M.get_group(h, group_id)
            if gerr then return nil, gerr end
            if not existing then
                return nil, errors.new({ kind = errors.NOT_FOUND, message = "folder not found" })
            end
            normalized = group_id
        end
        local gate_err = exec(h,
            "INSERT INTO " .. T.STATE .. " (workflow_id, group_id) VALUES ($1, $2) "
            .. "ON CONFLICT(workflow_id) DO UPDATE SET group_id = excluded.group_id",
            { workflow_id, normalized })
        if gate_err then return nil, gate_err end
        return normalized, nil
    end

    function M.set_workflow_description(h: any, workflow_id: string, raw_desc: any): (string?, error?)
        if raw_desc ~= nil and type(raw_desc) ~= "string" then
            return nil, errors.new({ kind = errors.INVALID, message = "description must be a string" })
        end
        local desc = trim(raw_desc or "")
        if #desc > MAX_DESCRIPTION then
            return nil, errors.new({ kind = errors.INVALID, message = "description must be at most 280 characters" })
        end
        local gate_err = exec(h,
            "INSERT INTO " .. T.STATE .. " (workflow_id, description) VALUES ($1, $2) "
            .. "ON CONFLICT(workflow_id) DO UPDATE SET description = excluded.description",
            { workflow_id, desc })
        if gate_err then return nil, gate_err end
        return desc, nil
    end

    -- Single indexed GROUP BY query for ACL-scoped folder counts (zero N+1 even at 500+ workflows).
    -- Chunks IN clauses at 250 IDs if an actor owns >250 workflows so SQLite bind limits are never hit.
    function M.group_counts(h: any, accessible_ids: { string }): (any?, error?)
        local counts: { [string]: number } = {}
        local ungrouped = 0
        if #accessible_ids == 0 then
            return { by_group = counts, ungrouped = 0 }, nil
        end
        local matched_in_state = 0
        local CHUNK = 250
        for start = 1, #accessible_ids, CHUNK do
            local slice: { string } = {}
            for i = start, math.min(#accessible_ids, start + CHUNK - 1) do
                slice[#slice + 1] = accessible_ids[i]
            end
            local rows, err = query(h,
                "SELECT group_id, COUNT(*) AS cnt FROM " .. T.STATE
                .. " WHERE workflow_id IN (" .. in_clause(#slice, 1) .. ") GROUP BY group_id",
                slice)
            if err then return nil, err end
            for _, row in ipairs(rows or {}) do
                local r: any = row
                local cnt = tonumber(r.cnt) or 0
                matched_in_state = matched_in_state + cnt
                local gid = r.group_id
                if type(gid) == "string" and gid ~= "" then
                    counts[gid] = (counts[gid] or 0) + cnt
                else
                    ungrouped = ungrouped + cnt
                end
            end
        end
        -- Workflows that have never emitted a definition event have no row in workflow_def_state yet;
        -- they belong to ungrouped.
        local missing_state = #accessible_ids - matched_in_state
        if missing_state > 0 then ungrouped = ungrouped + missing_state end
        return { by_group = counts, ungrouped = ungrouped }, nil
    end

    -- Filter an ACL-checked workflow ID list by group_id (or "__ungrouped__") in 1 batched query.
    function M.filter_ids_by_group(h: any, accessible_ids: { string }, group_id: string): ({ string }?, error?)
        if #accessible_ids == 0 then return {}, nil end
        local is_ungrouped = group_id == "__ungrouped__"
        local keep: { [string]: boolean } = {}
        local CHUNK = 250
        for start = 1, #accessible_ids, CHUNK do
            local slice: { string } = {}
            for i = start, math.min(#accessible_ids, start + CHUNK - 1) do
                slice[#slice + 1] = accessible_ids[i]
            end
            if is_ungrouped then
                -- Workflows with non-empty group_id are excluded; everything else (NULL or no state row) stays.
                local assigned, err = query(h,
                    "SELECT workflow_id FROM " .. T.STATE
                    .. " WHERE workflow_id IN (" .. in_clause(#slice, 1) .. ")"
                    .. " AND group_id IS NOT NULL AND group_id <> ''",
                    slice)
                if err then return nil, err end
                local assigned_set: { [string]: boolean } = {}
                for _, row in ipairs(assigned or {}) do
                    assigned_set[tostring((row :: any).workflow_id or "")] = true
                end
                for _, id in ipairs(slice) do
                    if not assigned_set[id] then keep[id] = true end
                end
            else
                local params: { any } = { group_id }
                for _, id in ipairs(slice) do params[#params + 1] = id end
                local rows, err = query(h,
                    "SELECT workflow_id FROM " .. T.STATE
                    .. " WHERE group_id = $1 AND workflow_id IN (" .. in_clause(#slice, 2) .. ")",
                    params)
                if err then return nil, err end
                for _, row in ipairs(rows or {}) do
                    keep[tostring((row :: any).workflow_id or "")] = true
                end
            end
        end
        local ordered: { string } = {}
        for _, id in ipairs(accessible_ids) do
            if keep[id] then ordered[#ordered + 1] = id end
        end
        return ordered, nil
    end
end
