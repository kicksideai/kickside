-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local state = require("state")

return {
    ACCESS = { READ = 1, WRITE = 2 },
    open = function(_id, _access, _contract)
        return {
            export = function(_self, args)
                local names = state.part_names()
                state.write_parts(args.path, names)
                return { success = true, manifest = { files = names } }, nil
            end,
            import_into = function(_self, _args)
                return { success = true }, nil
            end,
        }, nil
    end,
}
