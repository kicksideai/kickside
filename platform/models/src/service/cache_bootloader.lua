local models_repo = require("models_repo")
local store = require("store")
local env = require("env")
local registry = require("registry")
local models_types = require("models_types")

local function evict(store_id: string, keys: {string}): any?
    local entry, lookup_err = registry.get(store_id)
    if errors.is(lookup_err, errors.NOT_FOUND) then return nil end
    if lookup_err then return lookup_err end
    if not entry then return nil end
    local cache, open_err = store.get(store_id)
    if not cache then return open_err end
    for _, key in ipairs(keys) do
        local _, err = cache:delete(key)
        if err and not errors.is(err, errors.NOT_FOUND) then
            cache:release()
            return err
        end
    end
    cache:release()
    return nil
end

local M = {}

function M.run()
    local evict_err = evict(models_types.CACHE_ID, {"snapshot", "google_oauth2_token"})
    if not evict_err then
        local previous_token_store = env.get("APP_CACHE") or "app:cache"
        if previous_token_store ~= models_types.CACHE_ID then
            evict_err = evict(previous_token_store, {"google_oauth2_token"})
        end
    end
    if evict_err then
        return {status = "error", message = "legacy Models cache eviction failed"}
    end
    local _, err = models_repo.reload()
    if err then
        return { status = "error", message = "models cache warm failed: " .. tostring(err) }
    end
    return { status = "success", message = "models cache warmed" }
end

return M
