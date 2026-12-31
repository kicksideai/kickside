-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local errors = require("errors")
local drive = require("drive")
local ledger = require("round_ledger")
local history = require("round_history")

-- A round that loses the ability to commit leaves the deliveries it reserved
-- unconfirmed. Each place that discards a round token without a commit runs
-- record_tx on the drive row it holds, in the same transaction, so those
-- deliveries become uncertain for people (one history event) and for the
-- drive's uncertain_count exactly once.
local M = {}
type Map = { [string]: any }
type Retention = history.Retention
M.Retention = Retention

local function internal(message: string, cause: any): error
    return errors.new({kind=errors.INTERNAL,retryable=true,message=message .. ": " .. tostring(cause)})
end

-- record_tx(tx, d, now, retention) -> the number of deliveries made uncertain.
-- d is the locked drive row whose round token is being discarded; retention is
-- history.retention(), resolved before the transaction.
function M.record_tx(tx: any, d: Map, now: string, retention: Retention): (integer?, error?)
    local token = d.round_token
    if type(token) ~= "string" or token == "" then return 0, nil end
    local owner, port = tostring(d.automation_id), ledger.source_port(d)
    local rows, read_err = tx:query("SELECT item_key,identity_key,envelope_json,execution_identity_json,attempts FROM " .. ledger.TABLE
        .. " WHERE owner_id=$1 AND source_port=$2 AND state='uncertain'", { owner, port })
    if read_err or type(rows) ~= "table" then return nil, internal("abandoned round ledger read fails", read_err or "missing rows") end
    local recorded = 0
    for _, row in ipairs(rows :: {Map}) do
        local item, decode_err = json.decode(tostring(row.envelope_json))
        if decode_err or type(item) ~= "table" then return nil, internal("ledger item is not JSON", decode_err) end
        local reservation = (item :: Map).reservation
        if type(reservation) == "table" and reservation.round == token and reservation.recorded ~= true then
            local event_err = history.uncertain_tx(tx, { automation_id = owner, drive_key = d.drive_key, round_token = token,
                source_port = port, item_key = row.item_key, identity_key = row.identity_key,
                execution_identity_json = row.execution_identity_json, attempts = tonumber(row.attempts) or 1, round_at = now }, retention)
            if event_err then return nil, event_err end
            reservation.recorded = true
            local encoded, encode_err = json.encode(item)
            if encode_err then return nil, internal("ledger item encoding fails", encode_err) end
            local _, write_err = tx:execute("UPDATE " .. ledger.TABLE .. " SET envelope_json=$1"
                .. " WHERE owner_id=$2 AND source_port=$3 AND item_key=$4 AND identity_key=$5",
                { encoded, owner, port, row.item_key, row.identity_key })
            if write_err then return nil, internal("abandoned round ledger write fails", write_err) end
            recorded = recorded + 1
        end
    end
    if recorded > 0 then
        local _, count_err = tx:execute("UPDATE " .. drive.TABLE .. " SET uncertain_count=uncertain_count+$1"
            .. " WHERE automation_id=$2 AND drive_key=$3", { recorded, owner, d.drive_key })
        if count_err then return nil, internal("abandoned round count write fails", count_err) end
    end
    return recorded, nil
end

-- fence_for_command_tx(tx, automation_id, drive_keys, command_id, generation,
-- retention) fences the drives under a command and records what their abandoned rounds
-- left unconfirmed. The drives are locked by the caller.
function M.fence_for_command_tx(tx: any, automation_id: string, drive_keys: {string}, command_id: string, generation: integer, retention: Retention): error?
    local locked, lock_err = drive.lock_tx(tx, automation_id, drive_keys)
    if lock_err then return lock_err end
    local now = drive.utc_now()
    for _, key in ipairs(drive.sorted_keys(drive_keys)) do
        local row = (locked :: {[string]: Map})[key]
        if row then
            local _, record_err = M.record_tx(tx, row, now, retention)
            if record_err then return record_err end
        end
    end
    return drive.fence_for_command_tx(tx, automation_id, drive_keys, command_id, generation)
end

return M
