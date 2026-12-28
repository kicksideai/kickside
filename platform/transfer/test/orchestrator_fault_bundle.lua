local state = require("state")

return {
    write_bundle = function(_storage, _path, _components)
        state.assembled()
        return true, nil
    end,
    read_header = function(_storage, _path)
        local parts = {}
        local lens = state.get_part_lens()
        for i, name in ipairs(state.part_names()) do
            local len = (lens ~= nil) and lens[i] or 2
            parts[#parts + 1] = { name = name, len = len }
        end
        return { data_offset = state.get_data_offset(), components = {
            { component_id = "original-component", shell = {}, has_portable = state.has_portable(),
                parts = parts },
        } }, nil
    end,
    extract_part = function(_storage, _bundle_path, _offset, _len, destination)
        state.extracted(destination)
        return true, nil
    end,
}
