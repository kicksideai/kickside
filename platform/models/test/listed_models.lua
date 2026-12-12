-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The model list app:listed_provider declares: one provider model.
local function models(args: any): any
    if args.profile_id == "fixture-failing-list" then error("private provider detail") end
    if args.profile_id == "fixture-empty-list" then return { models = {} } end
    if args.profile_id == "fixture-missing-list" then return {} end
    if args.profile_id == "fixture-map-list" then return { models = { x = "model" } } end
    if args.profile_id == "fixture-invalid-id" then return { models = { false } } end
    if args.profile_id == "fixture-sync-invalid" then return { models = { "listed-model", false } } end
    if args.profile_id == "fixture-sync-failed" then
        return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "private provider detail" })
    end
    if args.profile_id == "fixture-sync-listed" then return { models = { "listed-model", "vendor/listed-embed" } } end
    return { models = { "listed-model" } }
end

return { models = models }
