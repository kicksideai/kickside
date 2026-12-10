<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/first-run

Browser setup of the first administrator on a fresh instance.

- `ready_line` (bootloader) prints the setup address on a pending loopback
  instance, or how to set up an exposed one.
- `GET /setup` serves the account page; `POST <public>/setup/account` creates the
  administrator through `kickside.users:first_admin` and returns a session.
- `status` reports whether the instance still waits for its administrator.

All calls run as the `kickside.first-run:setup` service actor, the only caller
the Users first-admin contract accepts. After setup the page uninstalls this
module through Keeper.
