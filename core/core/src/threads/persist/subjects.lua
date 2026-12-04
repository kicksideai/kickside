local M = {}
local MAX_ADDITIONAL_SUBJECTS = 64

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

local function validate_additional(also: any, primary: string): error?
    if type(also) ~= "table" then return invalid("expect.also must be an object") end
    for key in pairs(also) do
        if key ~= "subject" and key ~= "version" then
            return invalid("expect.also accepts only subject and version")
        end
    end
    if also.subject == nil or also.version == nil then
        return invalid("expect.also requires subject and version together")
    end
    local subject_err = M.validate_subject(also.subject)
    if subject_err then return subject_err end
    if also.subject == primary then return invalid("expect.also.subject must differ from expect.subject") end
    if not is_version(also.version) then return invalid("expect.also.version must be a non-negative integer") end
    return nil
end

local function validate_additional_array(also: table, primary: string): error?
    local length = #also
    if length > MAX_ADDITIONAL_SUBJECTS then
        return invalid("expect.also supports at most " .. MAX_ADDITIONAL_SUBJECTS .. " subjects")
    end
    local count = 0
    for key in pairs(also) do
        if type(key) ~= "number" or key < 1 or key > length or key ~= math.floor(key) then
            return invalid("expect.also must be a dense array")
        end
        count = count + 1
    end
    if count ~= length then return invalid("expect.also must be a dense array") end
    local seen: { [string]: boolean } = {}
    for _, pair in ipairs(also) do
        local err = validate_additional(pair, primary)
        if err then return err end
        if seen[pair.subject] then return invalid("expect.also subjects must be distinct") end
        seen[pair.subject] = true
    end
    return nil
end

function M.validate_expect(value: any): error?
    if value == nil then return nil end
    if type(value) ~= "table" then return invalid("expect must be an object") end
    for key in pairs(value) do
        if key ~= "head" and key ~= "subject" and key ~= "version" and key ~= "also" then
            return invalid("unknown expect field: " .. tostring(key))
        end
    end
    if value.head == nil and value.subject == nil then return invalid("expect requires head or subject and version") end
    if value.head ~= nil and not is_version(value.head) then
        return invalid("expect.head must be a non-negative integer")
    end
    if value.subject ~= nil or value.version ~= nil then
        if value.subject == nil or value.version == nil then return invalid("expect requires subject and version together") end
        local subject_err = M.validate_subject(value.subject)
        if subject_err then return subject_err end
        if not is_version(value.version) then
            return invalid("expect.version must be a non-negative integer")
        end
    end
    local also = value.also
    if also ~= nil then
        if value.subject == nil then return invalid("expect.also requires a primary subject and version") end
        if type(also) == "table" and also[1] ~= nil then
            return validate_additional_array(also, value.subject)
        end
        return validate_additional(also, value.subject)
    end
    return nil
end

function M.read_version(row: any): (integer?, error?)
    if type(row) ~= "table" or (type(row.version) ~= "number" and type(row.version) ~= "string") then
        return nil, response_error("version")
    end
    local version = math.tointeger(row.version)
    if version == nil or version < 0 then return nil, response_error("version") end
    return version, nil
end

function M.version(tx: any, thread_id: string, subject: string): (integer?, error?)
    local rows, err = tx:query("SELECT version FROM kickside_thread_subject WHERE thread_id=$1 AND subject=$2",
        { thread_id, subject })
    if err then
        return nil, errors.wrap(err, "subject version read failed")
    end
    if type(rows) ~= "table" then return nil, response_error("rows") end
    if #rows == 0 then return 0, nil end
    return M.read_version(rows[1])
end

type SubjectVersion = { subject: string, version: integer }
type Versions = { [string]: integer }

local function versions(tx: any, thread_id: string, primary: string, additional: {SubjectVersion}): (Versions?, error?)
    local args = { thread_id, primary }
    local placeholders = { "$2" }
    local requested = { [primary] = true }
    for _, pair in ipairs(additional) do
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

local function version_mismatch(subject: string, version: integer?, expected: integer): error
    return (errors.new({ message = "subject version mismatch", kind = errors.CONFLICT, retryable = false,
        details = { reason = "version_mismatch", subject = subject, version = version, expected = expected } }) :: error)
end

function M.check(tx: any, thread_id: string, head: integer, expect: any): error?
    if expect == nil then return nil end
    if expect.head ~= nil and head ~= expect.head then
        return (errors.new({ message = "thread head mismatch", kind = errors.CONFLICT, retryable = false,
            details = { reason = "head_mismatch", head = head, expected_head = expect.head } }) :: error)
    end
    local subject = expect.subject
    if subject == nil then return nil end
    local also = expect.also
    if also == nil then
        local version, read_err = M.version(tx, thread_id, subject)
        if read_err then return read_err end
        if version ~= expect.version then
            return version_mismatch(subject, version, expect.version)
        end
        return nil
    end

    local additional = (also[1] ~= nil and also or { also }) :: {SubjectVersion}
    local found, read_err = versions(tx, thread_id, subject, additional)
    if read_err then return read_err end
    local current = found :: Versions
    local version = current[subject] or 0
    if version ~= expect.version then
        return version_mismatch(subject, version, expect.version)
    end
    for _, pair in ipairs(additional) do
        local additional_version = current[pair.subject] or 0
        if additional_version ~= pair.version then
            return version_mismatch(pair.subject, additional_version, pair.version)
        end
    end
    return nil
end

return M
