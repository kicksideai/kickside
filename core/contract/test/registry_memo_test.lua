-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry_memo = require("registry_memo")

local function define_tests()
    test.describe("Registry memo", function()
        local version_id, version_err
        local source = {current_version = function()
            return {id = function() return version_id end}, version_err
        end}
        local builds

        local function counted(value, build_err)
            return function()
                builds = builds + 1
                return value, build_err
            end
        end

        test.before_each(function()
            version_id, version_err, builds = "v1", nil, 0
        end)

        test.it("builds a key once while the version holds", function()
            local memo = registry_memo.new(source)
            local first = memo.get("k", counted({n = 1}))
            local second = memo.get("k", counted({n = 2}))
            test.eq(builds, 1)
            test.eq(second, first)
            test.eq(second.n, 1)
        end)

        test.it("keeps keys apart", function()
            local memo = registry_memo.new(source)
            memo.get("a", counted("A"))
            test.eq(memo.get("b", counted("B")), "B")
            test.eq(memo.get("a", counted("other")), "A")
            test.eq(builds, 2)
        end)

        test.it("builds again after the registry version changes", function()
            local memo = registry_memo.new(source)
            memo.get("k", counted("old"))
            version_id = "v2"
            test.eq(memo.get("k", counted("new")), "new")
            test.eq(builds, 2)
            test.eq(memo.get("k", counted("again")), "new")
            test.eq(builds, 2)
        end)

        test.it("treats a numeric version id like a string id", function()
            local memo = registry_memo.new(source)
            version_id = 7
            memo.get("k", counted("x"))
            memo.get("k", counted("y"))
            test.eq(builds, 1)
        end)

        test.it("keeps an absent answer", function()
            local memo = registry_memo.new(source)
            local value, err = memo.get("k", counted(nil))
            test.is_nil(value); test.is_nil(err)
            memo.get("k", counted("later"))
            test.eq(builds, 1)
        end)

        test.it("returns a failed build and builds again on the next call", function()
            local memo = registry_memo.new(source)
            local failure = errors.new({kind = errors.UNAVAILABLE, message = "registry unavailable"})
            local value, err = memo.get("k", counted(nil, failure))
            test.is_nil(value); test.eq(err, failure)
            test.eq(memo.get("k", counted("ok")), "ok")
            test.eq(builds, 2)
        end)

        test.it("returns a version failure without building", function()
            local memo = registry_memo.new(source)
            version_err = errors.new({kind = errors.UNAVAILABLE, message = "version unavailable"})
            local value, err = memo.get("k", counted("x"))
            test.is_nil(value); test.eq(err, version_err)
            test.eq(builds, 0)
            version_err = nil
            test.eq(memo.get("k", counted("x")), "x")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(o) return run_cases(o) end }
