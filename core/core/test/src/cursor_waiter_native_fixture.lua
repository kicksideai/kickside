local M = {stage = "", source = nil :: error?}
function M.reset(stage: string, source: error?): ()
    M.stage, M.source = stage, source
    M.lookups, M.sends, M.calls, M.listens, M.unlistens = 0, 0, 0, 0, 0
    M.pid = "broker"
end
function M.can(): boolean return M.stage ~= "denied" end
return M
