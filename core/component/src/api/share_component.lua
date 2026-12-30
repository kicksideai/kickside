-- POST /component-access/share/{id} — grant / change / revoke a subject's access on a
-- component, for the share popup. ADMIN-gated; the grant/revoke cascades through
-- the component service subtree path. The last-admin invariant is enforced at
-- the domain layer (ops.apply_subtree_access) so every caller is covered.
--   body: { subject_id, subject_type, access_mask } to grant/change,
--         { subject_id, subject_type, action: "revoke" } to remove.
-- subject_type is required (one of user, group, service): a body that omits it
-- or spells an unsupported kind is refused with 400 and changes nothing.

local http = require("http")
local json = require("json")
local security = require("security")
local component = require("component")
local http_errors = require("http_errors")
local access_policy = require("access_policy")
local share_subject = require("share_subject")
local http_context = require("http_context")
local error_envelope = require("error_envelope")
local envelope = require("envelope")

local ADMIN = component.ACCESS.ADMIN

local function new(dependencies: any?): any
    local deps = dependencies or {}
    local http = deps.http or http
    local json = deps.json or json
    local security = deps.security or security
    local component = deps.component or component
    local access_policy = deps.access_policy or access_policy
    local share_subject = deps.share_subject or share_subject

    local function handler()
        local res, req, context_err = http_context.require(http, true)
        if context_err then return nil, context_err end
        res:set_content_type(http.CONTENT.JSON)

        local actor, actor_err = security.actor()
        if actor_err then
            local status = http_errors.classify(actor_err)
            local payload = http_errors.response(actor_err)
            if status < 500 then payload.error = tostring(actor_err) end
            res:set_status(status)
            res:write_json(payload)
            return
        end
        if not actor then
            res:set_status(http.STATUS.UNAUTHORIZED)
            res:write_json({ success = false, error = "authentication required" })
            return
        end

        local component_id = req:param("id")
        if not component_id or component_id == "" then
            res:set_status(http.STATUS.BAD_REQUEST)
            res:write_json({ success = false, error = "id is required" })
            return
        end

        local raw, raw_err = req:body()
        if raw_err or type(raw) ~= "string" then
            res:set_status(http.STATUS.BAD_REQUEST)
            res:write_json({ success = false, error = "invalid request body" })
            return
        end
        local body, body_err = json.decode(raw)
        if body_err or type(body) ~= "table" then
            res:set_status(http.STATUS.BAD_REQUEST)
            res:write_json({ success = false, error = "invalid json" })
            return
        end

        local subject, subject_err = access_policy.normalize_share_subject(body)
        if subject_err then
            res:set_status(http.STATUS.BAD_REQUEST)
            res:write_json({ success = false, error = subject_err:message(), kind = subject_err:kind(),
                retryable = subject_err:retryable(), details = subject_err:details() })
            return
        end
        local subject_id = subject.id
        local raw_action = body.action
        if raw_action ~= nil and raw_action ~= "grant" and raw_action ~= "revoke" and raw_action ~= "deny" then
            res:set_status(http.STATUS.BAD_REQUEST)
            res:write_json({ success = false, error = "action must be one of grant, revoke, deny", kind = errors.INVALID })
            return
        end
        local revoke = raw_action == "revoke"
        local explicit_deny = raw_action == "deny"
        local has_access_mask = body.access_mask ~= nil
        local has_deny_mask = body.deny_mask ~= nil
        local preserve_access_mask = false
        local mask: integer? = component.ACCESS.READ
        local deny_mask = 0
        if not revoke then
            local default_deny = explicit_deny and (component.ACCESS.FULL or 15) or 0
            local normalized_deny, deny_err = access_policy.normalize_deny_mask(body.deny_mask, default_deny)
            if deny_err then
                res:set_status(http.STATUS.BAD_REQUEST)
                res:write_json({ success = false, error = deny_err:message(), kind = deny_err:kind(),
                    retryable = deny_err:retryable(), details = deny_err:details() })
                return
            end
            deny_mask = normalized_deny
            if explicit_deny and deny_mask == 0 then
                res:set_status(http.STATUS.BAD_REQUEST)
                res:write_json({ success = false, error = "deny_mask must be greater than 0 when action is deny", kind = errors.INVALID })
                return
            end
            if not has_access_mask and (explicit_deny or has_deny_mask) then
                -- Preserve any existing direct access_mask on conflict when caller
                -- only specifies deny_mask / action="deny".
                preserve_access_mask = true
                mask = nil
            else
                local normalized_mask, mask_err = access_policy.normalize_access_mask(body.access_mask, 1)
                if mask_err then
                    res:set_status(http.STATUS.BAD_REQUEST)
                    res:write_json({ success = false, error = mask_err:message(), kind = mask_err:kind(),
                    retryable = mask_err:retryable(), details = mask_err:details() })
                    return
                end
                mask = normalized_mask
            end
        end

        local is_site_admin, admin_err = access_policy.is_site_admin_actor(security, actor)
        if admin_err then
            local status = http_errors.classify(admin_err)
            local payload = http_errors.response(admin_err)
            if status < 500 then payload.error = tostring(admin_err) end
            res:set_status(status)
            res:write_json(payload)
            return
        end

        -- Gate: component ADMIN or instance-wide component.access.admin may change sharing.
        if not is_site_admin then
            local _, gate_err = component.validate_access(component_id, ADMIN)
            if gate_err then
                local status = http_errors.classify(gate_err)
                local payload = http_errors.response(gate_err)
                if status < 500 then payload.error = tostring(gate_err) end
                res:set_status(status)
                res:write_json(payload)
                return
            end
        end

        local _, owner, list_err = component.list_access(component_id)
        if list_err then
            local status = http_errors.classify(list_err)
            local payload = http_errors.response(list_err)
            if status < 500 then payload.error = tostring(list_err) end
            res:set_status(status)
            res:write_json(payload)
            return
        end

        -- Canonicalize email user aliases AFTER caller authorization and BEFORE
        -- owner comparison so an email alias can never bypass owner protection.
        -- On revoke, allow resolving deleted users without failing on exists == false.
        local canonical_subject_id, resolve_err
        if revoke then
            canonical_subject_id, resolve_err = share_subject.resolve_for_revoke(subject_id, subject.subject_type)
        else
            canonical_subject_id, resolve_err = share_subject.resolve(subject_id, subject.subject_type)
        end
        if resolve_err or not canonical_subject_id then
            local err_obj = resolve_err or errors.new({ message = "share subject does not exist", kind = errors.INVALID })
            local status = http_errors.classify(err_obj)
            local payload = http_errors.response(err_obj)
            if status < 500 then payload.error = err_obj:message() end
            res:set_status(status)
            res:write_json(payload)
            return
        end

        -- The owner's access is fixed for ordinary component admins — they always
        -- retain full control of their component. Compare typed user subjects only.
        -- An instance operator holding component.access.admin may apply or clear an
        -- explicit deny on the owner while preserving FULL access_mask, but may not
        -- revoke the owner's grant row or downgrade the owner's access_mask.
        if owner and subject.subject_type == "user" and canonical_subject_id == owner then
            if not is_site_admin or revoke then
                res:set_status(http.STATUS.BAD_REQUEST)
                res:write_json({ success = false, error = "the owner's access can't be changed" })
                return
            end
            if not preserve_access_mask and mask ~= (component.ACCESS.FULL or 15) then
                res:set_status(http.STATUS.BAD_REQUEST)
                res:write_json({ success = false, error = "the owner's access_mask cannot be downgraded; use deny_mask to restrict access" })
                return
            end
        end

        local service, service_err = component.get_service()
        if not service_err then service, service_err = error_envelope.binding(service, nil, revoke and "revoke_subtree" or "grant_subtree", "open component sharing service", "component_http_operation_response") end
        if service_err then
            local status = http_errors.classify(service_err)
            local payload = http_errors.response(service_err)
            payload.error = "component service unavailable"
            res:set_status(status)
            res:write_json(payload)
            return
        end

        -- A grant/deny/revoke is the source of inheritance for the whole subtree, so
        -- every share cascades through the subtree path (a direct row on a node
        -- reaches its descendants).
        local subtree_subject, subtree_err = access_policy.subtree_subject({ id = canonical_subject_id, subject_type = subject.subject_type })
        if subtree_err then
            res:set_status(http.STATUS.BAD_REQUEST)
            res:write_json({ success = false, error = subtree_err:message(), kind = subtree_err:kind(),
                retryable = subtree_err:retryable(), details = subtree_err:details() })
            return
        end
        local result, apply_err
        if revoke then
            result, apply_err = service:revoke_subtree({ root_component_id = component_id, subject = subtree_subject })
        else
            local grant_req: { [string]: any } = { root_component_id = component_id, subject = subtree_subject }
            if not preserve_access_mask then grant_req.access_mask = mask end
            if has_deny_mask or preserve_access_mask then grant_req.deny_mask = deny_mask end
            result, apply_err = service:grant_subtree(grant_req)
        end
        if not apply_err then
            result, apply_err = error_envelope.binding(result, nil, nil, "share component", "component_http_operation_response")
            if not apply_err then apply_err = envelope.error_of(result, "share component") end
        end
        if apply_err then
            local status = http_errors.classify(apply_err)
            local payload = http_errors.response(apply_err)
            if status < 500 then payload.error = (result and result.error) or tostring(apply_err) end
            res:set_status(status)
            res:write_json(payload)
            return
        end

        local response_action = revoke and "revoke" or ((explicit_deny or (deny_mask > 0 and (preserve_access_mask or mask == 0))) and "deny" or "grant")
        local response_result: { [string]: any } = {
            component_id = component_id,
            subject_id = canonical_subject_id,
            subject_type = subject.subject_type,
            action = response_action,
        }
        if not revoke and (has_deny_mask or preserve_access_mask) then
            local effective_mask = mask
            if effective_mask == nil and type(result) == "table" and result.access_mask ~= nil then
                effective_mask = result.access_mask
            end
            if effective_mask ~= nil then response_result.access_mask = effective_mask end
            response_result.deny_mask = deny_mask
        end
        res:set_status(http.STATUS.OK)
        res:write_json({ success = true, result = response_result })
    end

    return { handler = handler }
end

local default = new()
default.new = new
return default
