#!/bin/sh
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
# The places that build the creation payload of a run, or create its flow. Each payload goes
# through run_guard.carry, so a run that an agent starts keeps its approval guard also when
# maintenance creates the flow later. A new place is added here with a test.
#   src/runs/launch.lua        a published run and a simulation of a draft
#   src/runs/run_writable.lua  a run written by an automation
#   src/runs/engine_api.lua    creates the flow from the stored payload
set -eu
cd "$(dirname -- "$0")/.."

places=$(grep -rlE 'resume_handler *=|:create_workflow\(' src --include='*.lua' | LC_ALL=C sort | tr '\n' ' ')
guarded=$(grep -rlE 'metadata = run_guard\.carry\(' src --include='*.lua' | LC_ALL=C sort | tr '\n' ' ')
payloads=$(grep -rcE 'resume_handler *=' src --include='*.lua' | awk -F: '{ n += $2 } END { print n }')
if [ "$places" != "src/runs/engine_api.lua src/runs/launch.lua src/runs/run_writable.lua " ] \
    || [ "$guarded" != "src/runs/launch.lua src/runs/run_writable.lua " ] || [ "$payloads" != 2 ]; then
    echo "run creation differs from the declared list in platform/workflows/scripts/run-creation.sh:"
    echo "places: $places"
    echo "guarded: $guarded"
    exit 1
fi
