local sql = require("sql")

local M = {}
local MAX_ADDITIONAL_SUBJECTS = 64
type Executor = sql.DB | sql.Transaction
type SubjectVersion = { subject: string, version: number }
type Expectation = { head: number?, subjects: {SubjectVersion}? }

local function invalid(message: string): error
    return (errors.new({ message = message, kind = errors.INVALID, retryable = false }) :: error)
end

local function response_error(field: string): error
    return errors.new({message = "subject version response is invalid", kind = errors.INTERNAL,
        retryable = false, details = {code = "subject_version_response", field = field}})
end

function M.validate_subject(value: any): error?
    if value == nil then return nil end
    if type(value) ~= "string" or #value == 0 or #value > 256 or value:find("[%c]") then
        return invalid("subject must be a non-empty string of at most 256 bytes without control characters")
    end
    return nil
end

local function is_version(value: any): boolean
    return type(value) == "number" and value >= 0 and value < math.huge and value == math.floor(value)
end

local function validate_pair(pair: any): error?
    if type(pair) ~= "table" then return invalid("subject expectation must be an object") end
    for key in pairs(pair) do
        if key ~= "subject" and key ~= "version" then
            return invalid("subject expectation accepts only subject and version")
        end
    end
    if pair.subject == nil or pair.version == nil then
        return invalid("subject expectation requires subject and version together")
    end
    local subject_err = M.validate_subject(pair.subject)
    if subject_err then return subject_err end
    if not is_version(pair.version) then return invalid("expected version must be a non-negative integer") end
    return nil
end

local function validate_array(list: any, maximum: integer): error?
    if type(list) ~= "table" or #list == 0 then return invalid("expected a non-empty array of subject versions") end
    local length = #list
    if length > maximum then return invalid("too many subject expectations") end
    local count = 0
    for key in pairs(list) do
        if type(key) ~= "number" or key < 1 or key > length or key ~= math.floor(key) then
            return invalid("subject expectations must be a dense array")
        end
        count = count + 1
    end
    if count ~= length then return invalid("subject expectations must be a dense array") end
    return nil
end

local function validate_pairs(list: table): error?
    local seen: { [string]: boolean } = {}
    for _, pair in ipairs(list) do
        local err = validate_pair(pair)
        if err then return err end
        if seen[pair.subject] then return invalid("expected subjects must be distinct") end
        seen[pair.subject] = true
    end
    return nil
end

local function normalize_expect(value: any): (Expectation?, error?)
    if value == nil then return nil, nil end
    if type(value) ~= "table" then return nil, invalid("expect must be an object") end
    for key in pairs(value) do
        if key ~= "head" and key ~= "subjects" and key ~= "subject" and key ~= "version" and key ~= "also" then
            return nil, invalid("unknown expect field: " .. tostring(key))
        end
    end
    local head = value.head
    if head ~= nil and not is_version(head) then
        return nil, invalid("expect.head must be a non-negative integer")
    end
    local list = value.subjects
    local legacy = value.subject ~= nil or value.version ~= nil or value.also ~= nil
    if list ~= nil then
        if legacy then return nil, invalid("expect.subjects excludes subject, version and also") end
        local shape_err = validate_array(list, MAX_ADDITIONAL_SUBJECTS + 1)
        if shape_err then return nil, shape_err end
    elseif legacy then
        list = { { subject = value.subject, version = value.version } }
        local also = value.also
        if type(also) == "table" and also[1] ~= nil then
            local shape_err = validate_array(also, MAX_ADDITIONAL_SUBJECTS)
            if shape_err then return nil, shape_err end
            for _, pair in ipairs(also) do list[#list + 1] = pair end
        elseif also ~= nil then
            list[2] = also
        end
    elseif head == nil then
        return nil, invalid("expect requires head or subject versions")
    end
    if list then
        local err = validate_pairs(list)
        if err then return nil, err end
    end
    -- The checks above prove the scalar head and every member of the dense list.
    return { head = head :: number?, subjects = list :: {SubjectVersion}? }, nil
end

function M.validate_expect(value: any): error?
    local _, err = normalize_expect(value)
    return err
end

function M.read_version(row: any): (integer?, error?)
    if type(row) ~= "table" or (type(row.version) ~= "number" and type(row.version) ~= "string") then
        return nil, response_error("version")
    end
    local version = math.tointeger(row.version)
    if version == nil or version < 0 then return nil, response_error("version") end
    return version, nil
end

function M.version(tx: Executor, thread_id: string, subject: string): (integer?, error?)
    local rows, err = tx:query("SELECT version FROM kickside_thread_subject WHERE thread_id=$1 AND subject=$2",
        { thread_id, subject })
    if err then
        return nil, errors.wrap(err, "subject version read failed")
    end
    if type(rows) ~= "table" then return nil, response_error("rows") end
    if #rows == 0 then return 0, nil end
    return M.read_version(rows[1])
end

type Versions = { [string]: integer }

local function versions(tx: sql.Transaction, thread_id: string, expected: {SubjectVersion}): (Versions?, error?)
    local args = { thread_id }
    local placeholders: {string} = {}
    local requested: {[string]: boolean} = {}
    for _, pair in ipairs(expected) do
        args[#args + 1] = pair.subject
        placeholders[#placeholders + 1] = "$" .. #args
        requested[pair.subject] = true
    end
    local rows, err = tx:query("SELECT subject, version FROM kickside_thread_subject WHERE thread_id=$1 AND subject IN ("
        .. table.concat(placeholders, ", ") .. ")", args)
    if err then return nil, errors.wrap(err, "subject version read failed") end
    if type(rows) ~= "table" or #rows > #placeholders then return nil, response_error("rows") end
    local count = 0
    local found: Versions = {}
    for index, row in pairs(rows) do
        if type(index) ~= "number" or index < 1 or index > #rows or index ~= math.floor(index) or type(row) ~= "table" then
            return nil, response_error("rows")
        end
        count = count + 1
        local key = row.subject
        if not requested[key] or found[key] ~= nil then
            return nil, response_error("subject")
        end
        local version, version_err = M.read_version(row)
        if version_err then return nil, version_err end
        found[key] = version :: integer
    end
    if count ~= #rows then return nil, response_error("rows") end
    return found, nil
end

local function version_mismatch(subject: string, version: integer?, expected: number): error
    return (errors.new({ message = "subject version mismatch", kind = errors.CONFLICT, retryable = false,
        details = { reason = "version_mismatch", subject = subject, version = version, expected = expected } }) :: error)
end

function M.check(tx: sql.Transaction, thread_id: string, head: integer, value: any): error?
    local expect, err = normalize_expect(value)
    if err or not expect then return err end
    if expect.head ~= nil and head ~= expect.head then
        return (errors.new({ message = "thread head mismatch", kind = errors.CONFLICT, retryable = false,
            details = { reason = "head_mismatch", head = head, expected_head = expect.head } }) :: error)
    end
    local expected = expect.subjects
    if not expected then return nil end
    if #expected == 1 then
        local pair = expected[1]
        local version, read_err = M.version(tx, thread_id, pair.subject)
        if read_err then return read_err end
        if version ~= pair.version then return version_mismatch(pair.subject, version, pair.version) end
        return nil
    end

    local found, read_err = versions(tx, thread_id, expected)
    if read_err then return read_err end
    local current = found :: Versions
    for _, pair in ipairs(expected) do
        local version = current[pair.subject] or 0
        if version ~= pair.version then return version_mismatch(pair.subject, version, pair.version) end
    end
    return nil
end

return M
