// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

const SETUP_UNFINISHED = 'The module is installed, but its setup did not finish.'

// What a failed install says first, by the server's code. The server's own text follows as the detail.
const SENTENCES: Record<string, string> = {
  MIGRATIONS_FAILED: 'Installation failed while updating the database.',
  MIGRATION_SELECTION_STALE: 'Installation failed because the database changed during the install.',
  BOOTLOADERS_FAILED: 'Installation failed while the module was starting.',
  ROLLBACK_FAILED: 'Installation failed and could not be undone completely.',
  PRE_APPLY_VALIDATION_FAILED: 'The module did not pass the checks before installation.',
  REQUIREMENTS_MISSING: 'The module needs settings before it can be installed.',
  CONFLICT: 'The module conflicts with an installed module.',
  CONSUMER_USE_BROKEN: 'An installed module does not work with this version.',
  INSTALL_PLAN_FAILED: 'The install could not be planned.',
  INSTALL_PLAN_INVALID: 'The install could not be planned.',
  INVENTORY_FAILED: 'The installed modules could not be read.',
  UNAVAILABLE: 'The installer did not answer in time.',
  TIMEOUT: 'The installer did not answer in time.',
  KEEPER_UNAVAILABLE: 'The installer did not answer in time.',
  INSTALLER_UNAVAILABLE: 'The installer could not start.',
  INSTALL_INTERRUPTED: 'The install stopped before this module finished.',
  RUN_INTERRUPTED: 'The install stopped before this module finished.',
  INVALID_APPLIED_PLAN: SETUP_UNFINISHED,
  INVALID_SETUP_DESCRIPTOR: SETUP_UNFINISHED,
  SETUP_STATUS_FAILED: SETUP_UNFINISHED,
  SETUP_STATUS_INVALID: SETUP_UNFINISHED,
  SETUP_BUILD_STALLED: SETUP_UNFINISHED,
  SETUP_APPLY_FAILED: SETUP_UNFINISHED,
  SETUP_APPLY_UNCERTAIN: SETUP_UNFINISHED,
}

export function installFailureSentence(code?: string): string {
  return (code && SENTENCES[code]) || 'Installation failed.'
}
