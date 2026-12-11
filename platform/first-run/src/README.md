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
  once sealed, the owner Users recorded.
- `kickside.first-run.api` serves the owner's checkpoint (`GET state`,
  `PUT`/`DELETE checkpoint`); `kickside.first-run.instruments` ranks catalog
  modules with the `recommender` agent. `owner` admits only the recorded owner.
- `resume_prompt` is the workspace's Finish setup link while first-run is
  installed.

Account creation, the ready line and `status` run as the
`kickside.first-run:setup` service actor, the only caller the Users first-admin
contract accepts. Every other call runs as the signed-in owner.
