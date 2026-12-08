-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local users = require("user_repo")
local groups = require("user_groups_repo")
local list = require("list_users")
local support = require("user_repo_support")

local function execute(statement: string, params: any, resource: string?): any?
    local db, err = sql.get(resource or "app:db")
    if err then return err end
    local _, write_err = db:execute(statement, params)
    db:release()
    return write_err
end

local function with_users(count: integer, body)
    local ids = {}
    for _ = 1, count do
        local id = uuid.v4()
        local user, err = users.create({ user_id = id, email = id .. "@page.test", password = "testpass123", status = "active" })
        if err then error(err) end
        ids[#ids + 1] = user.user_id
    end
    local ok, err = pcall(body, ids)
    for _, id in ipairs(ids) do
        local cleanup_err = execute("DELETE FROM app_users WHERE user_id=$1", { id })
        if cleanup_err then error(cleanup_err) end
    end
    if not ok then error(err) end
end

local function run()
    test.describe("User page membership batching", function()
        test.it("uses one membership read for a hundred listed users", function()
            local old_users, old_groups = list._user_repo, list._user_groups_repo
            local reads = 0
            list._user_repo = { list = function()
                local rows = {}
                for i = 1, 100 do rows[i] = { user_id = "page-user-" .. tostring(i) } end
                return rows
            end }
            list._user_groups_repo = { get_user_groups_batch = function(ids)
                reads = reads + 1
                test.eq(100, #ids)
                local by_id = {}
                for i, id in ipairs(ids) do by_id[id] = { "group-" .. tostring(i) } end
                return by_id
            end, get_user_groups = function(id)
                reads = reads + 1
                return { groups = { "group-" .. tostring(id):match("%d+$") } }
            end }
            local ok, err = pcall(function()
                local status, body = list.process(100, 0)
                test.eq(200, status)
                test.eq(1, reads)
                test.eq(100, #body.users)
                test.eq("group-1", body.users[1].security_groups[1])
                test.eq("group-100", body.users[100].security_groups[1])
            end)
            list._user_repo, list._user_groups_repo = old_users, old_groups
            if not ok then error(err) end
        end)

        test.it("omits only the implicit baseline from editable human roles", function()
            local old_users, old_groups = list._user_repo, list._user_groups_repo
            local baseline, assigned = "app.security:user", "app.security:member"
            list._user_repo = { list = function()
                return { { user_id = "human" }, { user_id = "bot", bot_account = true } }
            end }
            list._user_groups_repo = { get_user_groups_batch = function()
                return { human = { baseline, assigned }, bot = { baseline, assigned } }
            end }
            local ok, err = pcall(function()
                local status, body = list.process(100, 0, { baseline_group_id = baseline })
                test.eq(200, status)
                test.eq(1, #body.users[1].security_groups)
                test.eq(assigned, body.users[1].security_groups[1])
                test.eq(2, #body.users[2].security_groups)
                test.eq(baseline, body.users[2].security_groups[1])
                test.eq(assigned, body.users[2].security_groups[2])
            end)
            list._user_repo, list._user_groups_repo = old_users, old_groups
            if not ok then error(err) end
        end)

        for _, stage in ipairs({ "begin", "commit", "users", "memberships", "rollback" }) do
            test.it("releases the database and propagates a " .. stage .. " failure", function()
                local old_db, old_users, old_groups = support.get_db, list._user_repo, list._user_groups_repo
                local source = errors.new({kind = errors.UNAVAILABLE, retryable = false, message = stage .. " failure"})
                local repository_error = errors.new({kind = errors.INTERNAL, retryable = false, message = "account read failure"})
                local calls = {}
                local function hit(name: string) calls[#calls + 1] = name end
                local tx = {
                    commit = function(self)
                        hit("commit")
                        if stage == "commit" then return nil, source end
                        return true, nil
                    end,
                    rollback = function(self)
                        hit("rollback")
                        if stage == "rollback" then return nil, source end
                        return true, nil
                    end,
                }
                support.get_db = function()
                    hit("get")
                    return {
                        begin = function(self, options)
                            hit("begin")
                            test.eq(options.isolation, sql.isolation.REPEATABLE_READ)
                            if stage == "begin" then return nil, source end
                            return tx, nil
                        end,
                        release = function(self) hit("release") end,
                    }, nil
                end
                list._user_repo = {list = function(options, executor)
                    hit("users")
                    test.eq(executor, tx)
                    if stage == "rollback" then return nil, repository_error end
                    if stage == "users" then return nil, source end
                    return {{user_id = "transaction-test-user"}}, nil
                end}
                list._user_groups_repo = {get_user_groups_batch = function(ids, executor)
                    hit("memberships")
                    test.eq(executor, tx)
                    test.eq(ids[1], "transaction-test-user")
                    if stage == "memberships" then return nil, source end
                    return {[ids[1]] = {}}, nil
                end}
                local ok, failure = pcall(function()
                    local status, body = list.process(100, 0)
                    test.eq(status, 500)
                    test.is_false(body.success)
                    if stage == "rollback" then
                        test.eq(body.error, tostring(repository_error) .. "; rollback failed: " .. tostring(source))
                    else
                        test.eq(body.error, source)
                    end
                    local expected = stage == "begin" and "get,begin,release"
                        or stage == "commit" and "get,begin,users,memberships,commit,release"
                        or stage == "memberships" and "get,begin,users,memberships,rollback,release"
                        or "get,begin,users,rollback,release"
                    test.eq(table.concat(calls, ","), expected)
                end)
                support.get_db, list._user_repo, list._user_groups_repo = old_db, old_users, old_groups
                if not ok then error(failure) end
            end)
        end

        test.it("keeps the listed account and its memberships in one snapshot during deletion", function()
            with_users(1, function(ids)
                local id = ids[1]
                local assigned, assign_err = groups.assign_user_to_group(id, "app.security:user")
                test.is_nil(assign_err)
                test.not_nil(assigned)
                local old_users = list._user_repo
                list._user_repo = { list = function(options, executor)
                    local rows, read_err = users.list(options, executor)
                    if read_err then return nil, read_err end
                    local delete_err = execute("DELETE FROM app_users WHERE user_id=$1", { id }, "kickside.users:user_page_deletion_db")
                    if delete_err then return nil, delete_err end
                    return rows, nil
                end }
                local ok, failure = pcall(function()
                    local status, body = list.process(100, 0)
                    test.eq(status, 200, tostring(body.error))
                    local found = false
                    for _, row in ipairs(body.users) do
                        if row.user_id == id then
                            found = true
                            test.eq(row.security_groups[1], "app.security:user")
                        end
                    end
                    test.is_true(found, "the page loses the account from its read snapshot")
                end)
                list._user_repo = old_users
                if not ok then error(failure) end
                local status, body = list.process(100, 0)
                test.eq(status, 200)
                for _, row in ipairs(body.users) do test.is_true(row.user_id ~= id) end
            end)
        end)

        test.it("matches complete singular membership order and retains users with no groups", function()
            with_users(2, function(ids)
                for _, id in ipairs(ids) do test.is_nil(execute("DELETE FROM app_user_groups WHERE user_id=$1", { id })) end
                test.is_nil(execute([[INSERT INTO app_user_groups(user_id,group_id,created_at) VALUES
                    ($1,'group-z','2026-01-01T00:00:00Z'),($1,'group-a','2026-01-01T00:00:00Z'),
                    ($1,'group-first','2025-01-01T00:00:00Z')]], { ids[1] }))
                local batch, batch_err = groups.get_user_groups_batch(ids)
                local single, single_err = groups.get_user_groups(ids[1])
                test.is_nil(batch_err)
                test.is_nil(single_err)
                test.eq(3, #batch[ids[1]])
                for i, group in ipairs(single.groups) do test.eq(group, batch[ids[1]][i]) end
                test.eq("group-first", batch[ids[1]][1])
                test.eq("group-a", batch[ids[1]][2])
                test.eq(0, #batch[ids[2]])
            end)
        end)

        test.it("refuses a missing canonical user instead of supplying empty membership", function()
            with_users(1, function(ids)
                local result, err = groups.get_user_groups_batch({ ids[1], uuid.v4() })
                test.is_nil(result)
                test.not_nil(err)
            end)
        end)

        test.it("retains the complete-membership ceiling and never returns a partial page", function()
            with_users(2, function(ids)
                test.is_nil(execute("DELETE FROM app_user_groups WHERE user_id=$1", { ids[1] }))
                test.is_nil(execute([[WITH RECURSIVE seq(n) AS
                    (SELECT 1 UNION ALL SELECT n+1 FROM seq WHERE n<10000)
                    INSERT INTO app_user_groups(user_id,group_id) SELECT $1,'ceiling-' || n FROM seq]], { ids[1] }))
                local complete, complete_err = groups.get_user_groups_batch(ids)
                test.is_nil(complete_err)
                test.eq(10000, #complete[ids[1]])
                test.is_nil(execute("INSERT INTO app_user_groups(user_id,group_id) VALUES ($1,'ceiling-10001')", { ids[1] }))
                local result, err = groups.get_user_groups_batch(ids)
                test.is_nil(result)
                test.is_true(tostring(err):find("supported maximum of 10000", 1, true) ~= nil)
            end)
        end)

        test.it("keeps empty pages cheap and rejects batches beyond the API page bound", function()
            local empty, empty_err = groups.get_user_groups_batch({})
            test.is_nil(empty_err)
            test.eq(nil, next(empty))
            local ids = {}
            for i = 1, 101 do ids[i] = "id-" .. tostring(i) end
            local result, err = groups.get_user_groups_batch(ids)
            test.is_nil(result)
            test.not_nil(err)
        end)
    end)
end

return { run = test.run_cases(run) }
