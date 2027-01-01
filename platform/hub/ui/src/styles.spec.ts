// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import styles from './styles.css?inline'

describe('hub stylesheet', () => {
  it('carries the PickerSelect rules the install dialog mounts in its shadow root', () => {
    expect(styles).toContain('.kx-ps {')
    expect(styles).toContain('.kx-ps-val {')
    expect(styles).toContain('.anchored-panel > .p-select-overlay.kx-ps-panel {')
    expect(styles).toContain('--kx-picker-option-icon-size:')
  })

  it('keeps the setup review inside the viewport beside the module list, with its action visible', () => {
    const wide = styles.slice(styles.indexOf('@container obm (min-width: 680px)'))
    const block = wide.slice(0, wide.indexOf('\n}'))
    expect(block).toContain('.obm-review { position: sticky; top: 12px; max-height: calc(100vh - 24px); }')
    expect(block).toContain('.obm-review-details { min-height: 0; overflow-y: auto; }')
  })

  it('keeps the icon of a hint beside its text', () => {
    const hint = styles.slice(styles.indexOf('\n.km-hint {'))
    expect(hint.slice(0, hint.indexOf('}'))).not.toContain('flex-wrap')
  })
})
