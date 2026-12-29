-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local fixture = require("fixture")

local M = {
    ACCESS = { READ = 1 },
}

function M.list(opts)
    local o = type(opts) == "table" and opts or {}
    fixture.record_repo_list({
        published_only = o.published_only,
        limit = o.limit,
        offset = o.offset,
        id = o.id,
        include_interface = o.include_interface,
        include_published_interface = o.include_published_interface,
        include_published_description = o.include_published_description,
        include_preview = o.include_preview,
        include_runs = o.include_runs,
    })
    local all = fixture.repo_rows()
    local filtered = {}
    if type(o.id) == "string" and o.id ~= "" then
        for _, row in ipairs(all) do
            if row.id == o.id then
                filtered[#filtered + 1] = row
                break
            end
        end
        all = filtered
    end
    local limit = o.limit or 25
    local offset = o.offset or 0
    local finish = math.min(#all, offset + limit)
    local next_offset = finish < #all and finish or nil
    local out = {}
    for i = offset + 1, finish do
        local row = all[i]
        if not o.published_only or (tonumber(row.published_version) or 0) > 0 then
            out[#out + 1] = row
        end
    end
    return out, nil, next_offset
end

function M.require_access(_id, _mask)
    fixture.record_require_access()
    return nil
end

return M
