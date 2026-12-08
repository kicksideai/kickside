-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The mounted source tests the decoder against deliberately malformed SQL responses.
type DB = { query: (self: unknown, statement: string, args: {string}) -> (unknown, error?) }
type Transaction = DB
return {}
