-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Ranks a grounded allowlist of catalog components for the owner's need through
-- the one-shot recommender agent.
local json = require("json")
local types = require("first_run_types")

local M = {}

local RECOMMENDER_ID = "kickside.first-run.instruments:recommender"
local MAX_NEED = 1200
local MAX_CANDIDATES = 60
local MAX_COMPONENT = 200
local MAX_TITLE = 100
local MAX_DESCRIPTION = 240
local MAX_KEYWORDS = 8
local MAX_KEYWORD = 48
local MAX_CONFIGURED_COMPONENTS = 80
local MAX_VERSION = 48
local MAX_RECOMMENDATIONS = 5

-- Invoker is the agent invocation runtime the recommender runs through.
type Invoker = {invoke: (request: {[string]: unknown}) -> (unknown, error?)}
type Configured = {component: string, relationship: string, title: string?, version: string?}
type Request = {
    need: string,
    candidates: {types.Candidate},
    workspace_context: {configured_components: {Configured}},
}
type Recommendation = {success: boolean, available: boolean, component_ids: {string}}
M.Request = Request
M.Recommendation = Recommendation

local trim = require("text_trim").trim

local function bounded(value: unknown, max_length: integer): string
    local text = trim(value)
    if #text <= max_length then return text end
    return text:sub(1, max_length)
end

local function valid_component(value: unknown): boolean
    local component = trim(value)
    return component ~= ""
        and #component <= MAX_COMPONENT
        and component:match("^[%w][%w%._%-]*/[%w][%w%._%-]*$") ~= nil
end

