-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Boundary shapes of first-run: the module recommendation request and answer.

local M = {}

type Candidate = {component: string, title: string, description: string, keywords: {string}}

-- A component the workspace already has, as the request describes it.
type Configured = {component: string, relationship: string, title: string?, version: string?}

type RecommendationRequest = {
    need: string,
    candidates: {Candidate},
    workspace_context: {configured_components: {Configured}},
}

type Recommendation = {success: boolean, available: boolean, component_ids: {string}}

M.Candidate = Candidate
M.Configured = Configured
M.RecommendationRequest = RecommendationRequest
M.Recommendation = Recommendation

return M
