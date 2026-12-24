-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local cloudstorage = require("cloudstorage")
local lifecycle = require("lifecycle")
local uuid = require("uuid")
local time = require("time")
local upload_types = require("types")

-- Signs with the platform's own cloud storage; signing needs no connection to the store.
local function issue(expires_in)
	local api: any = {}
	lifecycle.attach(api, {
		uuid = uuid, time = time,
		resources = {
			get_s3 = function() return cloudstorage.get("app:signing_objects") end,
			get_s3_id = function() return "app:signing_objects" end,
			get_storage_id = function() return "app:uploads" end,
		},
		upload_types = upload_types,
		token_flow = {bound_token_upload_id = function() end, take_trace_context = function() end},
		determine_upload_type = function() return "documents" end,
		freeze_current_identity = function() end,
		upload_record_repo = {create = function() return {}, nil end},
	})
	local before = time.now():unix()
	local result, err = api.generate_presigned_url("lifetime-actor", "report.pdf", 1234, "application/pdf", expires_in, {})
	return result, err, before, time.now():unix()
end

local function check(expires_in, expected)
	local result, err, before, after = issue(expires_in)
	test.is_nil(err)
	test.eq(result.url:match("[?&]X%-Amz%-Expires=(%d+)"), tostring(expected))
	test.is_true(result.expires_at >= before + expected and result.expires_at <= after + expected)
end

return {
	run = test.run_cases(function()
		test.describe("presigned upload lifetime", function()
			test.it("signs one hour when none is requested", function() check(nil, 3600) end)

			test.it("signs the requested lifetime the answer states", function() check(120, 120) end)

			test.it("takes a number sent as text", function()
				check("300", 300)
				check("86400", 3600)
			end)

			test.it("signs one hour when one hour is requested", function() check(3600, 3600) end)

			test.it("signs one hour when more is requested and states it", function() check(86400, 3600) end)

			for name, value in pairs({zero = 0, negative = -5, ["less than a second"] = 0.5, text = "soon", ["zero as text"] = "0", ["negative as text"] = "-5", boolean = false}) do
				test.it("refuses a lifetime that is " .. name, function()
					local result, err = issue(value)
					test.is_nil(result)
					test.eq(err:kind(), errors.INVALID)
				end)
			end
		end)
	end),
}
