local M = {}
local counters = {}
local reject_open = false
local delete_error = nil
local remove_error = nil
local failures = {}
local envelope_failures = {}
local mkdir_allowed = false
local portable = true
local staging_absent = false
local tree = nil
local part_names = { "data/nodes.jsonl" }
local part_lens_override = nil
local data_offset_override = 0
local bundle_size_override = nil

local function parent_of(path)
    return string.match(path, "^(.*)/[^/]*$")
end

local function has_child(path)
    local t: any = tree
    local prefix = path .. "/"
    for entry in pairs(t.dirs) do
        if string.sub(entry, 1, #prefix) == prefix then return true end
    end
    for entry in pairs(t.files) do
        if string.sub(entry, 1, #prefix) == prefix then return true end
    end
    return false
end

local function add_file(path)
    local t: any = tree
    t.files[path] = true
end

function M.reset()
    counters = { assembled = 0, extracted = 0, created = 0, deleted = 0, removed = 0, written = 0, closed = 0 }
    reject_open = false
    delete_error = nil
    remove_error = nil
    failures = {}
    envelope_failures = {}
    mkdir_allowed = false
    portable = true
    staging_absent = false
    tree = nil
    part_names = { "data/nodes.jsonl" }
    part_lens_override = nil
    data_offset_override = 0
    bundle_size_override = nil
end

function M.part_lens(lens) part_lens_override = lens end
function M.get_part_lens() return part_lens_override end
function M.data_offset(offset) data_offset_override = offset end
function M.get_data_offset() return data_offset_override end
function M.bundle_size(size) bundle_size_override = size end

function M.counters() return counters end
function M.reject_open() reject_open = true end
function M.reject_delete(err) delete_error = err end
function M.reject_remove(err) remove_error = err end
function M.reject(stage, err) failures[stage] = err end
function M.reject_envelope(stage, env) envelope_failures[stage] = env end
function M.failure(stage) return failures[stage] end
function M.allow_mkdir() mkdir_allowed = true end
function M.nonportable() portable = false end
function M.has_portable() return portable end

-- Backs the staging storage with a directory tree that refuses to remove a
-- non-empty directory, and gives the portable component the named part files.
function M.tree(names)
    tree = { dirs = {}, files = {} }
    part_names = names
    portable = true
end
function M.part_names() return part_names end
-- Entries left in the tree; the shared "transfer" root holds every run and stays.
function M.leftovers()
    local t: any = tree
    local out = {}
    for path in pairs(t.dirs) do
        if path ~= "transfer" then out[#out + 1] = path end
    end
    for path in pairs(t.files) do out[#out + 1] = path end
    table.sort(out)
    return out
end

local function tree_methods()
    local t: any = tree
    return {
        mkdir = function(_self, path)
            if t.dirs[path] then return nil, errors.new({ kind = errors.ALREADY_EXISTS, message = "exists: " .. path }) end
            t.dirs[path] = true
            return true, nil
        end,
        isdir = function(_self, path) return t.dirs[path] == true, nil end,
        exists = function(_self, path) return t.dirs[path] == true or t.files[path] == true, nil end,
        remove = function(_self, path)
            counters.removed = counters.removed + 1
            if t.files[path] then
                t.files[path] = nil
                return true, nil
            end
            if not t.dirs[path] then return nil, errors.new({ kind = errors.NOT_FOUND, message = "absent: " .. path }) end
            if has_child(path) then
                return nil, errors.new({ kind = errors.INVALID, message = "directory not empty: " .. path })
            end
            t.dirs[path] = nil
            return true, nil
        end,
    }
end

-- The portable component's side: writes its part files below the staging path,
-- creating every ancestor directory the way a filesystem write does.
function M.write_parts(path, names)
    local t: any = tree
    for _, name in ipairs(names) do
        local full = path .. "/" .. name
        local acc = ""
        for seg in string.gmatch(parent_of(full) or "", "[^/]+") do
            acc = (acc == "") and seg or (acc .. "/" .. seg)
            t.dirs[acc] = true
        end
        add_file(full)
    end
end
function M.absent_staging() staging_absent = true end

function M.open_service()
    if reject_open then
        return nil, errors.new({ kind = errors.UNAVAILABLE, message = "component service unavailable" })
    end
    return M.service(), nil
end

local function base_storage()
    return {
        mkdir = function(_self, _path)
            if mkdir_allowed then return true, nil end
            if failures.mkdir then return nil, failures.mkdir end
            return nil, errors.new({ kind = errors.UNAVAILABLE, message = "directory backend unavailable" })
        end,
        remove = function(_self, _path)
            counters.removed = counters.removed + 1
            if staging_absent then return nil, errors.new({ kind = errors.NOT_FOUND, message = "staging path absent" }) end
            if remove_error then return nil, remove_error end
            return true, nil
        end,
        exists = function(_self, _path)
            if failures.exists then return nil, failures.exists end
            return not staging_absent, nil
        end,
        stat = function(_self, _path)
            if failures.stat then return nil, failures.stat end
            if bundle_size_override ~= nil then return { size = bundle_size_override }, nil end
            return { size = data_offset_override + #part_names * 2 }, nil
        end,
        writefile = function(_self, _path, _stream)
            counters.written = counters.written + 1
            if failures.write then return nil, failures.write end
            return true, nil
        end,
        open = function(_self, _path, _mode)
            if failures.open then return nil, failures.open end
            local read = false
            return {
                read = function()
                    if failures.read then return nil, failures.read end
                    if read then return nil, errors.new({ kind = errors.NOT_FOUND, message = "EOF" }) end
                    read = true
                    return "bundle bytes", nil
                end,
                close = function()
                    counters.closed = counters.closed + 1
                    if failures.close then return nil, failures.close end
                    return true, nil
                end,
            }, nil
        end,
    }
end

function M.storage()
    local storage: any = base_storage()
    if tree then
        for name, method in pairs(tree_methods()) do storage[name] = method end
    end
    return storage
end

function M.service()
    return {
        export = function(_self, args)
            if failures.export then return nil, failures.export end
            if envelope_failures.export then return envelope_failures.export, nil end
            return { success = true, component_id = args.component_id,
                impl_id = "fixture:portable", shell = {}, has_portable = tree ~= nil }, nil
        end,
        import = function(_self, _args)
            if failures.import then return nil, failures.import end
            if envelope_failures.import then return envelope_failures.import, nil end
            counters.created = counters.created + 1
            return { success = true, component_id = "imported-component" }, nil
        end,
        delete = function(_self, args)
            assert(args.component_id == "imported-component")
            counters.deleted = counters.deleted + 1
            if delete_error then return nil, delete_error end
            return { success = true }, nil
        end,
    }
end

function M.assembled() counters.assembled = counters.assembled + 1 end
function M.extracted(destination)
    counters.extracted = counters.extracted + 1
    if tree and destination then add_file(destination) end
end

return M