local function normalize_keywords(value: unknown): { string }
    local out: { string } = {}
    if type(value) ~= "table" then return out end
    for _, raw in ipairs(value) do
        local keyword = bounded(raw, MAX_KEYWORD)
        if keyword ~= "" then
            out[#out + 1] = keyword
            if #out >= MAX_KEYWORDS then break end
        end
    end
    return out
end

local function normalize_candidates(value: unknown): { types.Candidate }
    local out: { types.Candidate } = {}
    local seen: { [string]: boolean } = {}
    if type(value) ~= "table" then return out end
    for _, row in ipairs(value) do
        if type(row) == "table" then
            local component = trim(row.component)
            if valid_component(component) and not seen[component] then
                seen[component] = true
                out[#out + 1] = {
                    component = component,
                    title = bounded(row.title, MAX_TITLE),
                    description = bounded(row.description, MAX_DESCRIPTION),
                    keywords = normalize_keywords(row.keywords),
                }
                if #out >= MAX_CANDIDATES then break end
            end
        end
    end
    return out
end

local function normalize_configured_components(value: unknown): { Configured }
    local out: { Configured } = {}
    local seen: { [string]: boolean } = {}
    if type(value) ~= "table" then return out end
    for _, row in ipairs(value) do
        if type(row) == "table" then
            local component = trim(row.component)
            local relationship = trim(row.relationship)
            if valid_component(component)
                and not seen[component]
                and (relationship == "root" or relationship == "transitive") then
                seen[component] = true
                local title = bounded(row.title, MAX_TITLE)
                local version = bounded(row.version, MAX_VERSION)
                local normalized: Configured = {
                    component = component,
                    relationship = relationship,
                }
                if title ~= "" then normalized.title = title end
                if version ~= "" then normalized.version = version end
                out[#out + 1] = normalized
                if #out >= MAX_CONFIGURED_COMPONENTS then break end
            end
        end
    end
    return out
end

local function failure(kind: string, code: string, message: string): error
    return errors.new({kind = kind, message = message, details = {code = code}})
end

-- normalize_request bounds an untrusted body into the request the recommender
-- receives, or answers an INVALID error with details.code BAD_REQUEST.
function M.normalize_request(value: unknown): (Request?, error?)
    if type(value) ~= "table" then return nil, failure(errors.INVALID, "BAD_REQUEST", "JSON object body is required") end
    local need = bounded(value.need, MAX_NEED)
    if need == "" then return nil, failure(errors.INVALID, "BAD_REQUEST", "need is required") end
    local candidates = normalize_candidates(value.candidates)
    if #candidates == 0 then
        return nil, failure(errors.INVALID, "BAD_REQUEST", "at least one valid candidate is required")
    end
    local workspace = value.workspace_context
    local configured = type(workspace) == "table" and workspace.configured_components or nil
    return {
        need = need,
        candidates = candidates,
        workspace_context = {configured_components = normalize_configured_components(configured)},
    }, nil
end

local function candidate_ids(candidates: { types.Candidate }): { [string]: boolean }
    local allowed: { [string]: boolean } = {}
    for _, candidate in ipairs(candidates) do allowed[candidate.component] = true end
    return allowed
end

function M.intersect_ids(value: unknown, candidates: { types.Candidate }): { string }
    local allowed = candidate_ids(candidates)
    local out: { string } = {}
    local seen: { [string]: boolean } = {}
    if type(value) ~= "table" then return out end
    for _, raw in ipairs(value) do
        if type(raw) == "string" and allowed[raw] and not seen[raw] then
            seen[raw] = true
            out[#out + 1] = raw
            if #out >= MAX_RECOMMENDATIONS then break end
        end
    end
    return out
end

local function recommendation_schema(candidates: { types.Candidate }): {[string]: unknown}
    local ids: { string } = {}
    for _, candidate in ipairs(candidates) do
        ids[#ids + 1] = candidate.component
    end
    return {
        type = "object",
        additionalProperties = false,
        required = { "component_ids" },
        properties = {
            component_ids = {
                type = "array",
                items = { type = "string", enum = ids },
                maxItems = MAX_RECOMMENDATIONS,
            },
        },
    }
end

local function strict_ids(value: unknown, allowed: { [string]: boolean }): { string }?
    if type(value) ~= "table" then return nil end
    local out: { string } = {}
    local count, highest = 0, 0
    for key, item in pairs(value) do
        if type(key) ~= "number" or key < 1 or key % 1 ~= 0 or type(item) ~= "string" or not allowed[item] then return nil end
        count = count + 1
        out[key] = item
        if key > highest then highest = key end
    end
    if highest ~= count or count > MAX_RECOMMENDATIONS then return nil end
    return out
end

-- `agent_invoke` puts a finish-tool result in `structured`. This is accepted
-- only when it has exactly the schema Hub requested; text is deliberately not
-- repaired or interpreted here.
local function structured_ids(result: unknown, candidates: { types.Candidate }): ({ string }?, boolean)
    if type(result) ~= "table" or result.structured == nil then return nil, false end
    local structured = result.structured
    if type(structured) ~= "table" then return nil, true end
    for key, _ in pairs(structured) do
        if key ~= "component_ids" then return nil, true end
    end
    return strict_ids(structured.component_ids, candidate_ids(candidates)), true
end

-- recommend ranks the candidates of an untrusted request body through invoker,
-- the agent invocation runtime.
function M.recommend(value: unknown, invoker: Invoker): (Recommendation?, error?)
    local request, request_err = M.normalize_request(value)
    if request_err then return nil, request_err end
    local valid = request :: Request

    local prompt_content, encode_err = json.encode(valid)
    if encode_err or type(prompt_content) ~= "string" then
        return nil, failure(errors.INTERNAL, "REQUEST_ENCODING_FAILED", "recommendation request could not be encoded")
    end

    local result, invoke_err = invoker.invoke({
        config = {
            agent_id = RECOMMENDER_ID,
            max_iterations = 1,
            exit_schema = recommendation_schema(valid.candidates),
        },
        input = { content = prompt_content },
        metadata = { surface = "system_onboarding" },
    })
    if invoke_err or type(result) ~= "table" then
        return nil, failure(errors.UNAVAILABLE, "RECOMMENDER_UNAVAILABLE", "module recommendations are temporarily unavailable")
    end

    local ids, has_structured = structured_ids(result, valid.candidates)
    local decoded: unknown = ids
    if has_structured then
        if not ids then
            return nil, failure(errors.INTERNAL, "INVALID_RECOMMENDER_RESPONSE", "module recommender returned an invalid structured response")
        end
    else
        local content = trim(result.content)
        if content:sub(1, 1) ~= "[" or content:sub(-1) ~= "]" then
            return nil, failure(errors.INTERNAL, "INVALID_RECOMMENDER_RESPONSE", "module recommender returned an invalid response")
        end
        local parsed, decode_err = json.decode(content)
        if decode_err or type(parsed) ~= "table" then
            return nil, failure(errors.INTERNAL, "INVALID_RECOMMENDER_RESPONSE", "module recommender returned invalid JSON")
        end
        decoded = parsed
    end

    return {
        success = true,
        available = true,
        component_ids = M.intersect_ids(decoded, valid.candidates),
    }, nil
end

return M
