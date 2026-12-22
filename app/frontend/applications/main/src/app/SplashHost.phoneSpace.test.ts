// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, expect, it } from 'vitest'

const css = readFileSync(resolve(__dirname, 'SplashHost.css'), 'utf8')

const { happyDOM } = window as unknown as { happyDOM: { setViewport: (size: { width: number; height: number }) => void } }

function bottomSpace(shell: string) {
  document.body.innerHTML = `<style>${css}</style><div class="${shell}"><main class="sp-main"><div class="sp-content"></div></main></div>`
  return getComputedStyle(document.querySelector('.sp-content')!).paddingBottom
}

afterEach(() => { document.body.replaceChildren() })

it('leaves the space under a dialog step to the padding of the dialog on a phone', () => {
  happyDOM.setViewport({ width: 390, height: 844 })
  expect(parseFloat(bottomSpace('sp-dialog')) || 0).toBe(0)
  expect(bottomSpace('sp-screen')).toBe('32px')
})
