-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The native delete worker fixtures cover the worker's own steps on fixture
-- rows; the component they name owns nothing.
return { settle = function(_component_id: string): (boolean?, error?, any?) return true, nil, nil end }
