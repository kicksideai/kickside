local test_state = require("test_state")

local M = {}

function M.verify_and_link(code: string, provider: string, external_id: string, display_name: string): (string?, any?)
    test_state.set_link({ code = code, provider = provider, external_id = external_id, display_name = display_name })
    if code == "valid-code" or code:upper() == "ABCD2345" then return "user-1", nil end
    if code == "lookup-down" then
        return nil, errors.new({ kind = errors.INTERNAL, message = "lookup failed at db.internal" })
    end
    if code == "bot-owner" then
        return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "Authentication failed" })
    end
    return nil, "invalid code"
end

function M.resolve_link(provider: string, external_id: string): (any?, string?)
    if external_id == "ext-linked" then
        return { link_id = "link-1", user_id = "user-1", default_agent_id = "" }, nil
    end
    return nil, nil
end

return M
