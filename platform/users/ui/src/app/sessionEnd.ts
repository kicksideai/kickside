// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { host } from '@wippy-fe/proxy'

// A password change ends every session of the account, the one that made the
// change included. Both places that offer it say so before the change and sign
// the person out once it is saved. `savesName`: a new name is saved with the password.
export function confirmPasswordChange(savesName = false): Promise<boolean> {
  return host.confirm({
    header: 'Change your password?',
    message: 'Every session of this account is signed out, this one included. Sign in again with the new password.'
      + (savesName ? ' Your new name is saved too.' : ''),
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
