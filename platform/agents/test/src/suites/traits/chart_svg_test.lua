-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local chart_svg = require("chart_svg")

local function count(text, pattern)
    return select(2, text:gsub(pattern, ""))
end

local BAR = '<rect x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*" rx="2" fill="#%x+"><title>'
local QUARTERS = { "Q1", "Q2", "Q3", "Q4" }

local function define_tests()
    test.describe("Chart drawing", function()
        test.it("draws a bar for every label of every series, with a hover title naming label, series and value", function()
            local drawn, err = chart_svg.render({ kind = "bar", labels = QUARTERS, units = "USD",
                series = { { name = "2025", values = { 2400, 3100, 2800, 3900 } }, { name = "2026", values = { 2600, 3500, 3300, 4400 } } } }, "Revenue")
            test.is_nil(err, tostring(err))
            test.eq(count(drawn.svg, BAR), 8)
            test.contains(drawn.svg, "<title>Q4, 2026: 4,400 USD</title>")
            test.contains(drawn.svg, chart_svg.PALETTE[1])
            test.contains(drawn.svg, chart_svg.PALETTE[2])
        end)

        test.it("draws a line with one marker per point and names its lowest, highest and last value", function()
            local drawn = chart_svg.render({ kind = "line", labels = { "W1", "W2", "W3", "W4" }, series = { { name = "Orders", values = { 34, 41, 39, 38 } } } }, "Orders")
            test.eq(count(drawn.svg, "<line "), 3)
            test.eq(count(drawn.svg, "<circle "), 4)
            for _, value in ipairs({ "34", "41", "38" }) do test.contains(drawn.svg, 'font-weight="600" fill="currentColor">' .. value .. "</text>") end
            test.is_nil((drawn.svg:find(">39</text>", 1, true)))
        end)

        test.it("places the last value of a line beside its point, the highest above and the lowest below", function()
            local drawn = chart_svg.render({ kind = "line", units = "%", labels = { "Jan", "Feb", "Mar", "Apr" }, series = { { name = "Change", values = { 4, -5, 7, 1 } } } }, "Change")
            local function y_of(index: number): number
                local position = 0
                for y in drawn.svg:gmatch('<circle cx="[^"]*" cy="([%d%.]+)"') do
                    position = position + 1
                    if position == index then return assert(tonumber(y)) end
                end
                error("the line has no point " .. index)
            end
            local function text_y(value) return tonumber(drawn.svg:match('y="([%d%.]+)"[^>]*>' .. value:gsub("%p", "%%%0") .. "</text>")) end
            test.eq(text_y("7%"), y_of(3) - 10)
            test.eq(text_y("-5%"), y_of(2) + 20)
            test.eq(text_y("1%"), y_of(4) + 4.5)
            test.contains(drawn.svg, 'dx="8"')
        end)

        test.it("leaves a lowest value unnamed when its text would touch the zero line", function()
            local drawn = chart_svg.render({ kind = "line", labels = { "A", "B", "C" }, series = { { name = "S", values = { 50, 1, 90 } } } }, "T")
            test.is_nil((drawn.svg:find(">1</text>", 1, true)))
            test.contains(drawn.svg, "<title>B: 1</title>")
        end)

        test.it("fills the area under a single series and draws several series as lines only", function()
            local one = chart_svg.render({ kind = "area", labels = { "Jan", "Feb" }, series = { { name = "Web", values = { 120, 150 } } } }, "Signups")
            test.eq(count(one.svg, 'preserveAspectRatio="none"><path d="M0 [^"]*Z" fill="#%x+" opacity="0.14"'), 1)
            local two = chart_svg.render({ kind = "area", labels = { "Jan", "Feb" },
                series = { { name = "Web", values = { 120, 150 } }, { name = "Mobile", values = { 80, 95 } } } }, "Signups")
            test.eq(count(two.svg, "<path "), 0)
            test.eq(count(two.svg, "<line "), 2)
        end)

        test.it("draws one ring slice per share of a pie with its percentage in the key and the hover title", function()
            local drawn = chart_svg.render({ kind = "pie", labels = { "Search", "Direct", "Social" },
                series = { { name = "Visits", values = { 50, 30, 20 } } } }, "Traffic")
            test.eq(count(drawn.svg, '<path d="M[^"]*A[^"]*L[^"]*A[^"]*Z" fill="#%x+"><title>'), 3)
            test.contains(drawn.svg, "<title>Direct: 30 (30%)</title>")
            test.contains(drawn.svg, ">Direct</text>")
            test.contains(drawn.svg, ">30%</text>")
            test.contains(drawn.svg, ">50%</text>")
        end)

        test.it("keeps the ring small: beside its key, or above it when a name is long", function()
            local function height(labels)
                local drawn = chart_svg.render({ kind = "pie", labels = labels, series = { { name = "Visits", values = { 50, 30, 20 } } } }, "T")
                return tonumber(drawn.svg:match('^<svg[^>]* height="(%d+)"'))
            end
            test.is_true(height({ "Search", "Direct", "Social" }) <= 140)
            test.is_true(height({ "Northern distribution centre", "Direct", "Social" }) <= 220)
        end)

        test.it("draws a pie of one share as a full ring", function()
            local drawn = chart_svg.render({ kind = "pie", labels = { "All", "None" }, series = { { name = "Visits", values = { 10, 0 } } } }, "Traffic")
            test.eq(count(drawn.svg, "<title>All: 10 %(100%%%)</title>"), 1)
            test.eq(count(drawn.svg, "<title>None"), 0)
        end)

        test.it("heads the drawing with its title, the caption and the unit as text of the chat", function()
            local drawn = chart_svg.render({ kind = "bar", title = "Revenue", caption = "Fiscal year, before tax", units = "USD",
                labels = { "A" }, series = { { name = "S", values = { 1 } } } }, "Artifact title")
            test.contains(drawn.markdown, "<div><p><strong>Revenue</strong><br>Fiscal year, before tax · USD</p><svg ")
            test.is_nil((drawn.svg:find(">USD</text>", 1, true)))
        end)

        test.it("writes a percent sign on the values and not as a line of its own", function()
            local drawn = chart_svg.render({ kind = "line", units = "%", labels = { "A", "B" },
                series = { { name = "S", values = { 10, 90 } }, { name = "T", values = { 20, 80 } } } }, "Share")
            test.contains(drawn.markdown, "<strong>Share</strong></p>")
            test.contains(drawn.svg, ">100%</text>")
            test.is_nil((drawn.svg:find(">%</text>", 1, true)))
        end)

        test.it("names several series in a key and a single one not at all", function()
            local two = chart_svg.render({ kind = "line", labels = { "A", "B" },
                series = { { name = "Web", values = { 1, 2 } }, { name = "Mobile", values = { 2, 1 } } } }, "T")
            test.contains(two.svg, ">Web</text>")
            test.contains(two.svg, ">Mobile</text>")
            local one = chart_svg.render({ kind = "line", labels = { "A", "B" }, series = { { name = "Web", values = { 1, 2 } } } }, "T")
            test.is_nil((one.svg:find(">Web</text>", 1, true)))
        end)

        test.it("turns to horizontal bars when names do not fit, and names every bar in full", function()
            local labels = { "Northern distribution centre", "Harbour crossdock and customs", "Southern hub", "Airport", "Western regional returns centre" }
            local drawn = chart_svg.render({ kind = "bar", labels = labels, series = { { name = "Pallets", values = { 410, 280, 190, 90, 130 } } } }, "Pallets")
            for _, label in ipairs(labels) do test.contains(drawn.svg, ">" .. label .. "</text>") end
            test.eq(count(drawn.svg, 'height="14" rx="2"'), 5)
        end)

        test.it("names every bar, also of sixty", function()
            local labels, values = {}, {}
            for index = 1, 60 do labels[index] = "Day " .. index; values[index] = index end
            local drawn = chart_svg.render({ kind = "bar", labels = labels, series = { { name = "S", values = values } } }, "T")
            test.eq(count(drawn.svg, ">Day %d+</text>"), 60)
        end)

        test.it("keeps text at the size of the chat text at every width: no viewBox, a width of 100% and a height in pixels", function()
            for _, kind in ipairs({ "bar", "line", "area", "pie" }) do
                local drawn = chart_svg.render({ kind = kind, labels = { "A", "B" }, series = { { name = "S", values = { 1, 2 } } } }, "T")
                local root = drawn.svg:match("^<svg[^>]*>") or ""
                test.contains(root, 'width="100%"')
                test.is_true(tonumber(root:match(' height="(%d+)"')) <= 260)
                test.is_nil((root:find("viewBox", 1, true)))
                test.eq(count(drawn.svg, 'font%-size="13"'), count(drawn.svg, "<text "))
            end
        end)

        test.it("puts negative values on the other side of a zero line", function()
            local up = chart_svg.render({ kind = "bar", labels = { "A", "B" }, series = { { name = "Margin", values = { -5, 10 } } } }, "Margin")
            test.contains(up.svg, 'opacity="0.5"')
            test.contains(up.svg, ">-5</text>")
            local rows = chart_svg.render({ kind = "bar", labels = { "Northern region and islands", "Export" }, series = { { name = "Result", values = { -5, 10 } } } }, "Result")
            test.contains(rows.svg, 'dx="-6" font-size="13" text-anchor="end" font-weight="600" fill="currentColor">-5</text>')
        end)

        test.it("names the chart for assistive technology and follows the theme with currentColor text", function()
            local drawn = chart_svg.render({ kind = "bar", labels = { "A" }, series = { { name = "S", values = { 3 } } } }, "Units by product")
            test.contains(drawn.svg, 'role="img" aria-label="Units by product"><title>Units by product</title><desc>bar chart of S')
            test.is_nil((drawn.svg:find('<text[^>]*fill="#')))
            test.is_nil((drawn.svg:find("style", 1, true)))
        end)

        test.it("escapes labels and names in the drawing and in the table", function()
            local drawn = chart_svg.render({ kind = "bar", labels = { '<b>"A"</b> | x' }, series = { { name = "S&P", values = { 1 } } } }, "T")
            test.is_nil((drawn.svg:find("<b>", 1, true)))
            test.contains(drawn.svg, "S&amp;P")
            test.is_nil((drawn.table:find("<b>", 1, true)))
        end)

        test.it("holds the data as a closed table with right-aligned grouped values and the unit in the header", function()
            local drawn = chart_svg.render({ kind = "bar", labels = QUARTERS, units = "USD",
                series = { { name = "2025", values = { 1000, 2, 3, 4.5 } }, { name = "2026", values = { 5, 6, 7, 8 } } } }, "Revenue")
            local data = drawn.table
            test.contains(data, "<details><summary>Show data</summary><table><thead><tr><th></th>")
            test.contains(data, '<th align="right">2025 (USD)</th><th align="right">2026 (USD)</th>')
            test.contains(data, '<tr><td>Q1</td><td align="right">1,000</td><td align="right">5</td></tr>')
            test.eq(count(data, "<tr>"), 5)
            test.eq(count(drawn.markdown, "\n"), 1)
            test.contains(drawn.markdown, "</svg>" .. data .. "</div>\n")
        end)

        test.it("stays one Markdown block when a label holds a line break", function()
            local drawn = chart_svg.render({ kind = "bar", labels = { "A\n\nB" }, series = { { name = "S", values = { 1 } } } }, "T")
            test.eq(count(drawn.markdown, "\n"), 1)
            test.contains(drawn.markdown, "<td>A B</td>")
        end)

        test.it("thins the names under a line that would collide and keeps the first", function()
            local labels, values = {}, {}
            for index = 1, 60 do labels[index] = "Day " .. index; values[index] = index end
            local drawn = chart_svg.render({ kind = "line", labels = labels, series = { { name = "S", values = values } } }, "T")
            test.contains(drawn.svg, ">Day 1</text>")
            test.is_true(count(drawn.svg, ">Day %d+</text>") < 8)
        end)

        test.it("refuses a spec it cannot draw, naming the field", function()
            local cases = {
                { { kind = "radar", labels = { "A" }, series = { { name = "S", values = { 1 } } } }, "chart.kind" },
                { { kind = "bar", labels = {}, series = { { name = "S", values = {} } } }, "chart.labels" },
                { { kind = "bar", labels = { "A", "B" }, series = { { name = "S", values = { 1 } } } }, "one number per label" },
                { { kind = "bar", labels = { "A" }, series = { { name = "S", values = { "1" } } } }, "finite number" },
                { { kind = "bar", labels = { "A" }, series = { { name = "S", values = { 0 / 0 } } } }, "finite number" },
                { { kind = "bar", labels = { "A" }, series = {} }, "chart.series" },
                { { kind = "pie", labels = { "A" }, series = { { name = "S", values = { 1 } }, { name = "T", values = { 1 } } } }, "exactly one series" },
                { { kind = "pie", labels = { "A" }, series = { { name = "S", values = { -1 } } } }, "negative" },
                { { kind = "bar", labels = { "A" }, series = { { values = { 1 } } } }, "name" },
                { "bar", "chart must be an object" },
            }
            local nine = {}
            for index = 1, 9 do nine[index] = { name = "S" .. index, values = { 1 } } end
            cases[#cases + 1] = { { kind = "bar", labels = { "A" }, series = nine }, "at most 8 series" }
            for _, case in ipairs(cases) do
                local drawn, err = chart_svg.render(case[1], "T")
                test.is_nil(drawn)
                test.contains(tostring(err), case[2])
            end
        end)
    end)
end

return { run = test.run_cases(define_tests) }
