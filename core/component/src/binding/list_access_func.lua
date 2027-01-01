-- component_service:list_access — list the grants on a component for the share
-- UI. Gates ADMIN through the actor's effective access (the read port resolves
-- the actor's groups), then returns the raw stored grants via the persist layer.

local security = require("security")
local component_reader = require("component_reader")
local ops = require("component_ops")
local access_policy = require("access_policy")
local envelope = require("envelope")

local ADMIN = ops.ACCESS.ADMIN

local function handle(request_dto)
    if type(request_dto) ~= "table" or type(request_dto.component_id) ~= "string" or request_dto.component_id == "" then
        return envelope.fail("component_id is required", errors.INVALID)
    end

    local actor, actor_err = security.actor()
    if actor_err then
        return envelope.from_error(actor_err, "failed to resolve actor")
    end
    if not actor then
        return envelope.fail("no authenticated actor", errors.PERMISSION_DENIED)
    end
    local user_id, actor_id_err = actor:id()
    if actor_id_err then
        return envelope.from_error(actor_id_err, "failed to resolve actor id")
    end
    if not user_id or user_id == "" then
        return envelope.fail("invalid actor", errors.PERMISSION_DENIED)
    end

    local is_site_admin, admin_err = ops.is_access_admin(user_id)
    if admin_err then
        return envelope.from_error(admin_err)
    end

    local canonical_id = request_dto.component_id
    if is_site_admin then
        local comp, read_err = component_reader.new()
            :with_components(request_dto.component_id)
            :include_options({ meta = false, private_context = false })
            :one()
        if read_err then
            return envelope.from_error(read_err)
        end
        if not comp then
            return envelope.fail("component not found", errors.NOT_FOUND)
        end
        canonical_id = comp.component_id or canonical_id
    else
        -- Resolve the actor's effective access on the component and require ADMIN. An
        -- absent component and a refused one answer alike, so existence stays hidden.
        local comp, read_err = component_reader.new()
            :with_user(user_id)
            :with_components(request_dto.component_id)
            :include_options({ meta = false, private_context = false, access_level = true })
            :one()
        if read_err then
            return envelope.from_error(read_err)
        end
        if not comp then
            return envelope.fail("component not found or access denied", errors.PERMISSION_DENIED)
        end
        if not access_policy.has_all(comp.access_level or 0, ADMIN) then
            return envelope.fail("admin access required", errors.PERMISSION_DENIED)
        end
        canonical_id = comp.component_id or canonical_id
    end

    local access, err = ops.list_access(canonical_id)
    if err then
        return envelope.from_error(err)
    end

    local reaching, reaching_err = ops.reaching_grants(canonical_id)
    if reaching_err then
        return envelope.from_error(reaching_err)
    end
    local target_id_lower = string.lower(tostring(canonical_id))
    local ancestor_seen: { [string]: boolean } = {}
    local ancestor_ids: { string } = {}
    for _, row in ipairs(reaching or {}) do
        local row_cid_lower = string.lower(tostring(row.component_id))
        if row_cid_lower ~= target_id_lower and not ancestor_seen[row_cid_lower] then
            ancestor_seen[row_cid_lower] = true
            ancestor_ids[#ancestor_ids + 1] = row.component_id
        end
    end
    local readable_ancestors: { [string]: boolean } = {}
    if not is_site_admin and #ancestor_ids > 0 then
        local visible, visible_err = component_reader.new()
            :with_user(user_id)
            :with_components(ancestor_ids)
            :with_access_mask(ops.ACCESS.READ)
            :include_options({ meta = false, private_context = false })
            :all()
        if visible_err then
            return envelope.from_error(visible_err)
        end
        for _, comp in ipairs(visible or {}) do
            readable_ancestors[string.lower(tostring(comp.component_id))] = true
        end
    end
    local inherited_grants = {}
    for _, row in ipairs(reaching or {}) do
        local row_cid_lower = string.lower(tostring(row.component_id))
        if row_cid_lower ~= target_id_lower then
            local entry: { [string]: any } = {
                subject_id = row.subject_id,
                subject_type = row.subject_type,
                access_mask = row.access_mask,
                deny_mask = row.deny_mask or 0,
                deny_by_admin = row.deny_by_admin == true,
                inherited = true,
            }
            if is_site_admin or readable_ancestors[row_cid_lower] then
                entry.source_component_id = row.component_id
            end
            inherited_grants[#inherited_grants + 1] = entry
        end
    end

    -- Mark the owner so the UI can protect them. Match typed user subjects only.
    local owner, owner_err = ops.component_owner(canonical_id)
    if owner_err then
        return envelope.from_error(owner_err)
    end
    if owner then
        for _, row in ipairs(access) do
            row.owner = row.subject_type == "user" and row.subject_id == owner
        end
    end

    return { success = true, access = access, inherited_grants = inherited_grants, owner = owner }
end

return { handle = handle }
