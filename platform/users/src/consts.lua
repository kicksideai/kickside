local env = require("env")
local funcs = require("funcs")
local errors = require("errors")
local registry = require("registry")

local consts = {
    -- Environment variable IDs
    ENV_IDS = {
        DATABASE_RESOURCE = "kickside.users.env:database_resource",
        ADMIN_GROUP_ID = "kickside.users.env:admin_group_id",
        DEFAULT_GROUP_ID = "kickside.users.env:default_group_id",
        BASELINE_GROUP_ID = "kickside.users.env:baseline_group_id",
        DEFAULT_ADMIN_EMAIL = "kickside.users.env:default_admin_email",
        DEFAULT_ADMIN_PASSWORD = "kickside.users.env:default_admin_password",
        ADMIN_INIT_ENABLED = "kickside.users.env:admin_init_enabled",
        TOKEN_EXPIRATION = "kickside.users.env:token_expiration",
        HANDOFF_SECRET = "kickside.users.env:handoff_secret"
    },

    -- Internal Resource IDs
    RESOURCES = {
        TOKEN_STORE = "kickside.users.security:tokens"
    },

    -- Stored in app_users.password_hash for passwordless (SSO-only) accounts. It can
    -- never equal a derived hash (it carries ':' and '!' and no '$' segment layout),
    -- so verify_password always fails: password login stays disabled until the user
    -- sets one. The Unix shadow-file locked-password convention, not a random hash.
    NO_PASSWORD = "!sso:no-password",

    -- User Status Constants
    USER_STATUS = {
        ACTIVE = "active",
        INACTIVE = "inactive",
        SUSPENDED = "suspended",
        PENDING = "pending"
    },

    -- Default Values
    DEFAULTS = {
        USER_STATUS = "active",
        ADMIN_INIT_ENABLED = true,
        ADMIN_USERNAME_PREFIX = "admin",
        PASSWORD_LENGTH = 16,
        USERNAME_LENGTH = 8
    },

    -- Validation Limits
    LIMITS = {
        MAX_EMAIL_LENGTH = 255,
        MAX_FULL_NAME_LENGTH = 200,
        MIN_PASSWORD_LENGTH = 8,
        MAX_PASSWORD_LENGTH = 128
    },

    -- Validation Sets
    VALID_VALUES = {
        USER_STATUS = {
            ["active"] = true,
            ["inactive"] = true,
            ["suspended"] = true,
            ["pending"] = true
        }
    },

    -- Error Messages
    ERROR = {
        -- General errors
        MISSING_REQUIRED_FIELD = "Missing required field: ",
        INVALID_FIELD_VALUE = "Invalid value for field: ",

        -- User errors
        USER_NOT_FOUND = "User not found",
        USER_ALREADY_EXISTS = "User already exists",
        INVALID_EMAIL_FORMAT = "Invalid email format",
        INVALID_PASSWORD = "Invalid password",
        INVALID_USER_STATUS = "Invalid user status",

        -- Authentication errors
        HANDOFF_REJECTED = "Invalid or expired sign-in link",
        AUTHENTICATION_FAILED = "Authentication failed",
        INSUFFICIENT_PERMISSIONS = "Insufficient permissions",
        TOKEN_CREATION_FAILED = "Failed to create authentication token",
        SESSION_GENERATION_CHANGED = "account session generation changed",

        -- Database errors
        DB_CONNECTION_FAILED = "Failed to connect to database",
        DB_OPERATION_FAILED = "Database operation failed",

        -- Group errors
        GROUP_NOT_FOUND = "Security group not found",
        GROUP_ASSIGNMENT_FAILED = "Failed to assign user to group",

        -- First-administrator bootstrap refusals
        ALREADY_SET_UP = "The first administrator is already set up",
        INVALID_PROOF = "Local setup requires a direct request from this machine to a loopback-bound instance",
        ADMIN_EXISTS = "An administrator already exists",
        ACCOUNT_CREATED = "The administrator account exists; sign in to continue",
        SEAL_FAILED = "The first administrator could not be sealed",
        SETUP_CLOSED = "Workspace setup is closed",
        SETUP_PENDING = "Workspace setup requires the first administrator",

        -- Administrator account protection
        ADMINISTRATOR_REQUIRED = "Only an administrator can give or take away the administrator role, or change, deactivate or delete an administrator account",
        LAST_ADMINISTRATOR = "The last active administrator cannot be removed, deactivated or deleted"
    },

    ERROR_CODE = {
        MISSING_REQUIRED_FIELD = "MISSING_REQUIRED_FIELD",
        INVALID_FIELD_VALUE = "INVALID_FIELD_VALUE",
        USER_NOT_FOUND = "USER_NOT_FOUND",
        USER_ALREADY_EXISTS = "USER_ALREADY_EXISTS",
        DB_CONNECTION_FAILED = "DB_CONNECTION_FAILED",
        DB_OPERATION_FAILED = "DB_OPERATION_FAILED",
        PASSWORD_HASH_FAILED = "PASSWORD_HASH_FAILED",
        ALREADY_SET_UP = "already_set_up",
        INVALID_PROOF = "invalid_proof",
        ADMIN_EXISTS = "admin_exists",
        ACCOUNT_CREATED = "account_created",
        SEAL_FAILED = "seal_failed",
        SETUP_CLOSED = "setup_closed",
        SETUP_PENDING = "setup_pending",
        ADMINISTRATOR_REQUIRED = "administrator_required",
        LAST_ADMINISTRATOR = "last_administrator",
    }
}

