-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The document an engine holds, stated by a test in the component's metadata.
local sql = require("sql")
local json = require("json")

local function held(kb_id: string): any
    local db = assert(sql.get("app:db"))
    local found, err = db:query("SELECT value FROM kickside_component_meta WHERE component_id=$1 AND key='fixture_document'", {kb_id})
    db:release()
    if err then error(tostring(err)) end
    return found[1] and assert(json.decode(found[1].value)) or {exists = false}
end

local function version(input: any): any
    local document = held(input.kb_id)
    return {exists = document.exists, external_version = document.external_version}
end

local function matches(input: any): any
    local document = held(input.kb_id)
    return {current = document.exists and document.publication_id == input.publication_id}
end

return {version = version, matches = matches}
