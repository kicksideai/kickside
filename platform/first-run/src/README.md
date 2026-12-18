<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/first-run

Browser setup of a fresh instance, from the administrator account to the
workspace.

- `ready_line` (bootloader) prints the setup address on a pending loopback
  instance, or how to set up an exposed one.
- `GET /setup` serves the page shell and its bundle from `/kickside-first-run`.
  The page reads Users' `GET /api/public/user/bootstrap` and creates the
  administrator through Users' `POST /api/public/user/setup/account`.
- `kickside.first-run.api` serves the setup pages, state, recommendations
  and completion. Completion clears the claim through Users.
  `kickside.first-run.instruments` holds the `recommender` agent and the
  recommendation library; `kickside.first-run.security` holds the policies.
- `splash.setup` offers Finish setup through the workspace splash; its element
  `kickside-first-run-resume` opens the checklist and carries the note to keep
  the terminal open. `nav.setup` is the Finish setup navigation entry that stays
  while setup is open; `setting.modules_reviewed` stores the setup progress that
  no owner API shows.
- Checklist items read their state from the APIs that own the data.

The ready line runs as the `kickside.first-run:setup` service actor, which
reads the bootstrap state through `kickside.users:bootstrap_status` under
`kickside.users.security:bootstrap_read`. Every other call runs as the
signed-in administrator, under the endpoint policies.
