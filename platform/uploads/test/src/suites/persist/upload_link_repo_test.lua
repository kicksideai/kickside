-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local uuid = require("uuid")
local errors = require("errors")
local records = require("upload_record_repo")
local links = require("upload_link_repo")
local resources = require("uploads_resources")

local function count(upload_id: string): integer
    local db = assert(resources.get_db())
    local rows, err = db:query("SELECT COUNT(*) AS n FROM kickside_upload_links WHERE upload_id=$1", {upload_id})
    db:release()
    test.is_nil(err, tostring(err))
    return tonumber(rows[1].n) :: integer
end

local run_cases = test.run_cases(function()
    test.describe("upload link reservations", function()
        test.it("keeps validation errors in the fenced-page error position", function()
            local page, after, page_err = links.list_fenced_page("", "knowledge.content")
            test.is_nil(page)
            test.is_nil(after)
            test.is_true(errors.is(page_err, errors.INVALID), tostring(page_err))

            page, after, page_err = links.list_fenced_page("upload-id", "")
            test.is_nil(page)
            test.is_nil(after)
            test.is_true(errors.is(page_err, errors.INVALID), tostring(page_err))
        end)

        test.it("retries a deletion fence, rejects later reservations, and reports a missing upload", function()
            local upload_id, owner = uuid.v7(), "link-fence-owner-" .. uuid.v7()
            test.not_nil(assert(records.create(upload_id, owner, 1, "text/plain", "app:uploads",
                "links/" .. upload_id, "text", {}, "completed")))
            test.is_true(assert(records.fence_delete(upload_id)))
            test.is_true(assert(records.fence_delete(upload_id)))
            local late, late_err = links.reserve(upload_id, owner, "knowledge.content", "kb-late",
                "document:late", "v1", 8)
            test.is_nil(late)
            test.is_true(errors.is(late_err, errors.CONFLICT), tostring(late_err))
            test.not_nil(assert(records.delete(upload_id)))
            local fenced, missing_err = records.fence_delete(upload_id)
            test.is_nil(fenced)
            test.is_true(errors.is(missing_err, errors.NOT_FOUND), tostring(missing_err))
        end)

        test.it("pages only one consumer's fenced relations by opaque link ID", function()
            local upload_id, owner = uuid.v7(), "link-page-owner-" .. uuid.v7()
            test.not_nil(assert(records.create(upload_id, owner, 1, "text/plain", "app:uploads",
                "links/" .. upload_id, "text", {}, "completed")))
            local first = assert(links.reserve(upload_id, owner, "knowledge.content", "kb-1",
                "document:1", "v1", 1))
            local second = assert(links.reserve(upload_id, owner, "knowledge.content", "kb-2",
                "document:2", "v1", 2))
            test.not_nil(assert(links.reserve(upload_id, owner, "example.consumer", "other-target",
                "other-document", "v1", 3)))
            test.is_true(assert(records.fence_delete(upload_id)))

            local page_one, after_one, page_one_err = links.list_fenced_page(upload_id, "knowledge.content", nil, 1)
            test.is_nil(page_one_err, tostring(page_one_err))
            test.eq(#page_one, 1)
            test.not_nil(after_one)
            local page_two, after_two, page_two_err = links.list_fenced_page(upload_id, "knowledge.content", after_one, 1)
            test.is_nil(page_two_err, tostring(page_two_err))
            test.eq(#page_two, 1)
            test.is_nil(after_two)
            test.is_false(page_one[1].link_id == page_two[1].link_id)
            test.is_true(page_one[1].link_id == first.link_id or page_one[1].link_id == second.link_id)
            test.is_true(page_two[1].link_id == first.link_id or page_two[1].link_id == second.link_id)

            test.not_nil(assert(records.delete(upload_id)))
        end)

        test.it("releases an abandoned reservation and refuses a forged publication tuple", function()
            local upload_id, owner = uuid.v7(), "link-retry-owner-" .. uuid.v7()
            local created, create_err = records.create(upload_id, owner, 1, "text/plain", "app:uploads",
                "links/" .. upload_id, "text", {}, "completed")
            test.is_nil(create_err, tostring(create_err))
            test.not_nil(created)

            local first, first_err = links.reserve(upload_id, owner, "knowledge.content", "kb-" .. uuid.v7(),
                "document:" .. upload_id, "v1", 7)
            test.is_nil(first_err, tostring(first_err))
            test.not_nil(first)
            local forged, forged_err = links.get_for_publish(first.link_id, upload_id, owner,
                "knowledge.content", first.target_id, "different-document", first.external_version)
            test.is_nil(forged)
            test.is_true(errors.is(forged_err, errors.CONFLICT), tostring(forged_err))

            test.is_true(assert(links.release(first.link_id, upload_id, owner)))
            test.eq(count(upload_id), 0)
            local retried, retry_err = links.reserve(upload_id, owner, "knowledge.content", first.target_id,
                first.external_id, first.external_version, 9)
            test.is_nil(retry_err, tostring(retry_err))
            test.not_nil(retried)
            test.is_false(retried.link_id == first.link_id, "a released reservation must not retain its old proof")
            test.eq(retried.expected_head, 9)

            test.not_nil(assert(records.delete(upload_id)))
        end)

        test.it("stores the bounded subject fence without a nullable-parameter hole", function()
            local upload_id, owner = uuid.v7(), "link-subject-owner-" .. uuid.v7()
            test.not_nil(assert(records.create(upload_id, owner, 1, "text/plain", "app:uploads",
                "links/" .. upload_id, "text", {}, "completed")))
            local first, first_err = links.reserve(upload_id, owner, "knowledge.content", "kb-" .. uuid.v7(),
                "document:" .. upload_id, "v1", nil, 4)
            test.is_nil(first_err, tostring(first_err))
            test.not_nil(first)
            test.is_nil(first.expected_head)
            test.eq(first.expected_subject_version, 4)
            local retry, retry_err = links.reserve(upload_id, owner, "knowledge.content", first.target_id,
                first.external_id, first.external_version, nil, 99)
            test.is_nil(retry_err, tostring(retry_err))
            test.eq(retry.link_id, first.link_id)
            test.is_nil(retry.expected_head)
            test.eq(retry.expected_subject_version, 4)
            test.not_nil(assert(records.delete(upload_id)))
        end)

        test.it("uses one durable opaque relation, fences new reservations, and cascades it on final delete", function()
            local upload_id, owner = uuid.v7(), "link-owner-" .. uuid.v7()
            local created, create_err = records.create(upload_id, owner, 1, "text/plain", "app:uploads",
                "links/" .. upload_id, "text", {}, "completed")
            test.is_nil(create_err, tostring(create_err))
            test.not_nil(created)

            local first, first_err = links.reserve(upload_id, owner, "knowledge.content", "kb-" .. uuid.v7(),
                "document:" .. upload_id, "v1", 7)
            test.is_nil(first_err, tostring(first_err))
            test.not_nil(first)
            local retry, retry_err = links.reserve(upload_id, owner, "knowledge.content", first.target_id,
                first.external_id, first.external_version, 99)
            test.is_nil(retry_err, tostring(retry_err))
            test.eq(retry.link_id, first.link_id)
            test.eq(retry.expected_head, 7)
            test.eq(count(upload_id), 1)

            local published, published_err = links.mark_published(first.link_id, upload_id, owner)
            test.is_nil(published_err, tostring(published_err))
            test.is_true(published)
            local released, release_err = links.release(first.link_id, upload_id, owner)
            test.is_nil(release_err, tostring(release_err))
            test.is_false(released, "published proof must not be released")

            test.is_true(assert(records.fence_delete(upload_id)))
            local fenced, next_after, fenced_err = links.list_fenced_page(upload_id, "knowledge.content")
            test.is_nil(fenced_err, tostring(fenced_err))
            test.is_nil(next_after)
            test.eq(#fenced, 1)
            test.eq(fenced[1].link_id, first.link_id)
            local late, late_err = links.reserve(upload_id, owner, "knowledge.content", "kb-late",
                "document:late", "v1", 8)
            test.is_nil(late)
            test.is_true(errors.is(late_err, errors.CONFLICT), tostring(late_err))

            test.not_nil(assert(records.delete(upload_id)))
            test.eq(count(upload_id), 0)
        end)
    end)
end)

return {run = run_cases}
