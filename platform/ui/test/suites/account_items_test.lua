-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")
local security = require("security")

local function answer(denied)
    local policies = {security.policy("app:admin")}
    if denied then policies[#policies + 1] = security.policy("kickside.ui:shell_access_deny") end
    local result, err = funcs.new():with_actor(security.new_actor("account-member", {}))
        :with_scope(security.new_scope(policies)):call("kickside.ui:account_items_probe")
    test.is_nil(err)
    test.eq(result.status, 200)
    test.is_true(result.body.success)
    return result.body
end

local function by_key(rows)
    local found = {}
    for _, row in ipairs(rows) do found[row.key] = row end
    return found
end

local function position(rows, key)
    for index, row in ipairs(rows) do
        if row.key == key then return index end
    end
    return nil
end

local function define_tests()
    test.describe("Account items and Profile tabs", function()
        test.it("lists an entry with both tags as a tab and as a popup, each with its own component", function()
            local body = answer(false)
            local item = assert(by_key(body.items)["both-fixture"])
            local tab = assert(by_key(body.tabs)["both-fixture"])
            test.eq(item.component_tag, "fixture-both-popup")
            test.is_nil(item.render)
            test.eq(item.tab, true)
            test.eq(tab.component_tag, "fixture-both-tab")
            test.eq(tab.render, "component")
            for _, row in ipairs({item, tab}) do
                test.eq(row.label, "Both")
                test.eq(row.icon, "tabler:user")
                test.eq(row.order, 20)
            end
        end)

        test.it("keeps a tab out of the popups and a popup out of the tabs", function()
            local body = answer(false)
            local items, tabs = by_key(body.items), by_key(body.tabs)
            test.not_nil(tabs["tab-fixture"])
            test.is_nil(items["tab-fixture"])
            test.not_nil(items["popup-fixture"])
            test.is_nil(assert(items["popup-fixture"]).tab)
            test.is_nil(tabs["popup-fixture"])
        end)

        test.it("orders both lists and fills the label and icon", function()
            local body = answer(false)
            test.is_true(position(body.tabs, "tab-fixture") < position(body.tabs, "both-fixture"))
            test.is_true(position(body.items, "both-fixture") < position(body.items, "popup-fixture"))
            local tab = assert(by_key(body.tabs)["tab-fixture"])
            test.eq(tab.label, "tab-fixture")
            test.eq(tab.icon, "tabler:link")
        end)

        test.it("drops malformed tags", function()
            local body = answer(false)
            test.is_nil(by_key(body.items)["malformed-fixture"])
            test.is_nil(by_key(body.tabs)["malformed-fixture"])
        end)

        test.it("lists an entry with an access only for the people who hold it", function()
            for _, denied in ipairs({false, true}) do
                local body = answer(denied)
                test.eq(by_key(body.items)["gated-fixture"] ~= nil, not denied)
                test.eq(by_key(body.tabs)["gated-fixture"] ~= nil, not denied)
            end
        end)
    end)
end

return {run = test.run_cases(define_tests)}
