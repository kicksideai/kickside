-- Draws a data chart from a chart spec into SVG plus a Markdown data table.
--
-- The result is text that renders wherever Markdown renders: inline in the chat
-- thread (sanitized, no script and no style) and in the artifact panel, isolated
-- or not, with no package and no outside load. Every element and attribute used
-- here is one the chat's SVG allowlist keeps (app.deps facade
-- allow_additional_tags), so the drawing survives sanitizing unchanged.
--
-- The SVG carries a viewBox and a width of 100%, so it scales to the message and
-- keeps its proportions. Text and grid use currentColor, so they follow the
-- theme. Series colours are one categorical palette validated for 3:1 contrast,
-- lightness, chroma and colour-blind separation on both the light (#ffffff) and
-- the dark (#18181b) surface, so one drawing reads in both themes.
--
-- chart = {
--   kind   = "bar" | "line" | "area" | "pie",
--   title  = string?,                       -- defaults to the artifact title
--   labels = { string, ... },               -- categories or points, 1..60
--   series = { { name = string, values = { number, ... } }, ... },  -- 1..8; pie: exactly 1
--   units  = string?,                       -- shown with values, e.g. "USD" or "%"
-- }
-- chart_svg.render(chart, fallback_title) -> { svg, table, markdown } or nil, message

local chart_svg = {}

chart_svg.KINDS = { bar = true, line = true, area = true, pie = true }
chart_svg.PALETTE = { "#2f7fe0", "#e0661f", "#079e80", "#c2850a", "#d6548d", "#2e9e3a", "#7e6ae6", "#e04c4d" }
chart_svg.MAX_LABELS = 60
chart_svg.MAX_SERIES = 8
chart_svg.MAX_TEXT = 80

local WIDTH, HEIGHT = 420, 280
local SMALL = 14
local LEFT, RIGHT, BOTTOM = 48, 10, 30
local LEGEND_ROW = 22

local function escape(text)
    return (tostring(text):gsub("&", "&amp;"):gsub("<", "&lt;"):gsub(">", "&gt;"):gsub('"', "&quot;"))
end

local function cell(text)
    return (tostring(text):gsub("|", "\\|"):gsub("[\r\n]+", " "))
end

local function num(value)
    if value == math.floor(value) and math.abs(value) < 1e15 then return string.format("%d", value) end
    return (string.format("%.2f", value):gsub("0+$", ""):gsub("%.$", ""))
end

local function coord(value)
    return (string.format("%.1f", value):gsub("%.0$", ""))
end

-- A short value for axis ticks: 1200 -> 1.2k, 3400000 -> 3.4M.
local function compact(value)
    local magnitude = math.abs(value)
    for _, step in ipairs({ { 1e9, "B" }, { 1e6, "M" }, { 1e3, "k" } }) do
        if magnitude >= step[1] then return num(math.floor(value / step[1] * 10 + 0.5) / 10) .. step[2] end
    end
    return num(math.floor(value * 100 + 0.5) / 100)
end

local function with_units(text, units)
    if not units then return text end
    if units == "%" then return text .. "%" end
    return text .. " " .. units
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
    local title, title_err = text_field(chart.title, "chart.title", false)
    if title_err then return nil, title_err end
    local units, units_err = text_field(chart.units, "chart.units", false)
    if units_err then return nil, units_err end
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
    return { kind = chart.kind, title = title, units = units, labels = labels, series = series }, nil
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

-- Legend rows above the plot for two or more series; returns the markup and the height used.
local function legend(series, parts)
    if #series < 2 then return 0 end
    local x, y = LEFT, 4
    for _, entry in ipairs(series) do
        local width = 18 + #entry.name * SMALL * 0.56 + 16
        if x + width > WIDTH - RIGHT and x > LEFT then
            x, y = LEFT, y + LEGEND_ROW
        end
        parts[#parts + 1] = string.format('<rect x="%s" y="%s" width="12" height="12" rx="2" fill="%s"/>', coord(x), coord(y + 3), entry.color)
        parts[#parts + 1] = string.format('<text x="%s" y="%s" font-size="%d" fill="currentColor">%s</text>',
            coord(x + 18), coord(y + 14), SMALL, escape(entry.name))
        x = x + width
    end
    return y + LEGEND_ROW + 6
end

-- Which category labels fit under the axis: every label when they fit, else every k-th.
local function label_stride(labels, band)
    local longest = 0
    for _, label in ipairs(labels) do longest = math.max(longest, #label) end
    local needed = math.min(longest, 14) * SMALL * 0.56 + 8
    return math.max(1, math.ceil(needed / band))
end

local function short(label)
    if #label <= 14 then return label end
    return label:sub(1, 13) .. "…"
end

local function draw_axes(parts, chart, top, bottom, scale, tick_list)
    for _, tick in ipairs(tick_list) do
        local y = scale(tick)
        parts[#parts + 1] = string.format('<path d="M%s %sH%s" stroke="currentColor" stroke-width="1" opacity="%s"/>',
            LEFT, coord(y), WIDTH - RIGHT, tick == 0 and "0.45" or "0.15")
        parts[#parts + 1] = string.format('<text x="%s" y="%s" font-size="%d" text-anchor="end" fill="currentColor">%s</text>',
            LEFT - 6, coord(y + 4), SMALL, escape(compact(tick)))
    end
    if chart.units then
        parts[#parts + 1] = string.format('<text x="%s" y="%s" font-size="%d" fill="currentColor">%s</text>',
            4, coord(top - 14), SMALL, escape(chart.units))
    end
    local band = (WIDTH - LEFT - RIGHT) / #chart.labels
    local stride = label_stride(chart.labels, band)
    for index, label in ipairs(chart.labels) do
        if (index - 1) % stride == 0 then
            local x = LEFT + band * (index - 0.5)
            parts[#parts + 1] = string.format('<text x="%s" y="%s" font-size="%d" text-anchor="middle" fill="currentColor">%s</text>',
                coord(x), coord(bottom + 20), SMALL, escape(short(label)))
        end
    end
    return band
end

local function mark_title(chart, entry, index)
    local value = with_units(num(entry.values[index]), chart.units)
    if #chart.series > 1 then return escape(chart.labels[index] .. ", " .. entry.name .. ": " .. value) end
    return escape(chart.labels[index] .. ": " .. value)
end

local function draw_cartesian(parts, chart, top)
    local low, high = 0, 0
    for _, entry in ipairs(chart.series) do
        for _, value in ipairs(entry.values) do low, high = math.min(low, value), math.max(high, value) end
    end
    local first, last, tick_list = ticks(low, high)
    local bottom = HEIGHT - BOTTOM
    local function scale(value) return bottom - (value - first) / (last - first) * (bottom - top) end
    local band = draw_axes(parts, chart, top, bottom, scale, tick_list)
    local zero = scale(0)

    if chart.kind == "bar" then
        local group = band * 0.72
        local gap = #chart.series > 1 and 2 or 0
        local width = (group - gap * (#chart.series - 1)) / #chart.series
        for position = 1, #chart.labels do
            local left = LEFT + band * (position - 1) + (band - group) / 2
            for index, entry in ipairs(chart.series) do
                local y = scale(entry.values[position])
                local x = left + (width + gap) * (index - 1)
                parts[#parts + 1] = string.format('<rect x="%s" y="%s" width="%s" height="%s" rx="2" fill="%s"><title>%s</title></rect>',
                    coord(x), coord(math.min(y, zero)), coord(width), coord(math.max(math.abs(zero - y), 1)), entry.color,
                    mark_title(chart, entry, position))
            end
        end
        return
    end

    for _, entry in ipairs(chart.series) do
        local points = {}
        for position, value in ipairs(entry.values) do
            points[position] = { LEFT + band * (position - 0.5), scale(value) }
        end
        local line = {}
        for position, point in ipairs(points) do
            line[#line + 1] = (position == 1 and "M" or "L") .. coord(point[1]) .. " " .. coord(point[2])
        end
        if chart.kind == "area" then
            parts[#parts + 1] = string.format('<path d="%s L%s %s L%s %sZ" fill="%s" opacity="0.16"/>', table.concat(line, " "),
                coord(points[#points][1]), coord(zero), coord(points[1][1]), coord(zero), entry.color)
        end
        parts[#parts + 1] = string.format('<path d="%s" fill="none" stroke="%s" stroke-width="2"/>', table.concat(line, " "), entry.color)
        for position, point in ipairs(points) do
            parts[#parts + 1] = string.format('<circle cx="%s" cy="%s" r="4" fill="%s"><title>%s</title></circle>',
                coord(point[1]), coord(point[2]), entry.color, mark_title(chart, entry, position))
        end
        if #chart.series == 1 and #points <= 12 then
            for position, point in ipairs(points) do
                parts[#parts + 1] = string.format('<text x="%s" y="%s" font-size="%d" text-anchor="middle" fill="currentColor">%s</text>',
                    coord(point[1]), coord(point[2] - 9), SMALL, escape(compact(entry.values[position])))
            end
        end
    end
end

local function draw_pie(parts, chart, top)
    local entry = chart.series[1]
    local total = 0
    for _, value in ipairs(entry.values) do total = total + value end
    local radius = math.min(HEIGHT - top - 12, 220) / 2
    local cx, cy = LEFT + radius, top + radius
    local angle = -math.pi / 2
    for position, value in ipairs(entry.values) do
        local color = chart_svg.PALETTE[(position - 1) % #chart_svg.PALETTE + 1]
        local share = value / total
        local label = escape(chart.labels[position] .. ": " .. with_units(num(value), chart.units) .. " (" .. num(math.floor(share * 1000 + 0.5) / 10) .. "%)")
        if share >= 0.9999 then
            parts[#parts + 1] = string.format('<circle cx="%s" cy="%s" r="%s" fill="%s"><title>%s</title></circle>', coord(cx), coord(cy), coord(radius), color, label)
        elseif share > 0 then
            local finish = angle + share * 2 * math.pi
            parts[#parts + 1] = string.format('<path d="M%s %s L%s %s A%s %s 0 %d 1 %s %sZ" fill="%s"><title>%s</title></path>',
                coord(cx), coord(cy), coord(cx + radius * math.cos(angle)), coord(cy + radius * math.sin(angle)), coord(radius), coord(radius),
                share > 0.5 and 1 or 0, coord(cx + radius * math.cos(finish)), coord(cy + radius * math.sin(finish)), color, label)
            angle = finish
        end
    end
    -- The key beside the pie names each slice with its share; slices past the eighth share the palette again, so the
    -- key and the table carry identity there.
    local x = cx + radius + 20
    local row = math.max(18, math.min(26, (HEIGHT - top) / #entry.values))
    for position, value in ipairs(entry.values) do
        local y = top + row * (position - 1)
        if y + row > HEIGHT then break end
        local color = chart_svg.PALETTE[(position - 1) % #chart_svg.PALETTE + 1]
        parts[#parts + 1] = string.format('<rect x="%s" y="%s" width="12" height="12" rx="2" fill="%s"/>', coord(x), coord(y + 2), color)
        parts[#parts + 1] = string.format('<text x="%s" y="%s" font-size="%d" fill="currentColor">%s %s%%</text>', coord(x + 18), coord(y + 13), SMALL,
            escape(short(chart.labels[position])), num(math.floor(value / total * 1000 + 0.5) / 10))
    end
end

local function data_table(chart)
    local header = { "Label" }
    local rule = { "---" }
    for _, entry in ipairs(chart.series) do
        header[#header + 1] = cell(with_units(entry.name, chart.units and ("(" .. chart.units .. ")") or nil))
        rule[#rule + 1] = "---:"
    end
    local rows = { "| " .. table.concat(header, " | ") .. " |", "| " .. table.concat(rule, " | ") .. " |" }
    for position, label in ipairs(chart.labels) do
        local row = { cell(label) }
        for _, entry in ipairs(chart.series) do row[#row + 1] = num(entry.values[position]) end
        rows[#rows + 1] = "| " .. table.concat(row, " | ") .. " |"
    end
    return table.concat(rows, "\n")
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
    local top = 12 + (chart.units and 20 or 0)
    if chart.kind ~= "pie" then top = top + legend(chart.series, parts) end
    if chart.kind == "pie" then draw_pie(parts, chart, 8) else draw_cartesian(parts, chart, top) end
    local svg = string.format('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="100%%" role="img" aria-label="%s"><title>%s</title><desc>%s</desc>%s</svg>',
        WIDTH, HEIGHT, escape(title), escape(title), escape(summary(chart)), table.concat(parts))
    local data = data_table(chart)
    return { svg = svg, table = data, markdown = svg .. "\n\n" .. data .. "\n" }, nil
end

return chart_svg
