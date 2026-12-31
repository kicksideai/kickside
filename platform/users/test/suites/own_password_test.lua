-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local crypto = require("crypto")
local registry = require("registry")
local http_client = require("http_client")
local json = require("json")
local users = require("user_repo")
local groups = require("user_groups_repo")
local lifecycle = require("user_lifecycle_repo")
local session = require("session")

local PASSWORD = "own-password-fixture-0001"
local REPLACEMENT = "own-password-fixture-0002"

local function request(method, path, payload, token)
    local port = assert(tostring(assert(registry.get("app:gateway")).data.addr):match(":(%d+)$"))
    local response, err = http_client.request(method, "http://127.0.0.1:" .. port .. path, {
        headers = {Authorization = token and "Bearer " .. token or nil, ["Content-Type"] = "application/json"},
        body = payload and assert(json.encode(payload)) or nil,
    })
    test.is_nil(err)
    return response, assert(json.decode(response.body))
end

local function define_tests()
    test.describe("own password change", function()
        local original, id, token

        test.before_each(function()
            original = assert(registry.current_version())
            local changes = assert(registry.snapshot()):changes()
            local router = assert(registry.get("app:api"))
            router.data.middleware = {"token_auth"}
            router.data.options = {token_store = "kickside.users.security:tokens"}
            changes:update(router)
            test.is_nil(select(2, changes:apply()))
            id = assert(crypto.random.uuid())
            test.not_nil((users.create({user_id = id, email = id .. "@test.local", password = PASSWORD, status = "active"})))
            test.not_nil((groups.assign_user_to_group(id, "app.security:user")))
            token = assert(session.mint(assert(groups.get_user_with_groups(id)))).token
        end)

        test.after_each(function()
            lifecycle.delete_if_exists(id)
            test.is_nil(select(2, registry.apply_version(original)))
        end)

        test.it("answers a wrong current password as wrong input of a signed-in person", function()
            local response, body = request("PUT", "/api/user/me", {password = REPLACEMENT, current_password = "wrong-password-0000"}, token)
            test.eq(response.status_code, 400, tostring(response.body))
            test.is_false(body.success)
            test.eq(body.error, "current password is incorrect")
            test.eq(request("GET", "/api/user/me", nil, token).status_code, 200)
            test.eq(request("POST", "/api/public/user/token", {user_id = id, password = PASSWORD}).status_code, 200)
        end)

        test.it("says why it refuses a replacement password that is too short", function()
            local response, body = request("PUT", "/api/user/me",
                {password = "short", current_password = PASSWORD, full_name = "New Name"}, token)
            test.eq(response.status_code, 400, tostring(response.body))
            test.is_false(body.success)
            test.eq(body.error, "Password must be at least 8 characters")
            test.eq(body.code, "INVALID_FIELD_VALUE")
            local current, me = request("GET", "/api/user/me", nil, token)
            test.eq(current.status_code, 200)
            test.neq(me.user.full_name, "New Name")
        end)

        test.it("answers 401 without a session", function()
            local response = request("PUT", "/api/user/me", {password = REPLACEMENT, current_password = PASSWORD})
            test.eq(response.status_code, 401, tostring(response.body))
        end)
    end)
end

return {run = test.run_cases(define_tests)}
