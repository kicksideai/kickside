-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local lifecycle = require("lifecycle")
local uuid = require("uuid")
local time = require("time")

local ACTOR = "size-actor"

-- One pending upload over a storage whose answers the case chooses.
local function completion(options)
	local seen = {deleted = {}, submitted = 0, stats = {}}
	local upload = {uuid = "upload-1", actor_id = ACTOR, size = 1234, storage_state = options.state or "pending",
		storage_id = "app:uploads", storage_path = "s3://app:objects/size-actor/upload-1/report.pdf", metadata = {}}
	local api: any = {}
	function api.delete_upload(id)
		seen.deleted[#seen.deleted + 1] = id
		if options.gone then return nil, errors.new({message = "upload not found", kind = errors.NOT_FOUND}) end
		return {deleted = true}, nil
	end
	lifecycle.attach(api, {
		uuid = uuid, time = time, identity_meta_key = "_execution_identity",
		resources = {
			get_storage = function(id)
				seen.storage_id = id
				if options.unconfigured then return nil, options.unconfigured end
				return {stat = function(_, path)
					seen.stats[#seen.stats + 1] = path
					if options.failure then return nil, options.failure end
					return {size = options.stored}, nil
				end, remove = function(_, path)
					seen.removed = path
					return true, nil
				end}, nil
			end,
		},
		token_flow = {bound_token_upload_id = function() end, take_trace_context = function() end},
		upload_query_repo = {get = function() return upload, nil end},
		process_worker = {enqueue_upload_job = function()
			seen.submitted = seen.submitted + 1
			return {upload = upload}, nil
		end},
	})
	return api, seen
end

return {
	run = test.run_cases(function()
		test.describe("presigned upload size", function()
			test.it("signs the declared size into the URL", function()
				local signed
				local api: any = {}
				local s3 = {release = function() end}
				function s3:presigned_put_url(key, options)
					signed = options.content_length
					return "https://storage.example/" .. key, nil
				end
				lifecycle.attach(api, {
					uuid = uuid, time = time,
					resources = {
						get_s3 = function() return s3 end,
						get_s3_id = function() return "app:objects" end,
						get_storage_id = function() return "app:uploads" end,
					},
					upload_types = {PRESIGN_EXPIRES_SECONDS = 3600},
					token_flow = {bound_token_upload_id = function() end, take_trace_context = function() end},
					determine_upload_type = function() return "documents" end,
					freeze_current_identity = function() end,
					upload_record_repo = {create = function() return {}, nil end},
				})
				local result, err = api.generate_presigned_url(ACTOR, "report.pdf", 1234, "application/pdf", 300, {})
				test.is_nil(err)
				test.not_nil(result)
				test.eq(signed, 1234)
			end)

			test.it("refuses a size that is not a whole number of bytes", function()
				local api = completion({})
				local result, err = api.generate_presigned_url(ACTOR, "report.pdf", 12.5, "application/pdf", 300, {})
				test.is_nil(result)
				test.eq(err:kind(), errors.INVALID)
			end)

			test.it("completes an upload whose stored size is the declared size", function()
				local api, seen = completion({stored = 1234})
				local upload, err = api.complete_s3_upload(ACTOR, "upload-1", "etag")
				test.is_nil(err)
				test.eq(upload.uuid, "upload-1")
				test.eq(seen.storage_id, "app:uploads")
				test.eq(seen.stats[1], "s3://app:objects/size-actor/upload-1/report.pdf")
				test.eq(seen.submitted, 1)
				test.eq(#seen.deleted, 0)
			end)

			for name, stored in pairs({larger = 1235, smaller = 1233, empty = 0}) do
				test.it("compares the stored object with the declared size: " .. name, function()
					local api, seen = completion({stored = stored})
					local upload, err = api.complete_s3_upload(ACTOR, "upload-1", "etag")
					test.is_nil(upload)
					test.eq(err:kind(), errors.INVALID)
					test.eq(err:details().code, "size_mismatch")
					test.is_false(err:retryable())
					test.eq(seen.deleted[1], "upload-1")
					test.eq(seen.submitted, 0)
				end)
			end

			for _, state in ipairs({"pending", "uploaded"}) do
				test.it("takes only the object key issued for the upload: " .. state, function()
					for _, key in ipairs({"size-actor/upload-2/report.pdf", "size-actor/upload-1/../upload-2/report.pdf",
						"size-actor/upload-1/report.pdf.bak"}) do
						local api, seen = completion({state = state, stored = 1})
						local upload, err = api.complete_s3_upload(ACTOR, "upload-1", "etag", key)
						test.is_nil(upload)
						test.eq(err:kind(), errors.INVALID)
						test.eq(err:details().code, "key_mismatch")
						test.eq(#seen.stats, 0)
						test.is_nil(seen.removed)
						test.eq(#seen.deleted, 0)
						test.eq(seen.submitted, 0)
					end
				end)
			end

			test.it("completes an upload with the object key its URL was issued with", function()
				for _, filename in ipairs({"report.pdf", "my report (1).pdf"}) do
					local record, stat_path
					local submitted = 0
					local api: any = {}
					lifecycle.attach(api, {
						uuid = uuid, time = time, identity_meta_key = "_execution_identity",
						resources = {
							get_s3 = function()
								return {release = function() end, presigned_put_url = function(_, key)
									return "https://storage.example/" .. key, nil
								end}
							end,
							get_s3_id = function() return "app:objects" end,
							get_storage_id = function() return "app:uploads" end,
							get_storage = function()
								return {stat = function(_, path)
									stat_path = path
									return {size = 1234}, nil
								end}, nil
							end,
						},
						upload_types = {PRESIGN_EXPIRES_SECONDS = 3600},
						token_flow = {bound_token_upload_id = function() end, take_trace_context = function() end},
						determine_upload_type = function() return "documents" end,
						freeze_current_identity = function() end,
						upload_record_repo = {create = function(id, actor_id, size, _, storage_id, storage_path)
							record = {uuid = id, actor_id = actor_id, size = size, storage_state = "pending",
								storage_id = storage_id, storage_path = storage_path, metadata = {}}
							return record, nil
						end},
						upload_query_repo = {get = function() return record, nil end},
						process_worker = {enqueue_upload_job = function(upload)
							submitted = submitted + 1
							return {upload = upload}, nil
						end},
					})
					local issued, issue_err = api.generate_presigned_url(ACTOR, filename, 1234, "application/pdf", 300, {})
					test.is_nil(issue_err)
					test.is_nil((issued.object_key:find("://", 1, true)))
					local upload, err = api.complete_s3_upload(ACTOR, issued.upload_id, "etag", issued.object_key)
					test.is_nil(err)
					test.eq(upload.uuid, issued.upload_id)
					test.eq(stat_path, "s3://app:objects/" .. issued.object_key)
					test.eq(submitted, 1)
				end
			end)

			test.it("answers the same when another completion has already deleted the upload", function()
				local api, seen = completion({stored = 1, gone = true})
				local upload, err = api.complete_s3_upload(ACTOR, "upload-1", "etag")
				test.is_nil(upload)
				test.eq(err:details().code, "size_mismatch")
				test.eq(seen.submitted, 0)
			end)

			test.it("states a storage failure in its own words when it issues a URL", function()
				local failure = errors.new({message = "private-bucket AccessKey", kind = errors.PERMISSION_DENIED})
				for _, broken in ipairs({"storage", "signing"}) do
					local api: any = {}
					local s3 = {release = function() end, presigned_put_url = function() return nil, failure end}
					lifecycle.attach(api, {
						uuid = uuid, time = time,
						resources = {get_s3 = function()
							if broken == "storage" then return nil, failure end
							return s3
						end},
						upload_types = {PRESIGN_EXPIRES_SECONDS = 3600},
						token_flow = {bound_token_upload_id = function() end, take_trace_context = function() end},
						determine_upload_type = function() return "documents" end,
						freeze_current_identity = function() end,
					})
					local result, err = api.generate_presigned_url(ACTOR, "report.pdf", 1, "application/pdf", 300, {})
					test.is_nil(result)
					test.eq(err:kind(), errors.UNAVAILABLE)
					test.eq(err:details().code, "storage_unavailable")
					test.is_nil((tostring(err):find("private-bucket", 1, true)))
				end
			end)

			test.it("keeps the upload pending until its bytes arrive", function()
				local api, seen = completion({failure = errors.new({message = "not_found", kind = errors.NOT_FOUND})})
				local upload, err = api.complete_s3_upload(ACTOR, "upload-1", "etag")
				test.is_nil(upload)
				test.eq(err:kind(), errors.CONFLICT)
				test.eq(err:details().code, "upload_not_received")
				test.is_true(err:retryable())
				test.eq(#seen.deleted, 0)
				test.eq(seen.submitted, 0)
			end)

			test.it("states a storage failure in its own words when it completes an upload", function()
				for _, case in ipairs({
					{kind = errors.UNAVAILABLE, retryable = true, expected = true},
					{kind = errors.PERMISSION_DENIED, retryable = false, expected = false},
				}) do
					local failure = errors.new({message = "private-bucket AccessKey", kind = case.kind, retryable = case.retryable})
					for _, options in ipairs({{failure = failure}, {unconfigured = failure}}) do
						local api, seen = completion(options)
						local upload, err = api.complete_s3_upload(ACTOR, "upload-1", "etag")
						test.is_nil(upload)
						test.eq(err:kind(), errors.UNAVAILABLE)
						test.eq(err:details().code, "storage_unavailable")
						test.eq(err:retryable(), case.expected)
						test.is_nil((tostring(err):find("private-bucket", 1, true)))
						test.eq(#seen.deleted, 0)
						test.eq(seen.submitted, 0)
					end
				end
			end)

			test.it("accepts a repeated completion without looking at storage", function()
				local api, seen = completion({state = "uploaded", stored = 1})
				local upload, err = api.complete_s3_upload(ACTOR, "upload-1", "etag")
				test.is_nil(err)
				test.not_nil(upload)
				test.eq(#seen.stats, 0)
				test.eq(#seen.deleted, 0)
			end)

			test.it("completes an upload for its own actor only", function()
				local api, seen = completion({stored = 1})
				local upload, err = api.complete_s3_upload("other-actor", "upload-1", "etag")
				test.is_nil(upload)
				test.eq(err:kind(), errors.PERMISSION_DENIED)
				test.eq(#seen.stats, 0)
				test.eq(#seen.deleted, 0)
			end)
		end)
	end),
}
