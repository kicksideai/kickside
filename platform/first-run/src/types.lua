-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Boundary shapes of first-run: the bootstrap state Users reports, the owner
-- gate's refusal, the setup checkpoint and the module recommendation request.

local M = {}

-- The bootstrap state the status function reports. owner_id is absent on an
-- instance sealed without a recorded owner; owner_admin reports whether the
-- owner currently holds the administrator group.
type OwnerState = {pending: boolean, owner_id: string?, owner_admin: boolean}

type Refusal = {status: integer, code: string, error: string}

type Checkpoint = {
    skipped: {string},
    roots: {string},
    setups: {[string]: {string}},
}

type Appearance = {title: boolean, logo: boolean, layout: boolean}

type Candidate = {component: string, title: string, description: string, keywords: {string}}

type RecommendationRequest = {
    need: string,
    candidates: {Candidate},
    workspace_context: {string},
}

M.OwnerState = OwnerState
M.Refusal = Refusal
M.Checkpoint = Checkpoint
M.Appearance = Appearance
M.Candidate = Candidate
M.RecommendationRequest = RecommendationRequest

M.COMPONENT = "kickside/first-run"
M.STATUS = "kickside.first-run:status"
M.PROFILE = "kickside.users.profile:profile"
M.SETTINGS = "kickside.settings:settings"
M.CHECKPOINT_NS = "kickside.first-run"
M.CHECKPOINT_KEY = "checkpoint"
M.STEPS = {"workspace", "branding", "models", "instruments", "agent"}

return M
