// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { host } from '@wippy-fe/proxy'

// A password change ends every session of the account, the one that made the
// change included. Both places that offer it say so before the change and sign
// the person out once it is saved.
export function confirmPasswordChange(): Promise<boolean> {
  return host.confirm({
    header: 'Change your password?',
    message: 'Every session of this account is signed out, this one included. Sign in again with the new password.',
    icon: 'tabler:lock',
    acceptLabel: 'Change password',
    rejectLabel: 'Cancel',
    rejectProps: { severity: 'secondary', outlined: true },
  })
}

export function endSessionAfterPasswordChange() {
  host.toast?.({ severity: 'success', summary: 'Password changed', detail: 'Sign in again with your new password.' })
  host.logout?.()
}