local ERROR_SPEC = {
    MISSING_REQUIRED_FIELD = { kind = errors.INVALID, retryable = false, message = consts.ERROR.MISSING_REQUIRED_FIELD },
    INVALID_FIELD_VALUE = { kind = errors.INVALID, retryable = false, message = consts.ERROR.INVALID_FIELD_VALUE },
    USER_NOT_FOUND = { kind = errors.NOT_FOUND, retryable = false, message = consts.ERROR.USER_NOT_FOUND },
    USER_ALREADY_EXISTS = { kind = errors.ALREADY_EXISTS, retryable = false, message = consts.ERROR.USER_ALREADY_EXISTS },
    DB_CONNECTION_FAILED = { kind = errors.UNAVAILABLE, retryable = true, message = consts.ERROR.DB_CONNECTION_FAILED },
    DB_OPERATION_FAILED = { kind = errors.INTERNAL, retryable = false, message = consts.ERROR.DB_OPERATION_FAILED },
    PASSWORD_HASH_FAILED = { kind = errors.INTERNAL, retryable = false, message = "Password hash operation failed" },
    already_set_up = { kind = errors.PERMISSION_DENIED, retryable = false, message = consts.ERROR.ALREADY_SET_UP },
    invalid_proof = { kind = errors.PERMISSION_DENIED, retryable = false, message = consts.ERROR.INVALID_PROOF },
    admin_exists = { kind = errors.PERMISSION_DENIED, retryable = false, message = consts.ERROR.ADMIN_EXISTS },
    -- The account and the seal are committed but no session was issued.
    account_created = { kind = errors.UNAVAILABLE, retryable = false, message = consts.ERROR.ACCOUNT_CREATED },
    -- The seal update failed; the transaction rolls back and nothing is created.
    seal_failed = { kind = errors.INTERNAL, retryable = true, message = consts.ERROR.SEAL_FAILED },
    setup_closed = { kind = errors.CONFLICT, retryable = false, message = consts.ERROR.SETUP_CLOSED },
    setup_pending = { kind = errors.CONFLICT, retryable = false, message = consts.ERROR.SETUP_PENDING },
    administrator_required = { kind = errors.PERMISSION_DENIED, retryable = false, message = consts.ERROR.ADMINISTRATOR_REQUIRED },
    last_administrator = { kind = errors.PERMISSION_DENIED, retryable = false, message = consts.ERROR.LAST_ADMINISTRATOR },
}

function consts.new_error(code: string, options: any?): error
    local spec = ERROR_SPEC[code]
    local details: { [string]: any } = { code = code }
    if options and type(options.details) == "table" then
        for key, value in pairs(options.details) do details[key] = value end
    end
    return (errors.new({
        kind = spec.kind,
        retryable = spec.retryable,
        message = options and options.message or spec.message,
        details = details,
    }) :: error)
end

function consts.has_error_code(err: any, code: string): boolean
    local spec = ERROR_SPEC[code]
    if not spec or type(err) ~= "userdata" or not errors.is(err, spec.kind) then return false end
    local details = err:details()
    return type(details) == "table" and details.code == code
end

function consts.propagate_error(err: any, code: string, context: string): error
    if type(err) == "userdata" then return (errors.wrap(err, context) :: error) end
    local spec = ERROR_SPEC[code]
    local message = context
    if err ~= nil and tostring(err) ~= "" then message = message .. ": " .. tostring(err) end
    if message == "" then message = spec.message end
    return consts.new_error(code, { message = message })
