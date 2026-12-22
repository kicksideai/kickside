-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local refusal = require("connection_refusal")

local ACCESS = { READ = 1, WRITE = 2 }

local function denied(): error
    return errors.new({ kind = errors.PERMISSION_DENIED, message = "access denied", details = { component = "c1" } })
end

local function components(viewable: boolean): any
    return {
        ACCESS = ACCESS,
        validate_access = function(id, mask)
            test.eq(id, "c1")
            test.eq(mask, ACCESS.READ)
            if viewable then return 1, nil end
            return 0, denied()
        end,
        query = function(filter)
            test.eq(filter.meta.provider, "slack")
            test.eq(filter.access_mask, ACCESS.READ)
            return viewable and { { component_id = "c1" } } or {}, nil
        end,
    }
end

return test.run_cases(function()
    test.describe("connection refusal", function()
        local meta = { class = "connection", provider = "slack" }

        test.it("tells a reader to ask for a share", function()
            local err = refusal.selected(components(false), denied(), "c1", false)
            test.is_true(errors.is(err, errors.PERMISSION_DENIED))
            test.eq(err:message(), "You don't have access to this connection. Ask its owner to share it with you.")
            test.eq(err:details().component, "c1")
            test.eq(refusal.default(components(false), denied(), meta, "Slack", false):message(),
                "You don't have access to a Slack connection. Ask an owner to share one with you.")
            test.is_true(errors.is(refusal.selected(components(false), nil, "c1", false), errors.PERMISSION_DENIED))
            test.contains(refusal.default(components(false), denied(), meta, "Airtable", false):message(), "access to an Airtable connection")
        end)

        test.it("tells a writer who can view to ask for Edit this item", function()
            test.eq(refusal.selected(components(true), denied(), "c1", true):message(),
                "You can only view this connection. Ask its owner for \"Edit this item\".")
            test.eq(refusal.default(components(true), denied(), meta, "Slack", true):message(),
                "You can only view this Slack connection. Ask its owner for \"Edit this item\".")
        end)

        test.it("tells a writer without a share to ask for one", function()
            test.eq(refusal.selected(components(false), denied(), "c1", true):message(),
                "You don't have access to this connection. Ask its owner to share it with you.")
            test.eq(refusal.default(components(false), denied(), meta, "Slack", true):message(),
                "You don't have access to a Slack connection. Ask an owner to share one with you.")
        end)

        test.it("names the account an automation runs as", function()
            test.eq(refusal.message({ viewable = true, account = true }),
                "The account this runs as can only view this connection. Ask the connection's owner to give it \"Edit this item\".")
            test.eq(refusal.message({ viewable = false, account = true }),
                "The account this runs as has no access to this connection. Ask the connection's owner to share it with that account.")
        end)

        test.it("asks for a selection between several and passes other errors through", function()
            local several = errors.new({ kind = errors.INVALID, message = "multiple" })
            test.is_true(errors.is(refusal.default(components(true), several, meta, "Slack", false), errors.INVALID))
            local offline = errors.new({ kind = errors.UNAVAILABLE, message = "offline" })
            test.eq(refusal.selected(components(true), offline, "c1", true), offline)
            test.eq(refusal.default(components(true), offline, meta, "Slack", true), offline)
        end)
    end)
end)
