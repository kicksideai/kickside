-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")

local M = {}

M.binding_columns = {"t.component_id", "c.impl_id AS component_impl_id",
    "CAST(c.created_at AS TEXT) AS component_incarnation",
    "CAST(t.created_at AS TEXT) AS thread_incarnation"}

-- The thread's link is text on both engines and can contain historical non-UUID
-- values. Cast the link on PostgreSQL, keeping the component primary key usable.
function M.component_key(db: any, dbtype: string?): (string?, error?, string?)
    local dialect, err = dbtype, nil
    if not dialect then
        if db.db_type then dialect, err = db:db_type()
        else dialect, err = db:type() end
    end
    if err then return nil, err end
    if dialect == sql.type.SQLITE then return "t.component_id", nil, sql.type.SQLITE end
    if dialect == sql.type.POSTGRES then
        return [[CASE WHEN t.component_id ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
                 THEN CAST(t.component_id AS UUID) END]], nil, sql.type.POSTGRES
    end
    return nil, errors.new({kind = errors.INTERNAL, message = "thread component lookup requires a database type"})
end

function M.freshness_incarnation(dialect: string): string
    if dialect == sql.type.POSTGRES then
        return "CAST(EXTRACT(EPOCH FROM t.created_at) AS TEXT) AS freshness_thread_incarnation"
    end
    return "CAST(t.created_at AS TEXT) AS freshness_thread_incarnation"
end

function M.component_join(key: string): string
    return "kickside_components c ON c.component_id = " .. key
        .. " AND NOT EXISTS (SELECT 1 FROM kickside_component_thread_reap r WHERE r.component_id=CAST(c.component_id AS TEXT))"
end

function M.binding_query(db: any, thread_id: string, query: any): (any?, error?)
    local key, err = M.component_key(db)
    if err then return nil, err end
    query = query:columns(table.unpack(M.binding_columns))
        :from("kickside_thread t")
        :left_join(M.component_join(key :: string))
    return query:where("t.id = ?", thread_id), nil
end

return M
