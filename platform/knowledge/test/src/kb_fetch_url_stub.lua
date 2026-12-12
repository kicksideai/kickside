-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

-- Seams for the kb_ingest fetch_url fixture: the HTTP origin, the KB access
-- gate and the extraction model. Each case installs its own behaviour.
local M = {}

M.ACCESS = { READ = "read", WRITE = "write" }

function M.query(): (any, any?)
    return { { meta = { class = "knowledge_base" } } }, nil
end

function M.get(_url: string?): (any?, any?)
    return nil, "fetch stub was not configured"
end

function M.call(target: string, url: string): (any?, any?)
    assert(target == "kickside.knowledge.traits.kb_ingest:fetch_public_url")
    return M.get(url)
end

function M.open(): (any?, string?)
    return {}, nil
end

function M.generate(): (any?, string?)
    return nil, "extraction stub was not configured"
end

return M
