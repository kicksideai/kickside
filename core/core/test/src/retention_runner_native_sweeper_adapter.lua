local fixture = require("fixture")
return {run = fixture.sweep, next_receipt_deadline_ms = fixture.receipt_deadline,
    reclaim_sqlite_pages = function() return false, nil end}
