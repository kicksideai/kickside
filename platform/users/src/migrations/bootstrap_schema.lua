-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}

-- app_bootstrap holds one row: whether the first administrator may still be
-- created, and how it came to exist when this instance set it up itself:
-- 'local' through the setup account endpoint, 'provisioned' from explicit
-- first-boot credentials. A database that already held its administrator when
-- the row was added keeps no claim.

function M.ensure(db, initial_state)
    local _, err = db:execute([[
        CREATE TABLE IF NOT EXISTS app_bootstrap (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            state TEXT NOT NULL CHECK (state IN ('pending', 'sealed')),
            claim TEXT CHECK (claim IN ('local', 'provisioned'))
        )
    ]])
    if err then error(tostring(err)) end
    local _, insert_err = db:execute([[
        INSERT INTO app_bootstrap (id, state) VALUES (1, $1)
        ON CONFLICT (id) DO NOTHING
    ]], {initial_state})
    if insert_err then error(tostring(insert_err)) end
end

return M
