return {
    allow = function() return true end,
    invalid = function() return "allowed" end,
    refuse_false = function(): boolean return false end,
    empty_nil = function(): any? return nil end,
    malformed_table = function(): { [string]: any } return {} end,
    refuse = function()
        return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "fixture credential refusal"})
    end,
}
