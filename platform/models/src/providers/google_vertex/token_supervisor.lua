local token_supervisor_loop = require("token_supervisor_loop")

local M = {}

function M.main()
    return token_supervisor_loop.run()
end

return M