end

-- Get database resource
function consts.get_db_resource()
    local db_resource, _ = env.get(consts.ENV_IDS.DATABASE_RESOURCE)
    return db_resource
end

function consts.implicit_baseline_group(config)
    local baseline, admin
    if config then
        baseline, admin = config.baseline_group_id, config.admin_group_id
    else
        baseline = env.get(consts.ENV_IDS.BASELINE_GROUP_ID)
        admin = env.get(consts.ENV_IDS.ADMIN_GROUP_ID)
    end
    -- The administrator designation still depends on an explicit assignment.
    if type(baseline) == "string" and baseline ~= "" and baseline ~= admin then return baseline end
end

-- Load configuration from environment variables
function consts.get_config()
    local admin_group_id, _ = env.get(consts.ENV_IDS.ADMIN_GROUP_ID)
    local default_group_id, _ = env.get(consts.ENV_IDS.DEFAULT_GROUP_ID)
    local baseline_group_id, _ = env.get(consts.ENV_IDS.BASELINE_GROUP_ID)
    local admin_init_enabled, _ = env.get(consts.ENV_IDS.ADMIN_INIT_ENABLED)
    local token_expiration, _ = env.get(consts.ENV_IDS.TOKEN_EXPIRATION)

    local membership, membership_err = registry.get("kickside.users:membership_config")
    if membership_err or not membership then error("membership configuration unavailable: " .. tostring(membership_err)) end
    local aliases = (membership.meta or {}).aliases
    if type(aliases) ~= "table" then error("membership aliases must be a map") end
    for from, to in pairs(aliases) do
        if type(from) ~= "string" or from == "" or type(to) ~= "string" or to == "" or from == to then
            error("membership aliases require distinct non-empty role ids")
        end
    end
    return {
        membership_aliases = aliases,
        -- Database configuration
        database_resource = consts.get_db_resource(),
        -- User configuration
        admin_group_id = admin_group_id,
        default_group_id = default_group_id,
        baseline_group_id = baseline_group_id,
        admin_init_enabled = admin_init_enabled == "true" or consts.DEFAULTS.ADMIN_INIT_ENABLED,
        -- Security configuration
        token_store = consts.RESOURCES.TOKEN_STORE,
        token_expiration = token_expiration
    }
end

