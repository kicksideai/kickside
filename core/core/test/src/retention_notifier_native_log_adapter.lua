-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local fixture = require("fixture")
local log = {}
function log:named(_name: string): any return self end
function log:warn(message: string, fields: any): () fixture.warnings[#fixture.warnings + 1] = {message = message, fields = fields} end
return log
