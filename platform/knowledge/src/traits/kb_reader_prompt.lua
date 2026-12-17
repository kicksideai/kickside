-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Knowledge Base Reader build func. Reads the attached base ids from the trait
-- context and names each base in the prompt; without an attached base it points
-- to discovery by name. Returns { prompt } appended to the trait's static prompt.

local component = require("component")

local LISTED = 10

local function base_name(svc: any, kb_id: string): string
    local result = svc:get({ component_id = kb_id })
    local meta = result and result.success and result.meta
    if type(meta) == "table" and type(meta.title) == "string" and meta.title ~= "" then
        -- A title is data written by whoever owns the base; it stays on its own line.
        return ((meta.title :: string):gsub("%s+", " "))
    end
    return kb_id
end

local function execute(_base_prompt: any, context: any): any
    local kb_ids = (type(context) == "table") and (context :: any).kb_ids or nil
    if type(kb_ids) ~= "table" or #(kb_ids :: any) == 0 then
        return { prompt = "No knowledge base is attached. Pass an exact accessible kb_id to QueryKB, or activate"
            .. " Knowledge Base Explorer, call FindKnowledgeBases with part of a base name in q, then call AskKB"
            .. " or SearchKB with the returned kb_id." }
    end

    local svc = component.get_service()
    local lines = { "Attached knowledge bases:" }
    for i, kb_id in ipairs(kb_ids :: { string }) do
        if i > LISTED then
            lines[#lines + 1] = string.format("- %d more", #(kb_ids :: any) - LISTED)
            break
        end
        local name = svc and base_name(svc, kb_id) or kb_id
        lines[#lines + 1] = string.format("- %s (kb_id %s)", name, kb_id)
    end
    lines[#lines + 1] = ""
    lines[#lines + 1] = "Answer any question about their content with QueryKB; omit kb_id to search all of them."
    return { prompt = table.concat(lines, "\n") }
end

return { execute = execute }
