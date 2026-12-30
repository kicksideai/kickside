return { resolve = function(input: any): (any?, error?)
    if input.id then
        local missing = input.id == "unknown@northwind.example"
            or input.id == "deleted-northwind-id"
            or tostring(input.id):sub(1, 8) == "phantom-"
        return { exists = not missing }, nil
    end
    local ref = input.refs[1]
    if ref.id == "unknown@northwind.example" then
        return { principals = { { type = "user", id = ref.id, label = ref.id } } }, nil
    end
    if ref.id == "deleted@northwind.example" then
        return { principals = { { type = "user", id = "deleted-northwind-id", label = "Deleted Member" } } }, nil
    end
    if ref.id == "failure@northwind.example" then return nil, errors.new({message = "Northwind directory failure", kind = errors.UNAVAILABLE, retryable = false,
        details = {code = "directory_dependency", field = "refs"}}) end
    if ref.id == "missing@northwind.example" then return { principals = {} }, nil end
    return { principals = { { type = "user", id = "northwind-member-id", label = "Northwind Member" } } }, nil
end, groups = function(input: any): any
    local uid = type(input) == "table" and type(input.id) == "string" and input.id or ""
    if uid:find("grp%-alpha", 1) then
        return { active = true, groups = { "directory-members", "grp-alpha" } }, nil
    end
    if uid:find("grp%-beta", 1) then
        return { active = true, groups = { "directory-members", "grp-beta" } }, nil
    end
    return { active = true, groups = { "directory-members" } }, nil
end }
