-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local chart_svg = require("chart_svg")

local function count(text, pattern)
    return select(2, text:gsub(pattern, ""))
end

local QUARTERS = { "Q1", "Q2", "Q3", "Q4" }

local function define_tests()
    test.describe("Chart drawing", function()
        test.it("draws a bar for every label of every series, with a hover title naming label, series and value", function()
            local drawn, err = chart_svg.render({ kind = "bar", labels = QUARTERS, units = "USD",
                series = { { name = "2025", values = { 2400, 3100, 2800, 3900 } }, { name = "2026", values = { 2600, 3500, 3300, 4400 } } } }, "Revenue")
            test.is_nil(err, tostring(err))
            test.eq(count(drawn.svg, '<path d="M[^"]*Z" fill="#%x+"><title>'), 8)
            test.contains(drawn.svg, "<title>Q4, 2026: 4,400 USD</title>")
            test.contains(drawn.svg, chart_svg.PALETTE[1])
            test.contains(drawn.svg, chart_svg.PALETTE[2])
        end)

        test.it("draws a line with one marker per point and labels the values of a single short series", function()
            local drawn = chart_svg.render({ kind = "line", labels = { "W1", "W2", "W3" }, series = { { name = "Orders", values = { 34, 41, 38 } } } }, "Orders")
            test.eq(count(drawn.svg, '<path d="M[^"]*" fill="none"'), 1)
            test.eq(count(drawn.svg, "<circle "), 3)
            test.contains(drawn.svg, 'font-weight="600" fill="currentColor">41</text>')
        end)

        test.it("fills the area under each series of an area chart down to zero", function()
            local drawn = chart_svg.render({ kind = "area", labels = { "Jan", "Feb" },
                series = { { name = "Web", values = { 120, 150 } }, { name = "Mobile", values = { 80, 95 } } } }, "Signups")
            test.eq(count(drawn.svg, 'Z" fill="#%x+" opacity="0.14"'), 2)
            test.eq(count(drawn.svg, 'fill="none" stroke="'), 2)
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

        test.it("draws a pie of one share as a full ring", function()
            local drawn = chart_svg.render({ kind = "pie", labels = { "All", "None" }, series = { { name = "Visits", values = { 10, 0 } } } }, "Traffic")
            test.eq(count(drawn.svg, "<title>All: 10 %(100%%%)</title>"), 1)
            test.eq(count(drawn.svg, "<title>None"), 0)
        end)

        test.it("carries its title and caption inside the figure", function()
            local drawn = chart_svg.render({ kind = "bar", title = "Revenue", caption = "Fiscal year, before tax",
                labels = { "A" }, series = { { name = "S", values = { 1 } } } }, "Ignored")
            test.contains(drawn.svg, 'font-size="18" font-weight="600" fill="currentColor">Revenue</text>')
            test.contains(drawn.svg, 'font-size="14" fill="currentColor">Fiscal year, before tax</text>')
        end)

        test.it("names up to four lines at their ends instead of a legend", function()
            local drawn = chart_svg.render({ kind = "line", labels = { "A", "B" },
                series = { { name = "Web", values = { 1, 2 } }, { name = "Mobile", values = { 2, 1 } } } }, "T")
            test.contains(drawn.svg, 'font-weight="600" fill="currentColor">Web</text>')
            test.eq(count(drawn.svg, '<rect '), 0)
        end)

        test.it("cuts long category labels with an ellipsis and keeps the full label in the hover title", function()
            local drawn = chart_svg.render({ kind = "bar", labels = { "Northern distribution centre" }, series = { { name = "S", values = { 1 } } } }, "T")
            test.contains(drawn.svg, ">Northern di…</text>")
            test.contains(drawn.svg, "<title>Northern distribution centre: 1</title>")
        end)

        test.it("scales to its container and keeps its proportions: a viewBox, a width of 100% and no fixed height", function()
            for _, kind in ipairs({ "bar", "line", "area", "pie" }) do
                local drawn = chart_svg.render({ kind = kind, labels = { "A", "B" }, series = { { name = "S", values = { 1, 2 } } } }, "T")
                local root = drawn.svg:match("^<svg[^>]*>") or ""
                test.contains(root, 'viewBox="0 0 420 300"')
                test.contains(root, 'width="100%"')
                test.is_nil((root:find(" height=", 1, true)))
            end
        end)

        test.it("puts negative values below a zero line", function()
            local drawn = chart_svg.render({ kind = "bar", labels = { "A", "B" }, series = { { name = "Margin", values = { -5, 10 } } } }, "Margin")
            test.contains(drawn.svg, 'opacity="0.5"')
            test.contains(drawn.svg, ">-5</text>")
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

        test.it("draws a data table figure: caption, value headers with the unit, right-aligned grouped values, the data as text", function()
            local drawn = chart_svg.render({ kind = "bar", labels = QUARTERS, units = "USD",
                series = { { name = "2025", values = { 1000, 2, 3, 4.5 } }, { name = "2026", values = { 5, 6, 7, 8 } } } }, "Revenue")
            local data = drawn.table
            test.contains(data, 'viewBox="0 0 420 ')
            test.contains(data, 'font-weight="600" fill="currentColor">Data for Revenue</text>')
            test.contains(data, 'text-anchor="end" font-weight="600" fill="currentColor">2025 (USD)</text>')
            test.contains(data, 'text-anchor="end" fill="currentColor">1,000</text>')
            test.contains(data, 'opacity="0.45"')
            test.eq(count(data, 'opacity="0.12"'), 3)
            test.contains(data, "<desc>Q1: 2025 1,000 USD 2026 5 USD; Q2:")
            test.eq(drawn.markdown, drawn.svg .. "\n\n" .. data .. "\n")
        end)

        test.it("thins category labels that would collide and keeps the first", function()
            local labels, values = {}, {}
            for index = 1, 60 do labels[index] = "Day " .. index; values[index] = index end
            local drawn = chart_svg.render({ kind = "line", labels = labels, series = { { name = "S", values = values } } }, "T")
            test.contains(drawn.svg, ">Day 1</text>")
            test.is_true(count(drawn.svg, 'text%-anchor="middle" fill="currentColor">Day ') < 20)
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
