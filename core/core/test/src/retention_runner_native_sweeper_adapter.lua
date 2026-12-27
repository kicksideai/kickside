local fixture = require("fixture")
return {run = fixture.sweep, next_receipt_deadline_ms = fixture.receipt_deadline,
    prune_pin_tombstones = function() return 0, false, nil end,
    next_pin_tombstone_deadline_ms = function() return nil, nil end,
    reclaim_sqlite_pages = function() return false, nil end}
