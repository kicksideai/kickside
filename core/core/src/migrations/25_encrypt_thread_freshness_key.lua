-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local key_storage = require("freshness_key_storage")

return require("migration").define(function()
    migration("25 encrypt thread freshness key", function()
        for _, dialect in ipairs({"sqlite", "postgres"}) do
            database(dialect, function()
                up(function(db)
                    local rows, err = db:query([[SELECT key_id,key_material
                        FROM kickside_thread_freshness_key WHERE singleton=1]])
                    if err then error(err) end
                    local row = rows[1]
                    if not row or key_storage.is_encrypted(row.key_material) then return end

                    local key, decode_err = key_storage.decode_material(row.key_material)
                    if decode_err then error(decode_err) end
                    local encrypted, encrypt_err = key_storage.seal(row.key_id, key)
                    if encrypt_err then error(encrypt_err) end
                    local _, write_err = db:execute([[UPDATE kickside_thread_freshness_key SET key_material=$1
                        WHERE singleton=1 AND key_id=$2 AND key_material=$3]], {encrypted, row.key_id, row.key_material})
                    if write_err then error(write_err) end
                end)
            end)
        end
    end)
end)
