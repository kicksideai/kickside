local M = {}
function M.resolve(field: string): string?
    if field == "id" then return "adapter-client" end
    return nil
end
function M.tenant(): string?
    return nil
end
return M
