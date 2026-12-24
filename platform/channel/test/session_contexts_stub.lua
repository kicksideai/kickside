-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}

type Row = { session_id: string, type: string, text: string }
M.rows = {} :: { Row }
M.write_error = nil :: string?

function M.reset()
    M.rows = {}
    M.write_error = nil
end

function M.open(session_id: string)
    local reader = {}
    function reader:contexts()
        local contexts = {}
        function contexts:type(context_type: string)
            local query = {}
            function query:count()
                local count = 0
                for _, row in ipairs(M.rows) do
                    if row.session_id == session_id and row.type == context_type then count = count + 1 end
                end
                return count, nil
            end
            return query
        end
        return contexts
    end
    return reader, nil
end

function M.new(session_id: string)
    local writer = {}
    function writer:add_session_context(context_type: string, text: string, _timestamp: string?)
        if M.write_error then return nil, M.write_error end
        M.rows[#M.rows + 1] = { session_id = session_id, type = context_type, text = text }
        return "context-" .. tostring(#M.rows), nil
    end
    return writer, nil
end

return M
