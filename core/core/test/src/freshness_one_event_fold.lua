-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
return {run = function(input: table): table
    return {body = {seen = input.events[1].seq}, last_seq = input.events[1].seq}
end}
