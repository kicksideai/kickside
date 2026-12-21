-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Draws a data chart from a chart spec into SVG plus a data table figure.
--
-- The result is text that renders wherever Markdown renders: inline in the chat
-- thread (sanitized, no script and no style) and in the artifact panel, isolated
-- or not, with no package and no outside load. Every element and attribute used
-- here is one the chat's SVG allowlist keeps (app.deps facade
-- allow_additional_tags), so the drawing survives sanitizing unchanged.
--
-- Look: the figure carries its title and an optional one-line caption, quiet
-- hairline gridlines and a firmer zero line, bars with rounded data ends
-- anchored at the baseline, 2 px lines with markers, and direct labels where
-- they read better than a legend (values on a single bar or line series, series
-- names at the end of up to four lines). Text inherits the app's typeface and
-- follows the theme through currentColor; hierarchy comes from size and weight.
-- Series colours are one categorical palette validated for 3:1 contrast,
-- lightness, chroma and colour-blind separation on both the light (#ffffff) and
-- the dark (#18181b) surface, so one drawing reads in both themes.
--
-- The SVG carries a viewBox and a width of 100%, so it scales to the message and
-- keeps its proportions; type sizes are chosen so text stays at 11 px or more on
-- a 390 px screen. Category labels that would collide are thinned, long ones are
-- cut with an ellipsis; every mark's hover title holds the full label and value.
--
-- chart = {
--   kind    = "bar" | "line" | "area" | "pie",
--   title   = string?,                       -- defaults to the artifact title
--   caption = string?,                       -- one line under the title
--   labels  = { string, ... },               -- categories or points, 1..60
--   series  = { { name = string, values = { number, ... } }, ... },  -- 1..8; pie: exactly 1
--   units   = string?,                       -- shown with values, e.g. "USD" or "%"
-- }
-- chart_svg.render(chart, fallback_title) -> { svg, table (the data table figure), markdown } or nil, message

local chart_svg = {}

chart_svg.KINDS = { bar = true, line = true, area = true, pie = true }
chart_svg.PALETTE = { "#2f7fe0", "#e0661f", "#079e80", "#c2850a", "#d6548d", "#2e9e3a", "#7e6ae6", "#e04c4d" }
chart_svg.MAX_LABELS = 60
chart_svg.MAX_SERIES = 8
chart_svg.MAX_TEXT = 80
chart_svg.WIDTH, chart_svg.HEIGHT = 420, 300

local WIDTH, HEIGHT = chart_svg.WIDTH, chart_svg.HEIGHT
local TITLE, CAPTION, LABEL = 18, 14, 14
local CHAR = 0.55 -- average glyph width of the app's sans-serif, in ems
local LEFT, BOTTOM = 40, 26
local CUT = 12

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

local function text_width(text, size)
    return length(text) * size * CHAR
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

local function label_text(parts, x, y, text, options)
    options = options or {}
    add(parts, '<text x="%s" y="%s" font-size="%d"%s%s fill="currentColor">%s</text>', coord(x), coord(y), options.size or LABEL,
        options.anchor and (' text-anchor="' .. options.anchor .. '"') or "",
        options.weight and (' font-weight="' .. options.weight .. '"') or "", escape(text))
end

-- Title, caption and (for bars, or more than four lines) the legend; returns the top of the plot.
local function header(parts, chart, title)
    local y = TITLE + 2
    label_text(parts, 2, y, cut(title, 44), { size = TITLE, weight = "600" })
    if chart.caption then
        y = y + CAPTION + 8
        label_text(parts, 2, y, cut(chart.caption, 56), { size = CAPTION })
    end
    local legend = #chart.series > 1 and (chart.kind == "bar" or #chart.series > 4)
    if legend then
        y = y + 12
        local x = 2
        for _, entry in ipairs(chart.series) do
            local name = cut(entry.name, 18)
            local width = 16 + text_width(name, LABEL) + 18
            if x + width > WIDTH and x > 2 then x, y = 2, y + LABEL + 8 end
            add(parts, '<rect x="%s" y="%s" width="10" height="10" rx="2" fill="%s"/>', coord(x), coord(y + 2), entry.color)
            label_text(parts, x + 15, y + 11, name)
            x = x + width
        end
        y = y + LABEL
    end
    return y + (chart.units and 36 or 18)
end

-- A bar with a 4 px rounded data end, anchored square at the baseline.
local function bar_path(x, width, zero, y)
    local height = math.abs(zero - y)
    local radius = math.min(4, width / 2, height)
    if height < 0.5 then
        return string.format("M%s %sH%s", coord(x), coord(zero), coord(x + width))
    end
    if y <= zero then
        return string.format("M%s %sV%sQ%s %s %s %sH%sQ%s %s %s %sV%sZ", coord(x), coord(zero), coord(y + radius),
            coord(x), coord(y), coord(x + radius), coord(y), coord(x + width - radius),
            coord(x + width), coord(y), coord(x + width), coord(y + radius), coord(zero))
    end
    return string.format("M%s %sV%sQ%s %s %s %sH%sQ%s %s %s %sV%sZ", coord(x), coord(zero), coord(y - radius),
        coord(x), coord(y), coord(x + radius), coord(y), coord(x + width - radius),
        coord(x + width), coord(y), coord(x + width), coord(y - radius), coord(zero))
end

local function mark_title(chart, entry, index)
    local value = with_units(full(entry.values[index]), chart.units)
    if #chart.series > 1 then return escape(chart.labels[index] .. ", " .. entry.name .. ": " .. value) end
    return escape(chart.labels[index] .. ": " .. value)
end

local function draw_cartesian(parts, chart, top)
    local low, high = 0, 0
    for _, entry in ipairs(chart.series) do
        for _, value in ipairs(entry.values) do low, high = math.min(low, value), math.max(high, value) end
    end
    local first, last, tick_list = ticks(low, high)
    -- Lines name their series at the right end when there are four or fewer.
    local end_names = chart.kind ~= "bar" and #chart.series > 1 and #chart.series <= 4
    local right = 4
    if end_names then
        for _, entry in ipairs(chart.series) do right = math.max(right, text_width(cut(entry.name, CUT), LABEL) + 12) end
    end
    local bottom = HEIGHT - BOTTOM
    local plot_right = WIDTH - right
    local function scale(value) return bottom - (value - first) / (last - first) * (bottom - top) end

    for _, tick in ipairs(tick_list) do
        local y = scale(tick)
        add(parts, '<path d="M%s %sH%s" stroke="currentColor" stroke-width="1" opacity="%s"/>', LEFT, coord(y), coord(plot_right),
            tick == 0 and "0.5" or "0.12")
        label_text(parts, LEFT - 8, y + 4, compact(tick), { anchor = "end" })
    end
    if chart.units then label_text(parts, 2, top - 16, cut(chart.units, 12)) end

    local band = (plot_right - LEFT) / #chart.labels
    local longest = 0
    for _, label in ipairs(chart.labels) do longest = math.max(longest, text_width(cut(label, CUT), LABEL)) end
    local stride = math.max(1, math.ceil((longest + 10) / band))
    for index, label in ipairs(chart.labels) do
        if (index - 1) % stride == 0 then
            -- A label wider than its band is held inside the plot at either end.
            local text = cut(label, CUT)
            local x, half, anchor = LEFT + band * (index - 0.5), text_width(text, LABEL) / 2, "middle"
            if x - half < LEFT then x, anchor = LEFT, "start" elseif x + half > plot_right then x, anchor = plot_right, "end" end
            label_text(parts, x, bottom + 18, text, { anchor = anchor })
        end
    end

    local zero = scale(0)
    local direct = #chart.series == 1 and #chart.labels <= 12

    if chart.kind == "bar" then
        local group = band * (#chart.series > 1 and 0.78 or 0.62)
        local gap = #chart.series > 1 and 2 or 0
        local width = (group - gap * (#chart.series - 1)) / #chart.series
        for position = 1, #chart.labels do
            local left = LEFT + band * (position - 1) + (band - group) / 2
            for index, entry in ipairs(chart.series) do
                local value = entry.values[position]
                local y = scale(value)
                local x = left + (width + gap) * (index - 1)
                add(parts, '<path d="%s" fill="%s"><title>%s</title></path>', bar_path(x, width, zero, y), entry.color, mark_title(chart, entry, position))
                if direct then
                    label_text(parts, x + width / 2, value >= 0 and (y - 6) or (y + LABEL + 4), compact(value), { anchor = "middle", weight = "600" })
                end
            end
        end
        return
    end

    local ends = {}
    for _, entry in ipairs(chart.series) do
        local points, line = {}, {}
        for position, value in ipairs(entry.values) do
            points[position] = { LEFT + band * (position - 0.5), scale(value) }
            line[#line + 1] = (position == 1 and "M" or "L") .. coord(points[position][1]) .. " " .. coord(points[position][2])
        end
        if chart.kind == "area" then
            add(parts, '<path d="%s L%s %s L%s %sZ" fill="%s" opacity="0.14"/>', table.concat(line, " "),
                coord(points[#points][1]), coord(zero), coord(points[1][1]), coord(zero), entry.color)
        end
        add(parts, '<path d="%s" fill="none" stroke="%s" stroke-width="2"/>', table.concat(line, " "), entry.color)
        for position, point in ipairs(points) do
            add(parts, '<circle cx="%s" cy="%s" r="4" fill="%s"><title>%s</title></circle>', coord(point[1]), coord(point[2]),
                entry.color, mark_title(chart, entry, position))
            if direct then label_text(parts, point[1], point[2] - 10, compact(entry.values[position]), { anchor = "middle", weight = "600" }) end
        end
        ends[#ends + 1] = { entry = entry, y = points[#points][2], x = points[#points][1] }
    end
    if end_names then
        -- Series names at the line ends, pushed apart so they never overlap.
        table.sort(ends, function(a, b) return a.y < b.y end)
        local spacing = LABEL + 3
        for index = 2, #ends do ends[index].y = math.max(ends[index].y, ends[index - 1].y + spacing) end
        for index = #ends, 1, -1 do
            if ends[index].y > bottom then ends[index].y = bottom end
            if index > 1 and ends[index - 1].y > ends[index].y - spacing then ends[index - 1].y = ends[index].y - spacing end
        end
        for _, item in ipairs(ends) do
            label_text(parts, item.x + 8, item.y + 4, cut(item.entry.name, CUT), { weight = "600" })
        end
    end
end

local function draw_pie(parts, chart, top)
    local entry = chart.series[1]
    local total = 0
    for _, value in ipairs(entry.values) do total = total + value end
    local radius = math.min((HEIGHT - top - 8) / 2, 110)
    local cx, cy = radius + 4, top + radius
    local inner = radius * 0.58
    local angle = -math.pi / 2
    local function point(r, a) return coord(cx + r * math.cos(a)), coord(cy + r * math.sin(a)) end
    for position, value in ipairs(entry.values) do
        local color = chart_svg.PALETTE[(position - 1) % #chart_svg.PALETTE + 1]
        local share = value / total
        local label = escape(chart.labels[position] .. ": " .. with_units(full(value), chart.units) .. " (" .. full(math.floor(share * 1000 + 0.5) / 10) .. "%)")
        if share >= 0.9999 then
            local ox, oy = point(radius, -math.pi / 2)
            local ix, iy = point(inner, -math.pi / 2)
            local bx, by = point(radius, math.pi / 2)
            local jx, jy = point(inner, math.pi / 2)
            add(parts, '<path d="M%s %sA%s %s 0 1 1 %s %sA%s %s 0 1 1 %s %sZM%s %sA%s %s 0 1 0 %s %sA%s %s 0 1 0 %s %sZ" fill="%s"><title>%s</title></path>',
                ox, oy, coord(radius), coord(radius), bx, by, coord(radius), coord(radius), ox, oy,
                ix, iy, coord(inner), coord(inner), jx, jy, coord(inner), coord(inner), ix, iy, color, label)
        elseif share > 0 then
            local finish = angle + share * 2 * math.pi
            local large = share > 0.5 and 1 or 0
            local ax, ay = point(radius, angle)
            local bx, by = point(radius, finish)
            local cx2, cy2 = point(inner, finish)
            local dx, dy = point(inner, angle)
            add(parts, '<path d="M%s %sA%s %s 0 %d 1 %s %sL%s %sA%s %s 0 %d 0 %s %sZ" fill="%s"><title>%s</title></path>',
                ax, ay, coord(radius), coord(radius), large, bx, by, cx2, cy2, coord(inner), coord(inner), large, dx, dy, color, label)
            angle = finish
        end
    end
    local headline = entry.values[1] / total
    label_text(parts, cx, cy + 6, full(math.floor(headline * 1000 + 0.5) / 10) .. "%", { anchor = "middle", size = TITLE, weight = "600" })
    label_text(parts, cx, cy + 6 + LABEL + 4, cut(chart.labels[1], 10), { anchor = "middle" })
    -- The key beside the ring names each slice with its share; slices past the eighth reuse the palette, so the key
    -- and the table carry identity there.
    local x = cx + radius + 24
    local row = LABEL + 11
    for position, value in ipairs(entry.values) do
        local y = top + 6 + row * (position - 1)
        if y + row > HEIGHT then break end
        local color = chart_svg.PALETTE[(position - 1) % #chart_svg.PALETTE + 1]
        add(parts, '<rect x="%s" y="%s" width="10" height="10" rx="2" fill="%s"/>', coord(x), coord(y + 2), color)
        label_text(parts, x + 16, y + 11, cut(chart.labels[position], CUT))
        label_text(parts, WIDTH, y + 11, full(math.floor(value / total * 1000 + 0.5) / 10) .. "%", { anchor = "end", weight = "600" })
    end
end

-- The data table, drawn as its own SVG figure under the chart so it shares the chart's type, colours and
-- spacing (the thread's sanitizer keeps no style or class on an HTML table): a caption tied to the chart title,
-- a header row over a quiet rule, labels left, values right-aligned with grouped thousands, the unit in each
-- value header, hairline row rules. Its desc holds every value as text for assistive technology and export.
local ROW = 26

local function data_table(chart, title)
    local columns = #chart.series
    local size = columns > 4 and 12 or LABEL
    local value_width = math.min(110, (WIDTH - 120) / columns)
    local label_right = WIDTH - value_width * columns
    local parts = {}
    local caption = "Data for " .. cut(title, 40)
    label_text(parts, 2, 16, caption, { size = CAPTION, weight = "600" })
    local header_y = 16 + ROW
    for index, entry in ipairs(chart.series) do
        local name = cut(entry.name, columns > 4 and 8 or 12)
        if chart.units then name = name .. " (" .. chart.units .. ")" end
        label_text(parts, label_right + value_width * index - 4, header_y, name, { anchor = "end", size = size, weight = "600" })
    end
    add(parts, '<path d="M0 %sH%d" stroke="currentColor" stroke-width="1" opacity="0.45"/>', coord(header_y + 9), WIDTH)
    local cells = {}
    for position, label in ipairs(chart.labels) do
        local y = header_y + ROW * position
        label_text(parts, 2, y, cut(label, 18), { size = size })
        local row = { label .. ":" }
        for index, entry in ipairs(chart.series) do
            local value = full(entry.values[position])
            label_text(parts, label_right + value_width * index - 4, y, value, { anchor = "end", size = size })
            row[#row + 1] = entry.name .. " " .. with_units(value, chart.units)
        end
        cells[#cells + 1] = table.concat(row, " ")
        if position < #chart.labels then
            add(parts, '<path d="M0 %sH%d" stroke="currentColor" stroke-width="1" opacity="0.12"/>', coord(y + 9), WIDTH)
        end
    end
    local height = header_y + ROW * #chart.labels + 12
    return string.format('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="100%%" role="img" aria-label="%s"><title>%s</title><desc>%s</desc>%s</svg>',
        WIDTH, height, escape(caption), escape(caption), escape(table.concat(cells, "; ")), table.concat(parts))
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
    local top = header(parts, chart, title)
    if chart.kind == "pie" then draw_pie(parts, chart, top - 8) else draw_cartesian(parts, chart, top) end
    local svg = string.format('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="100%%" role="img" aria-label="%s"><title>%s</title><desc>%s</desc>%s</svg>',
        WIDTH, HEIGHT, escape(title), escape(title), escape(summary(chart)), table.concat(parts))
    local data = data_table(chart, title)
    return { svg = svg, table = data, markdown = svg .. "\n\n" .. data .. "\n" }, nil
end

return chart_svg
