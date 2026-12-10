-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}

function M.ensure(db, initial_state)
    local _, err = db:execute([[
        CREATE TABLE IF NOT EXISTS app_bootstrap (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            state TEXT NOT NULL CHECK (state IN ('pending', 'claimed', 'sealed')),
            claim_digest TEXT,
            claim_expires_at BIGINT,
            setup_digest TEXT,
            setup_expires_at BIGINT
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
