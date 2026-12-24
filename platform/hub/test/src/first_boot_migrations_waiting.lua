-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local channel = require("channel")
local process = require("process")
local time = require("time")

return {
    ready = function(): (boolean?, error?)
        local events = process.events()
        assert(process.send("app:first_boot_migrations_observer", "trace", "waiting"))
        local deadline = time.after("5s")
        while true do
            local selected = channel.select({ events:case_receive(), deadline:case_receive() })
            if selected.channel == deadline then
                assert(process.send("app:first_boot_migrations_observer", "trace", "timed_out"))
                return nil, errors.new({ kind = errors.TIMEOUT, message = "migration wait timed out" })
            end
            local event = selected.value
            if type(event) == "table" and event.kind == process.event.CANCEL then
                assert(process.send("app:first_boot_migrations_observer", "trace", "canceled"))
                return nil, errors.new({ kind = errors.CANCELED, message = "migration wait cancelled" })
            end
        end
    end,
}
