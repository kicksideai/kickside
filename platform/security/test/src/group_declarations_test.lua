-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local groups = require("groups")
local registry_memo = require("registry_memo")

local function define_tests()
    test.describe("Group composition declarations", function()
        local version_id
        local source = {current_version = function() return {id = function() return version_id end}, nil end}
        local scans, listed

        local function find(filter)
            scans = scans + 1
            test.eq(filter["meta.type"], "kickside.security.group_composition")
            return listed, nil
        end

        test.before_each(function()
            version_id, scans, listed = "v1", 0, {}
        end)

        test.it("scans the registry once per version for repeated resolves", function()
            local memo = registry_memo.new(source)
            local first, first_err = groups.declarations(find, memo)
            test.is_nil(first_err)
            local second = groups.declarations(find, memo)
            test.eq(scans, 1)
            test.eq(second, first)
        end)

        test.it("sees a changed declaration set on the next call after the version moves", function()
            local memo = registry_memo.new(source)
            local before = groups.declarations(find, memo)
            test.is_nil(before["kickside.security.scopes:added"])
            listed = {{id = "app:composition", data = {group_id = "kickside.security.scopes:added", policies = {}}}}
            version_id = "v2"
            local after, after_err = groups.declarations(find, memo)
            test.is_nil(after_err)
            test.ok(after["kickside.security.scopes:added"] ~= nil, "the new declaration is indexed")
            test.eq(scans, 2)
        end)

        test.it("does not keep a failed scan", function()
            local memo = registry_memo.new(source)
            local failure = errors.new({kind = errors.UNAVAILABLE, message = "registry unavailable"})
            local failing = function() scans = scans + 1; return nil, failure end
            local value, err = groups.declarations(failing, memo)
            test.is_nil(value); test.eq(err, failure)
            local recovered, recovered_err = groups.declarations(find, memo)
            test.is_nil(recovered_err); test.ok(recovered ~= nil, "the next call reads again")
            test.eq(scans, 2)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(o) return run_cases(o) end }