-- Keep the primary scope label and return every group for effective composition.
-- A removed role is left out, and no alias is followed through it.
local function membership_groups(config: any, groups: any, signed_in: boolean, removed: { [string]: boolean }?): { string }
    local out, seen = {}, {}
    local function append(id)
        if type(id) == "string" and id ~= "" and not seen[id] and not (removed and removed[id]) then
            out[#out + 1], seen[id] = id, true
            return true
        end
        return false
    end
    for _, group in ipairs(groups or {}) do append(group) end
    if signed_in then append(config.baseline_group_id) end
    -- Keep retired role IDs valid in existing record ACLs and sessions. These
    -- are authority aliases, not additional account memberships or roles.
    local changed = true
    while changed do
        changed = false
        for from, to in pairs(config.membership_aliases or {}) do
            if seen[from] or seen[to] then
                changed = append(from) or changed
                changed = append(to) or changed
            end
        end
    end
    return out
end

function consts.with_baseline_group(config, groups)
    return membership_groups(config, groups, true)
end

function consts.with_role_aliases(config, groups)
    return membership_groups(config, groups, false)
end

function consts.derive_scope(config, security_groups)
    local scope_id = config.baseline_group_id ~= nil and config.baseline_group_id ~= ""
        and config.baseline_group_id or config.default_group_id
    local is_admin = false
    local scope_groups = consts.with_baseline_group(config, type(security_groups) == "table" and security_groups or {})
    if type(security_groups) == "table" then
        for _, group_id in ipairs(security_groups) do
            if group_id == config.admin_group_id then
                scope_id = config.admin_group_id
                is_admin = true
            elseif not is_admin then
                scope_id = group_id
            end
        end
    end
    if #scope_groups == 0 then scope_groups[1] = config.default_group_id end
    return scope_id, is_admin, scope_groups
end

local function resolve_groups(groups: { string }): (any?, error?)
    return funcs.call("kickside.security.runtime:resolve_groups", {groups = groups})
end

-- undefined_group returns the group a resolver error names as undefined in Security.
local function undefined_group(err: error): string?
    local details: any = errors.is(err, errors.NOT_FOUND) and err:details() or nil
    if type(details) == "table" and details.undefined == true then return details.group_id end
    return nil
end

-- removed_roles returns the groups that are themselves undefined in Security, as
-- the role of a removed module is. Any other failure is the answer for them all.
local function removed_roles(groups: { string }): ({ [string]: boolean }?, error?)
    local removed: { [string]: boolean } = {}
    for _, group in ipairs(groups) do
        local _, err = resolve_groups({group})
        if err then
            if undefined_group(err) ~= group then return nil, err end
            removed[group] = true
        end
    end
    return removed, nil
end

-- resolve_scope resolves the authority of a person's stored roles. A stored role
-- that is removed is left out, and the other roles apply. The baseline role is
-- required: while it is removed, the answer is a retryable error.
function consts.resolve_scope(config, groups, authority_only, signed_in)
    local primary, is_admin, effective = consts.derive_scope(config, groups)
    local with_baseline = authority_only ~= true or signed_in == true
    if authority_only == true then
        effective = membership_groups(config, groups, with_baseline)
    end
    local resolved, err = resolve_groups(effective)
    if err and undefined_group(err) then
        local removed, removed_err = removed_roles(effective)
        if not removed then return nil, is_admin, effective, removed_err end
        local required = #groups == 0 and primary or config.baseline_group_id
        if required and removed[required] then
            return nil, is_admin, effective, errors.new({kind = errors.UNAVAILABLE, retryable = true,
                message = "required role " .. required .. " is unavailable", details = err:details()})
        end
        local remaining = {}
        for _, group in ipairs(groups) do
            if not removed[group] then remaining[#remaining + 1] = group end
        end
        primary, is_admin = consts.derive_scope(config, remaining)
        effective = membership_groups(config, remaining, with_baseline, removed)
        resolved, err = resolve_groups(effective)
    end
    if err then return nil, is_admin, effective, err end
    if type(resolved) ~= "table" or type(resolved.groups) ~= "table" or type(resolved.policy_ids) ~= "table" then
        return nil, is_admin, effective, errors.new({kind = errors.UNAVAILABLE, retryable = true,
            message = "Security scope resolver returned no authority descriptor"})
    end
    return primary, is_admin, effective, nil, resolved
end

-- Validate email format
function consts.validate_email(email)
    if not email or type(email) ~= "string" then
        return false, "Email must be a string"
    end

    if #email > consts.LIMITS.MAX_EMAIL_LENGTH then
        return false, "Email exceeds maximum length"
    end

    -- Basic email validation pattern
    local pattern = "^[%w%._%-%+]+@[%w%.%-]+%.%a%a+$"
    if not string.match(email, pattern) then
        return false, "Invalid email format"
    end

    return true
end

-- Validate a display name.
--
-- Names are free-form and international, so this rejects only what makes the value
-- dangerous downstream rather than trying to model what a name looks like: values
-- past the declared limit, and control characters. Newlines are the important case —
-- they are the shape that turns a name into injected instructions wherever it is
-- interpolated into an agent prompt. Multi-byte UTF-8 is unaffected: continuation
-- bytes are >= 0x80 and never match %c.
function consts.validate_full_name(full_name)
    if full_name == nil then
        return true -- optional field
    end

    if type(full_name) ~= "string" then
        return false, "Full name must be a string"
    end

    if #full_name > consts.LIMITS.MAX_FULL_NAME_LENGTH then
        return false, "Full name exceeds maximum length"
    end

    if string.find(full_name, "%c") then
        return false, "Full name must not contain control characters"
    end

    return true
end

-- Validate user status
function consts.validate_user_status(status)
    if not status then
        return true -- Allow nil/empty for default
    end

    if not consts.VALID_VALUES.USER_STATUS[status] then
        return false, "Invalid user status: " .. tostring(status)
    end

    return true
end

-- Validate password strength
function consts.validate_password(password)
    if not password or type(password) ~= "string" then
        return false, "Password must be a string"
    end

    if #password < consts.LIMITS.MIN_PASSWORD_LENGTH then
        return false, "Password must be at least " .. consts.LIMITS.MIN_PASSWORD_LENGTH .. " characters"
    end

    if #password > consts.LIMITS.MAX_PASSWORD_LENGTH then
        return false, "Password exceeds maximum length"
    end

    return true
end

return consts
