-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Every permission a role can be given carries a description.
local eval_runner = require("eval_runner")
local fs = require("fs")
local io = require("io")
local yaml = require("yaml")

-- The security module answers which permissions a role can be given; its own source is evaluated here.
local POLICY_VISIBILITY = "/platform/security/src/api/policy_visibility.lua"
local SKIPPED = {[".git"] = true, [".wippy"] = true, node_modules = true}

local function yaml_files(volume, directory: string, found: {string})
    local iterator, state = volume:readdir(directory)
    assert(iterator, "cannot read " .. directory)
    for entry in iterator, state do
        local path = directory .. "/" .. entry.name
        if entry.type == "directory" then
            if not SKIPPED[entry.name] then yaml_files(volume, path, found) end
        elseif path:match("%.yaml$") or path:match("%.yml$") then
            table.insert(found, path)
        end
    end
end

local function documents(contents: string): {string}
    local parts = {}
    local current = {}
    for line in (contents .. "\n"):gmatch("([^\n]*)\n") do
        if line:match("^%-%-%-%s*$") then
            table.insert(parts, table.concat(current, "\n"))
            current = {}
        else
            table.insert(current, line)
        end
    end
    table.insert(parts, table.concat(current, "\n"))
    return parts
end

local function described(meta): boolean
    for _, key in ipairs({"comment", "description"}) do
        if type(meta[key]) == "string" and meta[key]:find("%S") then return true end
    end
    return false
end

local function main()
    local volume, open_error = fs.get("app:repository")
    assert(volume, tostring(open_error))
    local visibility, visibility_error = volume:readfile(POLICY_VISIBILITY)
    assert(visibility, tostring(visibility_error))

    local files = {}
    yaml_files(volume, "/core", files)
    yaml_files(volume, "/platform", files)
    table.sort(files)

    local missing, checked = {}, 0
    for _, path in ipairs(files) do
        local contents, read_error = volume:readfile(path)
        assert(contents, tostring(read_error))
        if contents:find("security.policy", 1, true) then
            for _, part in ipairs(documents(contents)) do
                if part:find("%S") then
                    local document, decode_error = yaml.decode(part)
                    assert(not decode_error, path .. ": " .. tostring(decode_error))
                    for _, entry in ipairs(type(document) == "table" and document.entries or {}) do
                        if entry.kind == "security.policy" then
                            local meta = entry.meta or {}
                            local id = tostring(document.namespace or "") .. ":" .. entry.name
                            local assignable, eval_error = eval_runner.run({
                                source = visibility,
                                method = "is_assignable",
                                args = {{id = id, meta = meta}},
                            })
                            assert(not eval_error, path .. ": " .. tostring(eval_error))
                            if assignable then
                                checked = checked + 1
                                if not described(meta) then table.insert(missing, path:sub(2) .. ": " .. id) end
                            end
                        end
                    end
                end
            end
        end
    end

    assert(checked > 0, "No assignable permissions were found")
    assert(#missing == 0, "Missing permission descriptions:\n" .. table.concat(missing, "\n"))
    io.print("Checked " .. checked .. " assignable permissions")
    return 0
end

return {main = main}
