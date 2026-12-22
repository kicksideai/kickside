-- Harness-only data port handlers: an empty final source page and a no-op sink.

local ctx = require("ctx")
local json = require("json")
local sql = require("sql")

local function pull(_args: any): (any, any)
    return { items = {}, has_more = false }, nil
end

-- record_keys lists the fixture records' keys: one empty, final page.
local function record_keys(_args: any): (any, any)
    return { success = true, keys = {}, next_cursor = "", has_more = false }, nil
end

local function write(_args: any): (any, any)
    return { success = true, result = "noop" }, nil
end

-- source_schema describes one field: the one named in the feed's attributes, else title.
local function source_schema(_args: any): (any, any)
    local id = ctx.get("component_id")
    if type(id) ~= "string" or id == "" or id:match("^%s") or id:match("%s$") then
        return nil, errors.new({ kind = errors.INVALID, message = "source schema needs a resolved component" })
    end
    local db, db_err = sql.get("app:db")
    if db_err or not db then return nil, db_err end
    local rows, read_err = db:query("SELECT attrs FROM kickside_thread WHERE id = $1", { id })
    db:release()
    if read_err then return nil, read_err end
    local attrs = rows and rows[1] and rows[1].attrs or nil
    if type(attrs) == "string" then
        local decoded, decode_err = json.decode(attrs)
        if decode_err then return nil, decode_err end
        attrs = decoded
    end
    local field = type(attrs) == "table" and attrs.field or "title"
    return { context_schema = { type = "object", properties = { [field] = { type = "string" } } } }, nil
end

return { pull = pull, record_keys = record_keys, write = write, source_schema = source_schema }
