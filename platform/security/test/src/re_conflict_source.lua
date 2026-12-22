-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
return {project = function()
    return nil, errors.new({kind = errors.CONFLICT, retryable = true, message = "registry version moved"})
end}
