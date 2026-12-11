-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Boundary shapes of first-run: the bootstrap state Users reports, the owner
-- gate's refusal, the saved workspace settings and the module recommendation
-- request.

local M = {}

-- The bootstrap state the status function reports. owner_id is absent on an
-- instance sealed without a recorded owner; owner_admin reports whether the
-- owner currently holds the administrator group.
type OwnerState = {pending: boolean, owner_id: string?, owner_admin: boolean}

type Refusal = {status: integer, code: string, error: string}

type Appearance = {title: boolean, logo: boolean, layout: boolean}

type Candidate = {component: string, title: string, description: string, keywords: {string}}

-- A component the workspace already has, as the owner's request describes it.
type Configured = {component: string, relationship: string, title: string?, version: string?}

type RecommendationRequest = {
    need: string,
    candidates: {Candidate},
    workspace_context: {configured_components: {Configured}},
}

type Recommendation = {success: boolean, available: boolean, component_ids: {string}}

M.OwnerState = OwnerState
M.Refusal = Refusal
M.Appearance = Appearance
M.Candidate = Candidate
M.Configured = Configured
M.RecommendationRequest = RecommendationRequest
M.Recommendation = Recommendation

M.COMPONENT = "kickside/first-run"
M.STATUS = "kickside.first-run:status"
M.SETTINGS = "kickside.settings:settings"

return M
