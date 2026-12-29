-- The transfer orchestrator. Moves whole components (shell + backing data) between
-- environments as one KXB1 bundle. It owns the bundle format, the scratch storage,
-- and the import lifecycle; it stays dumb about any impl's internal tables — the
-- generic shell rides through component_service.export_component/import_component, and
-- data-bearing impls move their own rows through the kickside.contract:portable
-- instance contract (export / import_into). Internal id remapping below the component
-- lives in each impl; the orchestrator only threads the top-level component id_map.

local contract = require("contract")
local security = require("security")
local fs = require("fs")
local uuid = require("uuid")
local component = require("component")
local bundle = require("bundle")
local consts = require("consts")
local pio = require("portable_io")

local M = {}

local SERVICE = "kickside.component:component_service"
local PORTABLE = consts.PORTABLE_CONTRACT
local MAX_SAFE_BYTES = 9007199254740991 -- 2^53 - 1 (exact IEEE-754 integer bound)

-- Reject untrusted archive part names that could traverse outside the staging directory
-- or contain control/separator characters.
local function validate_part_name(name: any): (string?, error?)
    if type(name) ~= "string" or name == "" then
        return nil, errors.new({ kind = errors.INVALID, retryable = false,
            message = "invalid bundle part name: must be a non-empty string",
            details = { code = "transfer_invalid_part_name" } })
    end
    if string.sub(name, 1, 1) == "/" or string.sub(name, -1) == "/"
        or string.find(name, "\\", 1, true)
        or string.find(name, "[%z%c]") then
        return nil, errors.new({ kind = errors.INVALID, retryable = false,
            message = "invalid bundle part name: " .. name,
            details = { code = "transfer_invalid_part_name" } })
    end
    local pos = 1
    while pos <= #name do
        local slash = string.find(name, "/", pos, true)
        local seg = slash and string.sub(name, pos, slash - 1) or string.sub(name, pos)
        if seg == "" or seg == "." or seg == ".." then
            return nil, errors.new({ kind = errors.INVALID, retryable = false,
                message = "invalid bundle part name: " .. name,
                details = { code = "transfer_invalid_part_name" } })
        end
        if not slash then break end
        pos = slash + 1
    end
    return name, nil
end

local function safe_nonneg_int(raw: any): number?
    if type(raw) ~= "number" then return nil end
    if raw ~= raw or raw < 0 or raw ~= math.floor(raw) or raw == math.huge or raw > MAX_SAFE_BYTES then
        return nil
    end
    return raw
end

local function is_array(t: any): boolean
    if type(t) ~= "table" then return false end
    local count = 0
    for k, _ in pairs(t :: { [any]: any }) do
        if type(k) ~= "number" or k < 1 or k ~= math.floor(k) or k == math.huge then
            return false
        end
        count = count + 1
    end
    for i = 1, count do
        if (t :: { [any]: any })[i] == nil then return false end
    end
    return true
end

local function validate_part_len(raw: any): (number?, error?)
    local plen = safe_nonneg_int(raw)
    if plen == nil then
        return nil, errors.new({ kind = errors.INVALID, retryable = false,
            message = "invalid bundle part length",
            details = { code = "transfer_invalid_part_len" } })
    end
    return plen, nil
end

local function service()
    local def, err = contract.get(SERVICE)
    if err then return nil, err end
    if not def then return nil, errors.new({ kind = errors.UNAVAILABLE, message = "component service unavailable" }) end
    local with_actor, aerr = def:with_actor(security.actor())
    if aerr or not with_actor then return nil, aerr or errors.new({ kind = errors.PERMISSION_DENIED, message = "component service actor rejected" }) end
    local with_scope, serr = with_actor:with_scope(security.scope())
    if serr or not with_scope then return nil, serr or errors.new({ kind = errors.PERMISSION_DENIED, message = "component service scope rejected" }) end
    return with_scope:open()
end

-- Preserve structured service/contract failure envelopes (kind, retryable, details)
-- as typed errors so HTTP callers can classify 400/403/404/409/500 cleanly.
local function envelope_error(res: any, fallback: string): error
    if type(res) == "table" then
        local err_val = (res :: any).error
        if type(err_val) == "userdata" then
            return err_val :: error
        end
        local kind = type((res :: any).kind) == "string" and (res :: any).kind or errors.INTERNAL
        local message = (type(err_val) == "string" and err_val ~= "") and err_val or fallback
        local retryable = (res :: any).retryable
        local details = type((res :: any).details) == "table" and (res :: any).details or nil
        local spec: { [string]: any } = {
            kind = kind,
            message = message,
            details = details,
        }
        if type(retryable) == "boolean" then
            spec.retryable = retryable
        end
        return errors.new(spec) :: error
    end
    return errors.new({ kind = errors.INTERNAL, message = fallback }) :: error
