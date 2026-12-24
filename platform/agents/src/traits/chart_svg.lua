-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Draws a data chart from a chart spec: a heading, an SVG drawing and a data table.
--
-- The result is one HTML block that renders wherever Markdown renders: inline in the
-- chat thread (sanitized, no script and no style) and in the artifact panel, isolated
-- or not, with no package and no outside load. Tags and attributes are the ones the
-- app allows in chat content (app.deps facade allow_additional_tags).
--
-- Size: the SVG fills the width of its message and has a fixed height, without a
-- viewBox. Horizontal positions are percentages and text is in pixels, so the drawing
-- grows with the message while text keeps the size of the chat text. What has to fit
-- side by side is measured at NARROW, the width of a message on a 390 px phone.
--
-- Look: a single series needs no axis: bars carry their values, a line names its lowest,
-- highest and last value. Several series have hairline gridlines with the tick on the
-- line. Bars turn horizontal when their names do not fit under them, so every bar has its name.
-- Text follows the theme through currentColor. Series colours are one categorical
-- palette validated for 3:1 contrast, lightness, chroma and colour-blind separation on
-- the light (#ffffff) and the dark (#18181b) surface.
--
-- chart = {
--   kind    = "bar" | "line" | "area" | "pie",
--   title   = string?,                       -- defaults to the artifact title
--   caption = string?,                       -- one line under the title
--   labels  = { string, ... },               -- categories or points, 1..60
--   series  = { { name = string, values = { number, ... } }, ... },  -- 1..8; pie: exactly 1
--   units   = string?,                       -- shown with values, e.g. "USD" or "%"
-- }
-- chart_svg.render(chart, fallback_title) -> { svg, table, markdown } or nil, message

local chart_svg = {}

chart_svg.KINDS = { bar = true, line = true, area = true, pie = true }
chart_svg.PALETTE = { "#2f7fe0", "#e0661f", "#079e80", "#c2850a", "#d6548d", "#2e9e3a", "#7e6ae6", "#e04c4d" }
chart_svg.MAX_LABELS = 60
chart_svg.MAX_SERIES = 8
chart_svg.MAX_TEXT = 80

local NARROW = 300 -- px
local SIZE = 13 -- px
local CHAR = 0.56 -- average glyph width of the app's sans-serif, in ems
local PLOT = 180 -- px
local CUT = 14

local function escape(text)
    return (tostring(text):gsub("&", "&amp;"):gsub("<", "&lt;"):gsub(">", "&gt;"):gsub('"', "&quot;"))
end

local function coord(value)
    return (string.format("%.1f", value):gsub("%.0$", ""))
end

-- A full value with grouped thousands: 2400 -> 2,400; 1234.5 -> 1,234.5.
local function full(value)
    local text = (value == math.floor(value) and math.abs(value) < 1e15) and string.format("%d", value)
        or (string.format("%.2f", value):gsub("0+$", ""):gsub("%.$", ""))
    local sign, whole, rest = text:match("^(%-?)(%d+)(.*)$")
    whole = whole:reverse():gsub("(%d%d%d)", "%1,"):reverse():gsub("^,", "")
    return sign .. whole .. rest
end

-- A short value for ticks and direct labels: 1200 -> 1.2k, 3400000 -> 3.4M.
local function compact(value)
    local magnitude = math.abs(value)
    for _, step in ipairs({ { 1e9, "B" }, { 1e6, "M" }, { 1e3, "k" } }) do
        if magnitude >= step[1] then return full(math.floor(value / step[1] * 10 + 0.5) / 10) .. step[2] end
    end
    return full(math.floor(value * 100 + 0.5) / 100)
end

local function with_units(text, units)
    if not units then return text end
    if units == "%" then return text .. "%" end
    return text .. " " .. units
end

-- A value drawn in the chart: a percent sign stays with the number, other units stand under the title.
local function drawn_value(value, units)
    return compact(value) .. (units == "%" and "%" or "")
end

local CHARACTER = "[\1-\127\194-\244][\128-\191]*"

local function length(text)
    local count = 0
    for _ in text:gmatch(CHARACTER) do count = count + 1 end
    return count
end

local function cut(text, limit)
    if length(text) <= limit then return text end
    local kept, count = {}, 0
    for character in text:gmatch(CHARACTER) do
        count = count + 1
        if count >= limit then break end
        kept[count] = character
    end
    return table.concat(kept) .. "…"
end

-- Width of a text as a share of the narrowest message, in percent.
local function text_share(text, extra)
    return (length(text) * SIZE * CHAR + (extra or 0)) / NARROW * 100
end

local function text_field(value, name, required)
    if value == nil then
        if required then return nil, name .. " is required" end
        return nil, nil
    end
    if type(value) ~= "string" or not value:match("%S") then return nil, name .. " must be a non-empty string" end
    if #value > chart_svg.MAX_TEXT then return nil, name .. " must be at most " .. chart_svg.MAX_TEXT .. " bytes" end
    return value, nil
end

local function validate(chart)
    if type(chart) ~= "table" then return nil, "chart must be an object" end
    if not chart_svg.KINDS[chart.kind] then return nil, "chart.kind must be bar, line, area or pie" end
    local fields = {}
    for _, name in ipairs({ "title", "caption", "units" }) do
        local value, err = text_field(chart[name], "chart." .. name, false)
        if err then return nil, err end
        fields[name] = value
    end
    if type(chart.labels) ~= "table" or #chart.labels == 0 then return nil, "chart.labels must be a non-empty array" end
    if #chart.labels > chart_svg.MAX_LABELS then return nil, "chart.labels must hold at most " .. chart_svg.MAX_LABELS .. " labels" end
    local labels = {}
    for index, label in ipairs(chart.labels) do
        local text, err = text_field(label, "chart.labels[" .. index .. "]", true)
        if err then return nil, err end
        labels[index] = text
    end
    if type(chart.series) ~= "table" or #chart.series == 0 then return nil, "chart.series must be a non-empty array" end
    if #chart.series > chart_svg.MAX_SERIES then return nil, "chart.series must hold at most " .. chart_svg.MAX_SERIES .. " series" end
    if chart.kind == "pie" and #chart.series ~= 1 then return nil, "a pie chart takes exactly one series" end
    local series = {}
    for index, entry in ipairs(chart.series) do
        if type(entry) ~= "table" then return nil, "chart.series[" .. index .. "] must be an object" end
        local name, name_err = text_field(entry.name, "chart.series[" .. index .. "].name", true)
        if name_err then return nil, name_err end
        if type(entry.values) ~= "table" or #entry.values ~= #labels then
            return nil, "chart.series[" .. index .. "].values must hold one number per label (" .. #labels .. ")"
        end
        local values = {}
        for position, value in ipairs(entry.values) do
            if type(value) ~= "number" or value ~= value or value == math.huge or value == -math.huge then
                return nil, "chart.series[" .. index .. "].values[" .. position .. "] must be a finite number"
            end
            if chart.kind == "pie" and value < 0 then return nil, "pie values must not be negative" end
            values[position] = value
        end
        series[index] = { name = name, values = values, color = chart_svg.PALETTE[index] }
    end
    if chart.kind == "pie" then
        local total = 0
        for _, value in ipairs(series[1].values) do total = total + value end
        if total <= 0 then return nil, "a pie chart needs a positive total" end
    end
    return { kind = chart.kind, title = fields.title, caption = fields.caption, units = fields.units, labels = labels, series = series }, nil
end

-- Axis bounds and ticks with steps of 1, 2 or 5 times a power of ten; zero is always on the axis.
local function ticks(low, high)
    low, high = math.min(low, 0), math.max(high, 0)
    if low == high then high = low + 1 end
    local raw = (high - low) / 4
    local power = 10 ^ math.floor(math.log(raw, 10))
    local step = power * 10
    for _, factor in ipairs({ 1, 2, 5, 10 }) do
        if raw <= power * factor then step = power * factor; break end
    end
    local first = math.floor(low / step + 1e-9) * step
    local last = math.ceil(high / step - 1e-9) * step
    local list = {}
    local value = first
    while value <= last + step / 2 do
        list[#list + 1] = math.abs(value) < step / 1e6 and 0 or value
        value = value + step
    end
    return first, last, list
end

local function add(parts, format, ...)
    parts[#parts + 1] = string.format(format, ...)
end

-- x is a percentage of the drawing's width; dx, y and every other length are pixels.
local function label_text(parts, x, y, text, options)
    options = options or {}
    add(parts, '<text x="%s%%" y="%s"%s font-size="%d"%s%s fill="currentColor">%s</text>', coord(x), coord(y),
        options.dx and (' dx="' .. coord(options.dx) .. '"') or "", SIZE,
        options.anchor and (' text-anchor="' .. options.anchor .. '"') or "",
        options.weight and (' font-weight="' .. options.weight .. '"') or "", escape(text))
end

local function mark_title(chart, entry, index)
    local value = with_units(full(entry.values[index]), chart.units)
    if #chart.series > 1 then return escape(chart.labels[index] .. ", " .. entry.name .. ": " .. value) end
    return escape(chart.labels[index] .. ": " .. value)
end

local function bounds(chart)
    local low, high = 0, 0
    for _, entry in ipairs(chart.series) do
        for _, value in ipairs(entry.values) do low, high = math.min(low, value), math.max(high, value) end
    end
    if low == high then high = 1 end
    return low, high
end

-- The names of several series in rows that fit the narrowest message; returns the height used.
local function legend(parts, chart)
    if #chart.series < 2 then return 0 end
    local x, y = 0, 0
    for _, entry in ipairs(chart.series) do
        local name = cut(entry.name, 32)
        local width = 32 + length(name) * SIZE * CHAR
        if x > 0 and x + width > NARROW then x, y = 0, y + 20 end
        add(parts, '<rect x="%s" y="%s" width="10" height="10" rx="2" fill="%s"/>', coord(x), coord(y + 4), entry.color)
        label_text(parts, 0, y + 13, name, { dx = x + 16 })
        x = x + width
    end
    return y + 30
end

local function widest_value(chart)
    local share = 0
    for _, entry in ipairs(chart.series) do
        for _, value in ipairs(entry.values) do share = math.max(share, text_share(drawn_value(value, chart.units))) end
    end
    return share
end

local function names_fit(chart, band)
    for _, label in ipairs(chart.labels) do
        if text_share(label, 8) > band then return false end
    end
    return true
end

-- One block per label: its name, then a bar per series with the value at the bar's end.
local function draw_rows(parts, chart, top)
    local low, high = bounds(chart)
    local room = widest_value(chart) + 3
    local left = low < 0 and room or 0
    local right = high > 0 and 100 - room or 100
    local function scale(value) return left + (value - low) / (high - low) * (right - left) end
    local thickness = #chart.series > 1 and 12 or 14
    local zero, y = scale(0), top
    for position, label in ipairs(chart.labels) do
        label_text(parts, 0, y + 13, cut(label, 40))
        y = y + 20
        local block = y
        for _, entry in ipairs(chart.series) do
            local value = entry.values[position]
            local x = scale(value)
            add(parts, '<rect x="%s%%" y="%s" width="%s%%" height="%d" rx="2" fill="%s"><title>%s</title></rect>', coord(math.min(x, zero)), coord(y),
                coord(math.max(math.abs(x - zero), 0.3)), thickness, entry.color, mark_title(chart, entry, position))
            label_text(parts, x, y + thickness / 2 + 4.5, drawn_value(value, chart.units),
                value < 0 and { dx = -6, anchor = "end", weight = "600" } or { dx = 6, weight = "600" })
            y = y + thickness + 4
        end
        if low < 0 then
            add(parts, '<rect x="%s%%" y="%s" width="1" height="%s" fill="currentColor" opacity="0.5"/>', coord(zero), coord(block - 2), coord(y - block))
        end
        y = y + 8
    end
    return y - 8
end

-- Names the lowest value under its point, the highest above it and the last one beside it.
-- Hover titles and the table hold every value, so a lowest or highest value that would reach
-- the zero line stays unnamed.
local function name_values(parts, chart, points, zero)
    local values = chart.series[1].values
    local lowest, highest, last = 1, 1, #values
    for position, value in ipairs(values) do
        if value < values[lowest] then lowest = position end
        if value > values[highest] then highest = position end
    end
    local function name(position, y, options)
        options.weight = "600"
        label_text(parts, points[position].x, y, drawn_value(values[position], chart.units), options)
    end
    local function anchor(position)
        return points[position].x < text_share(drawn_value(values[position], chart.units)) / 2 and "start" or "middle"
    end
    local at_zero = math.abs(points[last].y - zero) < 8
    name(last, points[last].y + (at_zero and -8 or 4.5), { dx = 8 })
    if highest ~= last and (points[highest].y <= zero or points[highest].y - 25 > zero) then
        name(highest, points[highest].y - 10, { anchor = anchor(highest) })
    end
    if lowest ~= last and lowest ~= highest and (points[lowest].y > zero or points[lowest].y + 25 < zero) then
        local inside = chart.kind == "area" and lowest == 1
        name(lowest, points[lowest].y + 20, inside and { dx = 6 } or { anchor = anchor(lowest) })
    end
end

local function draw_lines(parts, chart, scale: (number) -> number, center: (number) -> number)
    local radius = #chart.labels > 24 and 1.5 or 3.5
    for _, entry in ipairs(chart.series) do
        local points = {}
        for position, value in ipairs(entry.values) do points[position] = { x = center(position), y = scale(value) } end
        local first, last, zero = points[1], points[#points], coord(scale(0))
        if chart.kind == "area" and #chart.series == 1 and #points > 1 then
            -- The fill stretches with the width in a drawing of its own.
            local edge = {}
            for position, point in ipairs(points) do
                edge[position] = string.format("%.4f %s", (point.x - first.x) / (last.x - first.x), coord(point.y))
            end
            local depth = math.ceil(scale(0) + PLOT)
            add(parts, '<svg x="%s%%" y="0" width="%s%%" height="%d" viewBox="0 0 1 %d" preserveAspectRatio="none"><path d="M0 %sL%sL1 %sZ" fill="%s" opacity="0.14"/></svg>',
                coord(first.x), coord(last.x - first.x), depth, depth, zero, table.concat(edge, "L"), zero, entry.color)
        end
        for position = 2, #points do
            add(parts, '<line x1="%s%%" y1="%s" x2="%s%%" y2="%s" stroke="%s" stroke-width="2"/>', coord(points[position - 1].x), coord(points[position - 1].y),
                coord(points[position].x), coord(points[position].y), entry.color)
        end
        for position, point in ipairs(points) do
            add(parts, '<circle cx="%s%%" cy="%s" r="%s" fill="%s"><title>%s</title></circle>', coord(point.x), coord(point.y), radius,
                entry.color, mark_title(chart, entry, position))
        end
        if #chart.series == 1 then name_values(parts, chart, points, scale(0)) end
    end
end

local function draw_columns(parts, chart, scale: (number) -> number, center: (number) -> number, band: number, direct)
    local count = #chart.series
    local group = math.min(band * (count > 1 and 0.8 or 0.62), 14 * count)
    local slot = group / count
    local zero = scale(0)
    for position = 1, #chart.labels do
        for index, entry in ipairs(chart.series) do
            local value = entry.values[position]
            local y = scale(value)
            add(parts, '<rect x="%s%%" y="%s" width="%s%%" height="%s" rx="2" fill="%s"><title>%s</title></rect>',
                coord(center(position) - group / 2 + slot * (index - 1)), coord(math.min(y, zero)),
                coord(slot * (count > 1 and 0.92 or 1)), coord(math.max(math.abs(y - zero), 1)), entry.color, mark_title(chart, entry, position))
            if direct then
                label_text(parts, center(position), value >= 0 and y - 6 or y + 16, drawn_value(value, chart.units), { anchor = "middle", weight = "600" })
            end
        end
    end
end

local function draw_plot(parts, chart, top)
    local count = #chart.labels
    local bars = chart.kind == "bar"
    if bars and not names_fit(chart, 88 / count) then return draw_rows(parts, chart, top) end
    local low, high = bounds(chart)
    local direct = #chart.series == 1 and (not bars or widest_value(chart) + 2 <= 100 / count)
    local left, right, tick_list = 0, 100, {}
    if not direct then
        low, high, tick_list = ticks(low, high)
        for _, tick in ipairs(tick_list) do left = math.max(left, text_share(drawn_value(tick, chart.units), 6)) end
    elseif not bars then
        right = 100 - text_share(drawn_value(chart.series[1].values[count], chart.units), 18)
    end
    local band = (right - left) / count
    if not bars and count > 1 then
        -- The first and the last point stand where their names fit under them.
        left = left + math.max(2, text_share(cut(chart.labels[1], CUT), 10) / 2)
        right = math.min(right, 100 - math.max(2, text_share(cut(chart.labels[count], CUT), 10) / 2))
        band = (right - left) / (count - 1)
    end
    local ceiling = top + 24
    local floor = ceiling + PLOT
    local function scale(value: number): number return floor - (value - low) / (high - low) * PLOT end
    local function center(position: number): number
        return left + band * (position - ((bars or count == 1) and 0.5 or 1))
    end

    for _, tick in ipairs(tick_list) do
        add(parts, '<rect x="0" y="%s" width="100%%" height="1" fill="currentColor" opacity="%s"/>', coord(scale(tick) - 0.5),
            math.abs(tick) < 1e-9 and "0.5" or "0.12")
        label_text(parts, 0, scale(tick) - 5, drawn_value(tick, chart.units))
    end
    if direct then
        add(parts, '<rect x="0" y="%s" width="100%%" height="1" fill="currentColor" opacity="0.5"/>', coord(scale(0) - 0.5))
    end
    if bars then draw_columns(parts, chart, scale, center, band, direct) else draw_lines(parts, chart, scale, center) end

    -- Points of a line stand in order, so names that would collide are left out evenly.
    local longest = 0
    for _, label in ipairs(chart.labels) do longest = math.max(longest, text_share(cut(label, CUT), 8)) end
    local stride = bars and 1 or math.max(1, math.ceil(longest / band))
    local base = floor + (low < 0 and direct and 44 or 20)
    for position = 1, count, stride do
        label_text(parts, center(position), base, cut(chart.labels[position], CUT), { anchor = "middle" })
    end
    return base + 6
end

local function draw_pie(parts, chart, top)
    local entry = chart.series[1]
    local total = 0
    for _, value in ipairs(entry.values) do total = total + value end
    local radius = 66
    local cx, cy = radius + 1, top + radius + 1
    local inner = radius * 0.62
    local angle = -math.pi / 2
    local function point(r, a) return coord(cx + r * math.cos(a)), coord(cy + r * math.sin(a)) end
    local function percent(value) return full(math.floor(value / total * 1000 + 0.5) / 10) .. "%" end
    local function color(position) return chart_svg.PALETTE[(position - 1) % #chart_svg.PALETTE + 1] end
    for position, value in ipairs(entry.values) do
        local share = value / total
        local label = escape(chart.labels[position] .. ": " .. with_units(full(value), chart.units)
            .. (chart.units == "%" and "" or " (" .. percent(value) .. ")"))
        if share >= 0.9999 then
            local ox, oy = point(radius, -math.pi / 2)
            local ix, iy = point(inner, -math.pi / 2)
            local bx, by = point(radius, math.pi / 2)
            local jx, jy = point(inner, math.pi / 2)
            add(parts, '<path d="M%s %sA%s %s 0 1 1 %s %sA%s %s 0 1 1 %s %sZM%s %sA%s %s 0 1 0 %s %sA%s %s 0 1 0 %s %sZ" fill="%s"><title>%s</title></path>',
                ox, oy, coord(radius), coord(radius), bx, by, coord(radius), coord(radius), ox, oy,
                ix, iy, coord(inner), coord(inner), jx, jy, coord(inner), coord(inner), ix, iy, color(position), label)
        elseif share > 0 then
            local finish = angle + share * 2 * math.pi
            local large = share > 0.5 and 1 or 0
            local ax, ay = point(radius, angle)
            local bx, by = point(radius, finish)
            local ex, ey = point(inner, finish)
            local dx, dy = point(inner, angle)
            add(parts, '<path d="M%s %sA%s %s 0 %d 1 %s %sL%s %sA%s %s 0 %d 0 %s %sZ" fill="%s"><title>%s</title></path>',
                ax, ay, coord(radius), coord(radius), large, bx, by, ex, ey, coord(inner), coord(inner), large, dx, dy, color(position), label)
            angle = finish
        end
    end
    local bottom = cy + radius + 1

    -- The key stands beside the ring, or under it when a name would not fit there.
    local percent_width = 0
    for _, value in ipairs(entry.values) do percent_width = math.max(percent_width, length(percent(value)) * SIZE * 0.72) end
    local row, x, y, limit = 22, 2 * radius + 20, top, 11
    local longest = 0
    for _, label in ipairs(chart.labels) do longest = math.max(longest, length(label)) end
    if longest > limit then x, y, limit = 0, bottom + 10, 34 else y = math.max(top, cy - row * #chart.labels / 2) end
    for position, value in ipairs(entry.values) do
        add(parts, '<rect x="%s" y="%s" width="10" height="10" rx="2" fill="%s"/>', coord(x), coord(y + 6), color(position))
        label_text(parts, 0, y + 15.5, percent(value), { dx = x + 18 + percent_width, anchor = "end", weight = "600" })
        label_text(parts, 0, y + 15.5, cut(chart.labels[position], limit), { dx = x + 26 + percent_width })
        y = y + row
    end
    return math.max(bottom, y)
end

-- The values as a table in the chat's own table look, closed until the person asks for it.
local function data_table(chart)
    local unit = chart.units and " (" .. chart.units .. ")" or ""
    local head, rows = { "<th></th>" }, {}
    for index, entry in ipairs(chart.series) do
        head[index + 1] = '<th align="right">' .. escape(entry.name .. unit) .. "</th>"
    end
    for position, label in ipairs(chart.labels) do
        local cells = { "<td>" .. escape(label) .. "</td>" }
        for index, entry in ipairs(chart.series) do
            cells[index + 1] = '<td align="right">' .. full(entry.values[position]) .. "</td>"
        end
        rows[position] = "<tr>" .. table.concat(cells) .. "</tr>"
    end
    return "<details><summary>Show data</summary><table><thead><tr>" .. table.concat(head) .. "</tr></thead><tbody>"
        .. table.concat(rows) .. "</tbody></table></details>"
end

local function heading(chart, title)
    local under = {}
    if chart.caption then under[1] = chart.caption end
    if chart.units and chart.units ~= "%" then under[#under + 1] = chart.units end
    return "<p><strong>" .. escape(title) .. "</strong>" .. (#under > 0 and "<br>" .. escape(table.concat(under, " · ")) or "") .. "</p>"
end

local function summary(chart)
    local names = {}
    for _, entry in ipairs(chart.series) do names[#names + 1] = entry.name end
    return string.format("%s chart of %s over %d labels, from %s to %s", chart.kind, table.concat(names, ", "), #chart.labels,
        chart.labels[1], chart.labels[#chart.labels])
end

function chart_svg.render(spec, fallback_title)
    local chart, err = validate(spec)
    if not chart then return nil, err end
    local title = chart.title or fallback_title or "Chart"
    local parts = {}
    local top = legend(parts, chart)
    local height = chart.kind == "pie" and draw_pie(parts, chart, top) or draw_plot(parts, chart, top)
    local svg = string.format('<svg xmlns="http://www.w3.org/2000/svg" width="100%%" height="%d" role="img" aria-label="%s"><title>%s</title><desc>%s</desc>%s</svg>',
        math.ceil(height), escape(title), escape(title), escape(summary(chart)), table.concat(parts))
    local data = data_table(chart)
    -- One line in one block element: Markdown leaves its content alone.
    local block = "<div>" .. heading(chart, title) .. svg .. data .. "</div>"
    return { svg = svg, table = data, markdown = (block:gsub("%s*[\r\n]+%s*", " ")) .. "\n" }, nil
end

return chart_svg
