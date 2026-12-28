-- KXB1 — the transfer bundle container. A purpose-built pack (NOT a generic zip):
-- a text header, a JSON manifest carrying every component's shell envelope verbatim
-- plus its data-part lengths, then the raw concatenated data parts. The shell is
-- embedded in the manifest so inspect and import share one decoder; parts stay raw
-- (jsonl) and length-delimited so large KBs stream byte-for-byte without base64 bloat.
--
--   "KXB1 1"\n              magic + version
--   <manifest_byte_len>\n   decimal length of the manifest that follows
--   <manifest json>         exactly manifest_byte_len bytes
--   <part bytes...>         concatenated in manifest order, each len from the manifest
--
-- Pure string/JSON: no I/O. The orchestrator owns storage and component lifecycle.

local json = require("json")

local M = {}
M.MAGIC = "KXB1"
M.VERSION = 1
local MAX_SAFE_BYTES = 9007199254740991 -- 2^53 - 1 (exact IEEE-754 integer bound)
local MAX_MANIFEST_BYTES = 64 * 1024 * 1024 -- 64 MiB ceiling for JSON header manifest
local MAX_HEADER_LINE_BYTES = 1024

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

-- build(components) -> bytes
-- components: array of { component_id, impl_id, shell (json string), has_portable, parts }
--   parts: array of { name (string), bytes (string) }
function M.build(components)
    local manifest_components = {}
    local blobs = {}
    for _, c in ipairs(components or {}) do
        local mparts = {}
        for _, p in ipairs(c.parts or {}) do
            mparts[#mparts + 1] = { name = p.name, len = #p.bytes }
            blobs[#blobs + 1] = p.bytes
        end
        manifest_components[#manifest_components + 1] = {
            component_id = c.component_id,
            impl_id = c.impl_id,
            shell = c.shell,
            has_portable = c.has_portable == true,
            parts = mparts,
        }
    end
    local manifest = json.encode({ version = M.VERSION, components = manifest_components })
    local header = M.MAGIC .. " " .. tostring(M.VERSION) .. "\n" .. tostring(#manifest) .. "\n"
    return header .. manifest .. table.concat(blobs)
end

local COPY_CHUNK = 262144 -- 256KB stream-copy window: bounded memory at any KB size.

-- write_bundle(storage, bundle_path, components) -> (true, nil) | (nil, err)
-- Streaming assembler: the same KXB1 layout as build(), but parts are FILE PATHS on
-- `storage` (with a precomputed byte len), copied chunk-by-chunk into the bundle file.
-- Nothing larger than COPY_CHUNK is ever held in memory, so a multi-GB KB packs fine.
-- components: array of { component_id, impl_id, shell, has_portable, parts }
--   parts: array of { name, path (on storage), len (bytes) }
function M.write_bundle(storage, bundle_path, components)
    local manifest_components = {}
    for _, c in ipairs(components or {}) do
        local mparts = {}
        for _, p in ipairs(c.parts or {}) do
            mparts[#mparts + 1] = { name = p.name, len = p.len }
        end
        manifest_components[#manifest_components + 1] = {
            component_id = c.component_id,
            impl_id = c.impl_id,
            shell = c.shell,
            has_portable = c.has_portable == true,
            parts = mparts,
        }
    end
    local manifest = json.encode({ version = M.VERSION, components = manifest_components })
    local header = M.MAGIC .. " " .. tostring(M.VERSION) .. "\n" .. tostring(#manifest) .. "\n"

    local bf, oerr = storage:open(bundle_path, "w")
    if not bf then
        if type(oerr) == "userdata" then return nil, oerr end
        return nil, errors.new({ kind = errors.INTERNAL, message = "open bundle: " .. tostring(oerr) })
    end
    bf:write(header)
    bf:write(manifest)
    for _, c in ipairs(components or {}) do
        for _, p in ipairs(c.parts or {}) do
            local pf, perr = storage:open((p.path :: string), "r")
            if not pf then
                bf:close()
                if type(perr) == "userdata" then return nil, perr end
                return nil, errors.new({ kind = errors.INTERNAL, message = "open part " .. tostring(p.name) .. ": " .. tostring(perr) })
            end
            while true do
                local chunk = pf:read(COPY_CHUNK)
                if not chunk or chunk == "" then break end
                bf:write(chunk)
            end
            pf:close()
        end
    end
    bf:close()
    return true
end

-- read_header(storage, bundle_path) -> ({ version, components, data_offset }, nil) | (nil, err)
-- Reads only the magic + length line + manifest (always small, even for a GB bundle);
-- returns the byte offset where the concatenated parts begin. extract_part then pulls
-- each part by range without ever loading the whole bundle.
function M.read_header(storage, bundle_path)
    local f, oerr = storage:open(bundle_path, "r")
    if not f then
        if type(oerr) == "userdata" then return nil, oerr end
        return nil, errors.new({ kind = errors.INTERNAL, message = "open bundle: " .. tostring(oerr) })
    end
    local function read_line(): string?
        local buf = {}
        while #buf < MAX_HEADER_LINE_BYTES do
            local ch = f:read(1)
            if not ch or ch == "" then return nil end
            if ch == "\n" then return table.concat(buf) end
            buf[#buf + 1] = ch
        end
        return nil
    end
    local magic_line = read_line()
    if not magic_line or string.match(magic_line :: string, "^(%S+)") ~= M.MAGIC then
        f:close(); return nil, errors.new({ kind = errors.INVALID, retryable = false, message = "bad magic" })
    end
    local len_line = read_line()
    local raw_mlen = (type(len_line) == "string" and string.match(len_line :: string, "^%d+$") ~= nil)
        and tonumber(len_line) or nil
    local mlen = safe_nonneg_int(raw_mlen)
    if mlen == nil then
        f:close(); return nil, errors.new({ kind = errors.INVALID, retryable = false, message = "bad manifest length" })
    end
    if (mlen :: number) > MAX_MANIFEST_BYTES then
        f:close(); return nil, errors.new({ kind = errors.INVALID, retryable = false, message = "manifest too large" })
    end
    -- offset = magic line + "\n" + length line + "\n" + manifest bytes
    local data_offset = #(magic_line :: string) + 1 + #(len_line :: string) + 1 + (mlen :: number)
    local bst, stat_err = storage:stat(bundle_path)
    if stat_err then
        f:close(); return nil, stat_err
    end
    local actual_bytes = bst ~= nil and safe_nonneg_int((bst :: any).size) or nil
    if actual_bytes == nil then
        f:close(); return nil, errors.new({ kind = errors.INTERNAL, message = "unable to determine bundle size" })
    end
    if data_offset > (actual_bytes :: number) then
        f:close(); return nil, errors.new({ kind = errors.INVALID, retryable = false, message = "truncated manifest" })
    end
    local manifest_str = (mlen :: number) > 0 and f:read(mlen :: number) or ""
    f:close()
    if type(manifest_str) ~= "string" or #(manifest_str :: string) < (mlen :: number) then
        return nil, errors.new({ kind = errors.INVALID, retryable = false, message = "truncated manifest" })
    end
    if string.match(manifest_str :: string, "^%s*{") == nil then
        return nil, errors.new({ kind = errors.INVALID, retryable = false, message = "manifest must be a JSON object" })
    end
    local manifest, derr = json.decode(manifest_str :: string)
    if derr then
        return nil, errors.new({ kind = errors.INVALID, retryable = false, message = "manifest decode: " .. tostring(derr) })
    end
    if type(manifest) ~= "table" then
        return nil, errors.new({ kind = errors.INVALID, retryable = false, message = "manifest must be a JSON object" })
    end
    local raw_components = (manifest :: any).components
    if raw_components ~= nil and not is_array(raw_components) then
        return nil, errors.new({ kind = errors.INVALID, retryable = false,
            message = "invalid bundle components list",
            details = { code = "transfer_invalid_manifest" } })
    end
    return { version = (manifest :: any).version, components = raw_components or {}, data_offset = data_offset }
end

-- extract_part(storage, bundle_path, offset, len, out_path) -> (true, nil) | (nil, err)
-- Streams `len` bytes at `offset` of the bundle into out_path, chunk by chunk.
function M.extract_part(storage, bundle_path, offset, len, out_path)
    local src, oerr = storage:open(bundle_path, "r")
    if not src then
        if type(oerr) == "userdata" then return nil, oerr end
        return nil, errors.new({ kind = errors.INTERNAL, message = "open bundle: " .. tostring(oerr) })
    end
    src:seek("set", offset)
    local dst, derr = storage:open(out_path, "w")
    if not dst then
        src:close()
        if type(derr) == "userdata" then return nil, derr end
        return nil, errors.new({ kind = errors.INTERNAL, message = "open out: " .. tostring(derr) })
    end
    local remaining = len
    while remaining > 0 do
        local want = remaining < COPY_CHUNK and remaining or COPY_CHUNK
        local chunk = src:read(want)
        if not chunk or chunk == "" then break end
        dst:write(chunk)
        remaining = remaining - #(chunk :: string)
    end
    dst:close(); src:close()
    if remaining > 0 then
        return nil, errors.new({ kind = errors.INVALID, retryable = false, message = "short read on part (" .. tostring(remaining) .. " left)" })
    end
    return true
end

-- parse(bytes) -> (parsed, err)
-- parsed: { version, components = [ { component_id, impl_id, shell, has_portable, parts = [ {name, bytes} ] } ] }
function M.parse(bytes)
    if type(bytes) ~= "string" or #bytes < 7 then
        return nil, "not a KXB1 bundle (too short)"
    end

    local nl1 = string.find(bytes, "\n", 1, true)
    if not nl1 then return nil, "malformed header (no magic line)" end
    local magic = string.match(string.sub(bytes, 1, nl1 - 1), "^(%S+)")
    if magic ~= M.MAGIC then return nil, "bad magic" end

    local nl2 = string.find(bytes, "\n", nl1 + 1, true)
    if not nl2 then return nil, "malformed header (no length line)" end
    local len_str = string.sub(bytes, nl1 + 1, nl2 - 1)
    local mlen = safe_nonneg_int(string.match(len_str, "^%d+$") ~= nil and tonumber(len_str) or nil)
    if mlen == nil then
        return nil, "bad manifest length"
    end
    if (mlen :: number) > MAX_MANIFEST_BYTES then
        return nil, "manifest too large"
    end

    local mstart = nl2 + 1
    if (mlen :: number) > #bytes - mstart + 1 then return nil, "truncated manifest" end
    local manifest_str = string.sub(bytes, mstart, mstart + (mlen :: number) - 1)
    if string.match(manifest_str, "^%s*{") == nil then
        return nil, "manifest must be a JSON object"
    end
    local manifest, derr = json.decode(manifest_str)
    if derr then return nil, "manifest decode: " .. tostring(derr) end
    if type(manifest) ~= "table" then return nil, "manifest must be a JSON object" end

    local raw_components = (manifest :: any).components
    if raw_components ~= nil and not is_array(raw_components) then
        return nil, "invalid manifest components list"
    end

    local offset = mstart + (mlen :: number)
    local out = {}
    for _, mc in ipairs((raw_components or {}) :: { any }) do
        if type(mc) ~= "table" then return nil, "invalid manifest component entry" end
        local raw_parts = (mc :: any).parts
        if raw_parts ~= nil and not is_array(raw_parts) then
            return nil, "invalid manifest parts list"
        end
        local parts = {}
        for _, mp in ipairs((raw_parts or {}) :: { any }) do
            if type(mp) ~= "table" then return nil, "invalid manifest part entry" end
            if type((mp :: any).name) ~= "string" or (mp :: any).name == "" then
                return nil, "invalid part name"
            end
            local plen = safe_nonneg_int((mp :: any).len)
            if plen == nil then return nil, "invalid part length" end
            if (plen :: number) > #bytes - offset + 1 then
                return nil, "truncated part `" .. tostring((mp :: any).name) .. "`"
            end
            parts[#parts + 1] = { name = (mp :: any).name, bytes = string.sub(bytes, offset, offset + (plen :: number) - 1) }
            offset = offset + (plen :: number)
        end
        out[#out + 1] = {
            component_id = (mc :: any).component_id,
            impl_id = (mc :: any).impl_id,
            shell = (mc :: any).shell,
            has_portable = (mc :: any).has_portable == true,
            parts = parts,
        }
    end

    return { version = (manifest :: any).version, components = out }, nil
end

return M
