"""Exercise the actual Lua cleanup and materialization failure paths with stubs.

Run with python3 and a Lua interpreter available on PATH. Native Wippy proof
is still needed for process, registry and SQL integration.
"""
from pathlib import Path
import subprocess

source = (Path(__file__).with_name('src') / 'scope_reconcile_handoff_test.lua').read_text()
segment = source[source.index('local spawned:'):source.index('\nlocal function execute(')]
segment = segment.replace('local spawned: { any } = {}', 'local spawned = {}')
segment = segment.replace('local pending_restore: any = nil', 'local pending_restore = nil')
segment = segment.replace('local function spawn(): string', 'local function spawn()')
segment = segment.replace('(): ()', '()')
script = '''
local process = {event = {EXIT = "exit"}}
local events, timer = {}, {}
local queue = {}
local cancel_ok, cancel_error, calls, restores = true, nil, 0, 0
function events:case_receive() return self end
function timer:case_receive() return self end
function process.events() return events end
function process.cancel(pid) calls = calls + 1; return cancel_ok, cancel_error end
local time = {after = function() return timer end}
local channel = {select = function() return table.remove(queue, 1) or {channel = timer} end}
local registry = {apply_version = function(original) restores = restores + 1; return true, nil end}
local REPLY_TIMEOUT, PROJECTOR = "5s", "projector"
''' + segment + '''
local function reset() spawned = {}; pending_restore = nil; queue = {}; cancel_ok = true; cancel_error = nil; calls = 0; restores = 0 end
local function exit(pid, err) queue[#queue + 1] = {channel = events, value = {kind = "exit", from = pid, result = {error = err}}} end
local function has(text, expected) assert(string.find(tostring(text), expected, 1, true), tostring(text)) end
-- A completed manual stop must not be cancelled again by after_each.
reset(); spawned = {"p"}; exit("p"); stop_spawned(); after_each(); assert(calls == 1 and #spawned == 0)
-- A projector that died before cancellation is removed only after EXIT, but
-- its abnormal exit and the original assertion both remain visible.
reset(); spawned = {"p"}; cancel_ok = false; cancel_error = "process not found"; exit("p", "projector crashed")
pending_restore = {original = {}, ok = false, failure = "original assertion"}
local ok, err = pcall(finish_registry_case); assert(not ok); has(err, "original assertion"); has(err, "process not found"); has(err, "projector crashed"); assert(restores == 1 and #spawned == 0 and pending_restore == nil); after_each(); assert(calls == 1)
-- A live or unknown writer blocks restore and keeps the original failure on retry.
reset(); spawned = {"p"}; pending_restore = {original = {}, ok = false, failure = "original assertion"}
ok, err = pcall(finish_registry_case); assert(not ok and restores == 0 and #spawned == 1); has(err, "original assertion"); has(err, "exit not observed")
exit("p"); ok, err = pcall(after_each); assert(not ok); has(err, "original assertion"); assert(restores == 1 and #spawned == 0 and pending_restore == nil)
-- One failed stop does not skip another owned process.
reset(); spawned = {"p", "q"}; exit("q"); exit("p", "unexpected"); ok, err = pcall(stop_spawned); assert(not ok); has(err, "unexpected"); assert(calls == 2 and #spawned == 0)
print("cleanup checks passed")
'''
subprocess.run(['lua', '-'], input=script, text=True, check=True)

from pathlib import Path
import subprocess

source = (Path(__file__).with_name('src') / 'scope_reconcile_handoff_test.lua').read_text()
helper = source[source.index('local spawned:'):source.index('\nlocal function execute(')]
helper = helper.replace('local spawned: { any } = {}', 'local spawned = {}')
helper = helper.replace('local pending_restore: any = nil', 'local pending_restore = nil')
helper = helper.replace('local function spawn(): string', 'local function spawn()')
helper = helper.replace('(): ()', '()')
start = source.index('        test.it("retains native reconciliation causes')
end = source.index('        test.it("returns schema reconciliation errors', start)
case = source[start:end]
script = '''
local fail_at, restores, releases, deletes, inserted, current_pid, delete_once, trigger_calls
local test = {}
function test.it(name, fn) test.case = fn end
function test.is_nil(value, message) assert(value == nil, message or tostring(value)) end
function test.is_true(value) assert(value) end
local process = {event = {EXIT = "exit"}}
local events, timer = {}, {}
function events:case_receive() return self end
function timer:case_receive() return self end
function process.events() return events end
function process.spawn_monitored() if fail_at == "spawn" then return nil, "spawn failure" end; current_pid = "p"; return "p", nil end
function process.cancel() return true, nil end
local channel = {select = function() return {channel = events, value = {kind = "exit", from = current_pid, result = {}}} end}
local time = {after = function() return timer end}
local PROJECTOR, REPLY_TIMEOUT = "projector", "5s"
local registry = {}
function registry.current_version() return "version" end
function registry.apply_version() restores = restores + 1; return true, nil end
function registry.snapshot() return {changes = function() return {
  create = function() end,
  apply = function() if fail_at == "apply" then return nil, "apply failure" end; return true, nil end} end} end
local uuid = {v7 = function() return "unique-id" end}
local projection = {group_set = function() return {current = true}, nil end}
local trigger = {trigger = function()
  trigger_calls = trigger_calls + 1
  if fail_at == "trigger" then return nil, "trigger failure" end
  if (fail_at == "after_insert" or fail_at == "delete" or fail_at == "release") and trigger_calls > 1 then error("after insert failure") end
  return true
end}
local db = {}
function db:execute(statement, args)
  if string.find(statement, "INSERT", 1, true) then
    inserted = true
    if fail_at == "seed" then return nil, "insert failure" end
    return true, nil
  end
  assert(args[1] == "native_materialize_uniqueid")
  deletes = deletes + 1
  if fail_at == "delete" and not delete_once then delete_once = true; return nil, "delete failure" end
  inserted = false; return true, nil
end
function db:release() releases = releases + 1; if fail_at == "release" and releases == 1 then return nil, "release failure" end; return true, nil end
local sql = {get = function() return db end}
function request() if fail_at == "request" then return nil, "request failure" end; return {success = true}, nil end
''' + helper + case + '''
local function run_failure(which)
  fail_at = which; restores = 0; releases = 0; deletes = 0; inserted = false; current_pid = nil; delete_once = false; trigger_calls = 0
  spawned = {}; pending_restore = nil
  local ok, err = pcall(test.case)
  assert(not ok, which .. " should fail")
  if which == "delete" then
    assert(restores == 0 and inserted and releases == 1, "failed delete must defer restore and release DB")
    local ok2, err2 = pcall(after_each); assert(not ok2); assert(string.find(tostring(err2), "after insert failure", 1, true))
    assert(restores == 1 and not inserted and releases == 2 and deletes == 2)
  elseif which == "release" then
    assert(restores == 0 and not inserted and releases == 1, "failed release must defer restore")
    local ok2, err2 = pcall(after_each); assert(not ok2); assert(string.find(tostring(err2), "after insert failure", 1, true))
    assert(restores == 1 and not inserted and releases == 2 and deletes == 2)
  else
    assert(restores == 1 and not inserted, which .. " must restore")
    if which == "seed" then assert(releases == 1 and deletes == 1) end
  end
end
for _, phase in ipairs({"apply", "spawn", "request", "trigger", "seed", "delete", "release"}) do run_failure(phase) end
print("materialization failure-path checks passed")
'''
subprocess.run(['lua', '-'], input=script, text=True, check=True)
