<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/first-run

Browser setup of a fresh instance, from the administrator account to the
workspace.

- `GET /setup` serves the page shell and its bundle from `/kickside-first-run`.
  The page reads Users' `GET /api/public/user/bootstrap` and creates the
  administrator through Users' `POST /api/public/user/setup/account`.
- `kickside.first-run.api` serves the setup pages, state, recommendations
  and completion. Completion clears the claim through Users.
  `kickside.first-run.instruments` holds the `recommender` agent and the
  recommendation library; `kickside.first-run.security` holds the policies.
- `splash.setup` offers Finish setup through the workspace splash; its element
  `kickside-first-run-resume` opens the checklist and carries the note to keep
  the terminal open and to start KickSide again, in the words of the startup
  banner. It returns at each sign-in while setup is open;
  `setting.modules_reviewed` stores the setup progress that no owner API shows.
- Checklist items read their state from the APIs that own the data.

The startup banner that names the setup address belongs to `kickside/users`.
Every call here runs as the signed-in administrator, under the endpoint
policies.
