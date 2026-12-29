-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Delegates automations_lib calls to the shared list_race_stub so the fixture
-- imports distinct library entries for component and automations_lib.
local stub = require("stub")

return {
    read_config = stub.read_config,
    status = stub.status,
}
