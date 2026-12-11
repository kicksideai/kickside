<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/first-run

Browser setup of a fresh instance, from the administrator account to the
workspace.

- `ready_line` (bootloader) prints the setup address on a pending loopback
  instance, or how to set up an exposed one.
- `GET /setup` serves the page shell and its bundle from `/kickside-first-run`.
- `POST <public>/setup/account` creates the administrator through
  `kickside.users:first_admin` and returns a session.
- `status` reports whether the instance still waits for its administrator and,
  once sealed, the owner Users recorded and whether that owner is an
  administrator now. `owner` decides who continues setup from it;
  `resumable` is that decision as the caller, the eligibility the Finish setup
  prompt (`resume_prompt`) declares.
- `kickside.first-run.api` holds every HTTP endpoint: the page, the account,
  the owner's checkpoint (`GET state`, `PUT checkpoint`) and module
  recommendations. `kickside.first-run.instruments` holds the `recommender`
  agent and the recommendation library; `kickside.first-run.security` holds
  the policies.
- `checkpoint` stores progress in the owner's profile field
  `kickside.first-run:checkpoint`.

Account creation, the ready line and `status` run as the
`kickside.first-run:setup` service actor, which holds the Users first-admin
caller policies. Every other call runs as the signed-in owner.
