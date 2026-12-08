-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local env = require("env")
local identity = require("execution_identity")
local legacy = require("legacy_workload")
local resources = require("uploads_resources")
local tokens = require("upload_tokens")
local cipher = require("secret_cipher")

return require("migration").define(function()
    migration("10 restore admitted upload callback authority", function()
        for _, engine in ipairs({"postgres", "sqlite"}) do
            database(engine, function()
                up(function(tx, after)
                    local pg = engine == "postgres"
                    -- Callback tokens expire after 24 hours. Upload creation and callback
                    -- attachment both stamp updated_at. Include the full preceding UTC day.
                    local cutoff = os.date("!%Y-%m-%d", os.time() - 86400)
                    local rows = assert(tx:query([[SELECT uuid,metadata FROM kickside_uploads
                        WHERE updated_at >= $1 AND metadata LIKE '%"__upload_token%']]
                        .. (after and " AND uuid>$2" or "") .. " ORDER BY uuid LIMIT 100"
                        .. (pg and " FOR UPDATE" or ""), after and {cutoff, after} or {cutoff}))
                    local restore = legacy.page(tx, resources.get_db_id())
                    local key
                    for _, row in ipairs(rows) do
                        local metadata = assert(json.decode(row.metadata))
                        local base = pg and "metadata::jsonb" or "metadata"
                        local patched = base
                        local values = {}
                        local function flush()
                            if #values == 0 then return end
                            values[#values+1] = row.uuid
                            assert(tx:execute("UPDATE kickside_uploads SET metadata=" .. patched .. (pg and "::text" or "")
                                .. " WHERE uuid=$" .. tostring(#values), values))
                            patched, values = base, {}
                        end
                        local function upgrade(token, path, pg_path)
                            if type(token) ~= "string" or token == "" then return end
                            local admitted, err = tokens.unpack(token)
                            if type(err) == "userdata" and not errors.is(err, errors.INVALID) then error(err) end
                            -- Expired or invalid capabilities cannot authorize a callback.
                            if not admitted or admitted.upload_id ~= row.uuid then return end
                            local prior = identity.from_row(admitted.actor_id, admitted.actor_context)
                            if not prior or not prior.credential_id then return end
                            admitted.actor_context = assert(identity.to_row(restore(prior))).actor_context
                            -- Keep the original Jobs key and immutable payload byte-for-byte.
                            -- Only this migration can seal a predecessor into a callback.
                            admitted.original_callback = token
                            if not key then key = assert(cipher.load_key(assert(env.get("kickside.uploads.env:encryption_key")))) end
                            values[#values+1] = assert(cipher.seal(assert(json.encode(admitted)), key))
                            local arg = "$" .. tostring(#values)
                            patched = pg and ("jsonb_set(" .. patched .. ",'{" .. pg_path .. "}',to_jsonb(" .. arg .. "::text))")
                                or ("json_set(" .. patched .. ",'" .. path .. "'," .. arg .. ")")
                            -- Bound SQL expression depth independently of the number of callbacks.
                            if #values == 8 then flush() end
                        end
                        upgrade(metadata.__upload_token, "$.__upload_token", "__upload_token")
                        if type(metadata.__upload_tokens) == "table" then
                            for index, token in ipairs(metadata.__upload_tokens) do
                                upgrade(token, "$.__upload_tokens[" .. (index-1) .. "]", "__upload_tokens," .. (index-1))
                            end
                        end
                        flush()
                    end
                    if #rows == 100 then return rows[#rows].uuid end
                end, "batch")
                -- Keep restored callback authority on rollback.
                down(function() end)
            end)
        end
    end)
end)
