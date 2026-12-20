local state = require("state")

return {
    write_bundle = function(_storage, _path, _components)
        state.assembled()
        return true, nil
    end,
    read_header = function(_storage, _path)
        local parts = {}
        for _, name in ipairs(state.part_names()) do parts[#parts + 1] = { name = name, len = 2 } end
        return { data_offset = 0, components = {
            { component_id = "original-component", shell = {}, has_portable = state.has_portable(),
                parts = parts },
        } }, nil
    end,
    extract_part = function(_storage, _bundle_path, _offset, _len, destination)
        state.extracted(destination)
        return true, nil
    end,
}
