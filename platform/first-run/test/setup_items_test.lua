-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local setup_state = require("setup_state")

local function facts(o)
    o = o or {}
    return {
        appearance = o.appearance or {title = false, logo = false, layout = false},
        model_ready = o.model_ready == true,
        included = o.included or 0,
        included_installed = o.included_installed or 0,
        pending_setups = o.pending_setups or {},
        agent_tokens = o.agent_tokens or 0,
        modules_reviewed = o.modules_reviewed == true,
    }
end

local function states(summary)
    local out = {}
    for _, item in ipairs(summary.items) do out[#out + 1] = item.id .. "=" .. item.state end
    return table.concat(out, ",")
end

return {run = test.run_cases(function()
    test.describe("Finish setup items", function()
        test.it("lists workspace name, logo and layout, model, modules and external agent, all optional at first", function()
            local summary = setup_state.summary(facts())
            test.eq(states(summary), "workspace=optional,branding=optional,models=optional,instruments=optional,agent=optional")
            test.eq(summary.remaining, 5)
        end)

        test.it("completes the workspace name from a saved title", function()
            test.eq(setup_state.item_state("workspace", facts({appearance = {title = true, logo = false, layout = false}})), "done")
        end)

        test.it("completes logo and layout from a saved logo or layout, not from a title", function()
            test.eq(setup_state.item_state("branding", facts({appearance = {title = false, logo = true, layout = false}})), "done")
            test.eq(setup_state.item_state("branding", facts({appearance = {title = false, logo = false, layout = true}})), "done")
            test.eq(setup_state.item_state("branding", facts({appearance = {title = true, logo = false, layout = false}})), "optional")
        end)

        test.it("completes the model from a ready model and the agent from an issued token", function()
            test.eq(setup_state.item_state("models", facts({model_ready = true})), "done")
            test.eq(setup_state.item_state("agent", facts({agent_tokens = 1})), "done")
        end)

        test.it("marks the modules done only after the picker was passed and the included modules are installed", function()
            test.eq(setup_state.item_state("instruments", facts({included = 1, included_installed = 0, modules_reviewed = true})), "optional")
            test.eq(setup_state.item_state("instruments", facts({included = 1, included_installed = 1, modules_reviewed = true})), "done")
            test.eq(setup_state.item_state("instruments", facts({included = 1, included_installed = 1, modules_reviewed = false})), "optional")
        end)

        test.it("asks for attention while an installed module has required setup left, and counts it as left", function()
            local pending = {{requirement = "kickside.crm:required_setup", title = "Connect the CRM"}}
            local summary = setup_state.summary(facts({included = 1, included_installed = 1, modules_reviewed = true, pending_setups = pending}))
            test.eq(summary.items[4].state, "attention")
            test.eq(summary.remaining, 5)
        end)

        test.it("leaves nothing when every item is done", function()
            local summary = setup_state.summary(facts({
                appearance = {title = true, logo = true, layout = false}, model_ready = true,
                included = 1, included_installed = 1, modules_reviewed = true, agent_tokens = 1,
            }))
            test.eq(summary.remaining, 0)
        end)
    end)
end)}