end

local function rollback(svc, created)
    for i = #created, 1, -1 do
        local result, err = svc:delete({ component_id = created[i] })
        if err then return nil, err end
        if not result or result.success ~= true then
            return nil, envelope_error(result, "component deletion returns no result")
        end
    end
    return true, nil
end

-- stage(files, dirs, run, path) records a staged file together with every directory
-- between it and the run directory, so removing the staging removes whatever tree an
-- impl lays out below its path.
local function stage(files, dirs, run, path)
    files[#files + 1] = path
    local dir = string.match(path, "^(.*)/[^/]*$")
    while dir and #dir >= #run do
        for _, known in ipairs(dirs) do
            if known == dir then return end
        end
        dirs[#dirs + 1] = dir
        dir = string.match(dir, "^(.*)/[^/]*$")
    end
end

local function rmtree(storage, files, dirs)
    local function remove(path)
        local present, lookup_err = storage:exists(path :: string)
        if lookup_err then return nil, lookup_err end
        if present == false then return true, nil end
        return storage:remove(path :: string)
    end
    for _, path in ipairs(files) do
        local _, err = remove(path)
        if err then return nil, err end
    end
    table.sort(dirs, function(a, b) return #a > #b end)
    for _, d in ipairs(dirs) do
        local _, err = remove(d)
        if err then return nil, err end
    end
    return true, nil
end

-- Recursively remove any files or subdirectories left under `root` (for example,
-- partial part files written by a portable export adapter that errored before
-- returning its manifest). Falls back cleanly when a mock storage lacks `readdir`.
local function remove_dir_tree(storage: any, root: string): (boolean?, any?)
    if type(storage.readdir) ~= "function" then return true, nil end
    local present, exists_err = storage:exists(root)
    if exists_err then return nil, exists_err end
    if present == false then return true, nil end
    local is_dir, dir_err = storage:isdir(root)
    if dir_err then return nil, dir_err end
    if is_dir then
        local iter, iter_state = storage:readdir(root)
        if not iter then return nil, iter_state end
        local names: { string } = {}
        for item in iter, iter_state do
            if type(item) == "table" and type(item.name) == "string" and item.name ~= "" then
                names[#names + 1] = item.name
            end
        end
        for _, name in ipairs(names) do
            local _, child_err = remove_dir_tree(storage, root .. "/" .. name)
            if child_err then return nil, child_err end
        end
    end
    return storage:remove(root)
end

-- export(component_ids) -> (info, err). ADMIN on each component is enforced by
-- export_component; READ is enough to stream the impl's own data. Each component's
-- portable data is staged to scratch FILES, then STREAM-assembled into one bundle file
-- (256KB window, so any size packs without buffering the whole thing). Returns
-- info = { storage_id, path, size, files, dirs }; the caller streams `path` to the
-- client and then calls M.discard(info). Staging is kept here -- the bundle must
-- outlive this call to be streamed -- and removed only on error.
function M.export(component_ids)
    if type(component_ids) ~= "table" or #component_ids == 0 then
        return nil, errors.new({ kind = errors.INVALID, retryable = false, message = "component_ids required" })
    end

    local svc, serr = service()
    if not svc then return nil, serr end

    -- Authorize and export every component shell BEFORE opening scratch storage so
    -- unauthorized or nonexistent component requests never touch the filesystem.
    local shells = {}
    for _, cid in ipairs(component_ids) do
        local shell_res, shell_err = svc:export({ component_id = cid })
        if shell_err then return nil, shell_err end
        if not shell_res or not shell_res.success then
            return nil, envelope_error(shell_res, "component export fails")
        end
        shells[#shells + 1] = { cid = cid, res = shell_res }
    end

    local storage_id = consts.scratch_storage()
    local storage, ferr = fs.get(storage_id)
    if ferr then return nil, ferr end
    if not storage then return nil, errors.new({ kind = errors.UNAVAILABLE, message = "scratch storage unavailable" }) end
    local run = "transfer/export-" .. uuid.v7()

    local files = {}
    local dirs = {}
    local function fail(msg: any)
        local _, cleanup_err = rmtree(storage, files, dirs)
        if cleanup_err then return nil, cleanup_err end
        local _, tree_err = remove_dir_tree(storage, run)
        if tree_err then return nil, tree_err end
        return nil, msg
    end

    local components = {}
    for _, item in ipairs(shells) do
        local cid = item.cid
        local shell_res = item.res

        local parts = {}
        if shell_res.has_portable then
            local inst, oerr = component.open(cid :: string, component.ACCESS.READ, PORTABLE)
            if not inst then return fail(oerr) end

            local path = run .. "/" .. cid
            local data_res, data_err = inst:export({ storage_id = storage_id, path = path })
            if data_err then return fail(data_err) end
            if not data_res or not data_res.success then
                return fail(envelope_error(data_res, "data export fails"))
            end

            local rels = (data_res.manifest and data_res.manifest.files) or {}
            for _, rel in ipairs(rels) do
                local safe_rel, rel_err = validate_part_name(rel)
                if not safe_rel then return fail(rel_err) end
                local full = path .. "/" .. safe_rel
                stage(files, dirs, run, full)
                local st, stat_err = storage:stat(full)
                if stat_err then return fail(stat_err) end
                parts[#parts + 1] = { name = safe_rel, path = full, len = (st :: any).size }
            end
        end

        components[#components + 1] = {
            component_id = shell_res.component_id,
            impl_id = shell_res.impl_id,
            shell = shell_res.shell,
            has_portable = shell_res.has_portable,
            parts = parts,
        }
    end

    local bundle_path = run .. "/bundle.kxb"
    stage(files, dirs, run, bundle_path)
    local parent_ok, parent_err = pio.ensure_parent(storage, bundle_path)
    if not parent_ok then return fail(parent_err) end
    local ok, berr = bundle.write_bundle(storage, bundle_path, components)
    if not ok then return fail(berr) end

    local bst, stat_err = storage:stat(bundle_path)
    if stat_err then return fail(stat_err) end
    return {
        storage_id = storage_id,
        path = bundle_path,
        size = (bst :: any).size,
        files = files,
        dirs = dirs,
    }, nil
end

-- discard(info): remove the staged bundle + part files + dirs once it has been streamed.
function M.discard(info: any)
    if type(info) ~= "table" then return nil, errors.new({ kind = errors.INVALID, message = "transfer staging info required" }) end
    local storage_id = type(info.storage_id) == "string" and info.storage_id or consts.scratch_storage()
    local storage, err = fs.get(storage_id)
    if err then return nil, err end
    if not storage then return nil, errors.new({ kind = errors.UNAVAILABLE, message = "scratch storage unavailable" }) end
    return rmtree(storage, (info :: any).files or {}, (info :: any).dirs or {})
end

-- import_file(storage, bundle_path, opts) -> (result, err). opts: { slot_values,
-- parent_id }. Streams the bundle from a file: reads only the header + manifest, then
-- pulls each component's parts by byte range into scratch and replays them through the
-- portable contract -- bounded memory at any bundle size. Atomic across the batch: any
-- failure rolls back every component created in this call.
function M.import_file(storage, bundle_path, opts)
    opts = type(opts) == "table" and opts or {}
    local storage_id = type(opts.storage_id) == "string" and opts.storage_id ~= ""
        and opts.storage_id or consts.scratch_storage()
    local hdr, herr = bundle.read_header(storage, bundle_path)
    if not hdr then return nil, herr end

    local data_offset = safe_nonneg_int((hdr :: any).data_offset)
    if data_offset == nil then
        return nil, errors.new({ kind = errors.INVALID, retryable = false,
            message = "invalid bundle data offset",
            details = { code = "transfer_invalid_manifest" } })
    end

    local hdr_components = (hdr :: any).components
    if not is_array(hdr_components) then
        return nil, errors.new({ kind = errors.INVALID, retryable = false,
            message = "invalid bundle components list",
            details = { code = "transfer_invalid_manifest" } })
    end

    -- Validate every manifest part entry and declared byte length before creating any
    -- components or writing scratch files so truncated/corrupted bundles fail fast.
    local total_part_bytes = 0
    for _, c in ipairs(hdr_components :: { any }) do
        if type(c) ~= "table" then
            return nil, errors.new({ kind = errors.INVALID, retryable = false,
                message = "invalid bundle component entry",
                details = { code = "transfer_invalid_manifest" } })
        end
        local cparts = (c :: any).parts
        if cparts ~= nil and not is_array(cparts) then
            return nil, errors.new({ kind = errors.INVALID, retryable = false,
                message = "invalid bundle parts list",
                details = { code = "transfer_invalid_manifest" } })
        end
        for _, p in ipairs((cparts or {}) :: { any }) do
            if type(p) ~= "table" then
                return nil, errors.new({ kind = errors.INVALID, retryable = false,
                    message = "invalid bundle part entry",
                    details = { code = "transfer_invalid_part_name" } })
            end
            local _, name_err = validate_part_name((p :: any).name)
            if name_err then return nil, name_err end
            local plen, len_err = validate_part_len((p :: any).len)
            if len_err then return nil, len_err end
            if (plen :: number) > MAX_SAFE_BYTES - total_part_bytes then
                return nil, errors.new({ kind = errors.INVALID, retryable = false,
                    message = "bundle declared part length overflow",
                    details = { code = "transfer_invalid_part_len" } })
            end
            total_part_bytes = total_part_bytes + (plen :: number)
        end
    end

    if total_part_bytes > MAX_SAFE_BYTES - (data_offset :: number) then
        return nil, errors.new({ kind = errors.INVALID, retryable = false,
            message = "bundle declared size overflow",
            details = { code = "transfer_invalid_part_len" } })
    end
    local required_bytes = (data_offset :: number) + total_part_bytes
    local bst, stat_err = storage:stat(bundle_path)
    if stat_err then return nil, stat_err end
    local actual_bytes = bst ~= nil and safe_nonneg_int((bst :: any).size) or nil
    if actual_bytes == nil then
        return nil, errors.new({ kind = errors.INTERNAL,
            message = "unable to determine bundle size" })
    end
    if actual_bytes < required_bytes then
        return nil, errors.new({ kind = errors.INVALID, retryable = false,
            message = "truncated bundle: file has " .. tostring(actual_bytes)
                .. " bytes, manifest requires at least " .. tostring(required_bytes),
            details = {
                code = "transfer_truncated_bundle",
                actual_bytes = actual_bytes,
                required_bytes = required_bytes,
            } })
    end

    local svc, serr = service()
    if not svc then return nil, serr end

    local run = "transfer/import-" .. uuid.v7()
    local created = {}
    local id_map = { components = {}, rows = {} }
    local warnings = {}

    local staged = {}
    local dirs = {}
    local function finish(a: any, b: any)
        local _, cleanup_err = rmtree(storage, staged, dirs)
        if cleanup_err then return nil, cleanup_err end
        return a, b
    end
    local function fail(msg)
        local _, rollback_err = rollback(svc, created)
        return finish(nil, rollback_err or msg)
    end

    -- Parts are concatenated in manifest order; walk a byte cursor across them.
    local offset = (hdr :: any).data_offset
    for _, c in ipairs((hdr :: any).components) do
        local imp, import_err = svc:import({
            shell = (c :: any).shell,
            slot_values = opts.slot_values,
            id_map = id_map,
            parent_id = opts.parent_id,
        })
        if import_err then return fail(import_err) end
        if not imp or not imp.success then
            return fail(envelope_error(imp, "component import fails"))
        end

        local new_id = imp.component_id
        id_map.components[(c :: any).component_id] = new_id
        created[#created + 1] = new_id

        local cparts = (c :: any).parts or {}
        if (c :: any).has_portable and #cparts > 0 then
            local path = run .. "/" .. new_id
            for _, p in ipairs(cparts) do
                local safe_name, name_err = validate_part_name((p :: any).name)
                if not safe_name then return fail(name_err) end
                local plen, len_err = validate_part_len((p :: any).len)
                if not plen then return fail(len_err) end
                local full = path .. "/" .. safe_name
                stage(staged, dirs, run, full)
                local parent_ok, parent_err = pio.ensure_parent(storage, full)
                if not parent_ok then return fail(parent_err) end
                local ok, werr = bundle.extract_part(storage, bundle_path, offset, plen, full)
                if not ok then return fail(werr) end
                offset = offset + plen
            end

            local inst, oerr = component.open(new_id :: string, component.ACCESS.WRITE, PORTABLE)
            if not inst then return fail(oerr) end

            local dres, data_err = inst:import_into({ storage_id = storage_id, path = path, id_map = id_map })
            if data_err then return fail(data_err) end
            if not dres or not dres.success then
                return fail(envelope_error(dres, "data import fails"))
            end

            -- Merge per-table (not replace): a multi-component batch accumulates every
            -- impl's row remap, so a later KB cannot clobber an earlier one's node map.
            if type(dres.id_map) == "table" and type(dres.id_map.rows) == "table" then
                for tbl, m in pairs(dres.id_map.rows) do
                    if type(id_map.rows[tbl]) ~= "table" then id_map.rows[tbl] = {} end
                    if type(m) == "table" then
                        for k, v in pairs(m) do id_map.rows[tbl][k] = v end
                    end
                end
            end
            for _, w in ipairs(dres.warnings or {}) do warnings[#warnings + 1] = w end
        else
            -- Non-portable component: skip past any parts the manifest records for it.
            for _, p in ipairs(cparts) do offset = offset + (tonumber((p :: any).len) or 0) end
        end
    end

    return finish({ success = true, created = created, id_map = id_map, warnings = warnings }, nil)
end

return M
