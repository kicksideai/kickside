// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { nextTick } from 'vue'
import SettingsRail from '../package/SettingsRail.vue'

let view: VueWrapper
afterEach(() => view?.unmount())

function render() {
  view = mount(SettingsRail, {
    attachTo: document.body,
    props: {
      label: 'Settings sections',
      value: 'images',
      leadingItem: { value: 'all', label: 'All settings' },
      groups: [
        { heading: 'Runtime', items: [{ value: 'images', label: 'Images', icon: 'tabler:photo' }] },
        { items: [{ value: 'accounts', label: 'Accounts' }] },
      ],
    },
  })
  return view
}

it('renders ordered groups with optional headings and a named navigation landmark', () => {
  const rail = render()
  expect(rail.get('nav').attributes('aria-label')).toBe('Settings sections')
  expect(rail.findAll('.kx-settings-rail-group').map(heading => heading.text())).toEqual(['Runtime'])
  const buttons = rail.findAll('button')
  expect(buttons.map(button => button.text())).toEqual(['All settings', 'Images', 'Accounts'])
  expect(buttons[1].attributes('aria-current')).toBe('true')
})

it('moves focus across groups without selecting and emits a key for the host to commit', async () => {
  const rail = render()
  const [all, images, accounts] = rail.findAll('button')
  images.element.focus()
  await images.trigger('keydown', { key: 'ArrowDown' })
  expect(document.activeElement).toBe(accounts.element)
  await accounts.trigger('keydown', { key: 'ArrowRight' })
  expect(document.activeElement).toBe(all.element)
  await all.trigger('keydown', { key: 'End' })
  expect(document.activeElement).toBe(accounts.element)
  await accounts.trigger('keydown', { key: 'Home' })
  expect(document.activeElement).toBe(all.element)
  await all.trigger('keydown', { key: 'ArrowUp' })
  expect(document.activeElement).toBe(accounts.element)
  expect(rail.emitted('update:value')).toBeUndefined()

  await accounts.trigger('click')
  expect(rail.emitted('update:value')).toEqual([['accounts']])
  expect(images.attributes('aria-current')).toBe('true')
  await rail.setProps({ value: 'accounts' })
  expect(accounts.attributes('aria-current')).toBe('true')
  expect(images.attributes('aria-current')).toBeUndefined()
})

it('keeps the directory heading and actions outside the scrolling section navigation', async () => {
  const rail = render()
  await rail.setProps({ title: 'Boards', count: 4 })
  expect(rail.get('.kx-settings-list-rail .kx-railhead-title').text()).toBe('Boards4')
  const navigation = rail.get('.kx-settings-list-rail .kx-rail-body nav')
  expect(navigation.attributes('aria-label')).toBe('Settings sections')
  expect(navigation.get('[aria-current="true"]').text()).toBe('Images')
})

// On a phone the rail is a two-column grid of entries under each group heading: an entry as wide as
// the rail takes a line of its own and pushes the open page out of the rail's height, while flex-wrap
// strands the last item alone on a trailing row. Leading items and trailing odd entries span full width.
it('lays the entries of a group in a two-column grid on phones and framed narrow screens without orphan half-rows', () => {
  const css = readFileSync(resolve(__dirname, '../package/kx-settings-rail.css'), 'utf8')
  const phoneStart = css.indexOf('@media (max-width: 640px)')
  const phone = css.slice(phoneStart, css.indexOf('\n}\n', phoneStart))
  expect(phone).toMatch(/\.kx-settings-rail-section\s*{[^}]*display:\s*grid/)
  expect(phone).toMatch(/\.kx-settings-rail-section\s*{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/)
  expect(phone).toMatch(/\.kx-settings-rail-section\s*{[^}]*flex:\s*0\s+0\s+100%/)
  expect(phone).toMatch(/\.kx-settings-rail-section\.kx-settings-rail-leading\s*{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/)
  expect(phone).toMatch(/\.kx-settings-rail-item\s*{[^}]*width:\s*100%/)
  expect(phone).toMatch(/\.kx-settings-rail-item\s*{[^}]*min-width:\s*0/)
  expect(phone).toMatch(/\.kx-settings-rail-group\s*{[^}]*grid-column:\s*1\s*\/\s*-1/)
  expect(phone).toMatch(/\.kx-settings-rail-section:has\(>\s*\.kx-settings-rail-group\)\s*>\s*\.kx-settings-rail-item:last-child:nth-child\(even\)/)
  expect(phone).toMatch(/\.kx-settings-rail-section:not\(:has\(>\s*\.kx-settings-rail-group\)\)\s*>\s*\.kx-settings-rail-item:last-child:nth-child\(odd\)/)
  expect(phone).not.toMatch(/\.kx-settings-rail:not\(\.kx-settings-rail-framed\)\s+\.kx-settings-rail-section/)

  const framedStart = css.indexOf('@media (max-width: 760px)')
  const framed = css.slice(framedStart, css.indexOf('\n}\n', framedStart))
  expect(framed).toMatch(/\.kx-settings-rail-framed\s+\.kx-settings-rail-section\s*{[^}]*display:\s*grid/)
  expect(framed).toMatch(/\.kx-settings-rail-framed\s+\.kx-settings-rail-section\s*{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/)
  expect(framed).toMatch(/\.kx-settings-rail-framed\s+\.kx-settings-rail-section\.kx-settings-rail-leading\s*{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/)
  expect(framed).toMatch(/\.kx-settings-rail-framed\s+\.kx-settings-rail-item\s*{[^}]*width:\s*100%/)
  expect(framed).toMatch(/\.kx-settings-rail-framed\s+\.kx-settings-rail-section:has\(>\s*\.kx-settings-rail-group\)\s*>\s*\.kx-settings-rail-item:last-child:nth-child\(even\)/)
  expect(framed).toMatch(/\.kx-settings-rail-framed\s+\.kx-settings-rail-section:not\(:has\(>\s*\.kx-settings-rail-group\)\)\s*>\s*\.kx-settings-rail-item:last-child:nth-child\(odd\)/)
})

it('names its entries in text alone on phones, tall enough for a finger', () => {
  const css = readFileSync(resolve(__dirname, '../package/kx-settings-rail.css'), 'utf8')
  const start = css.indexOf('@media (max-width: 640px)')
  const phone = css.slice(start, css.indexOf('\n}\n', start))
  expect(phone).toMatch(/\.kx-settings-rail-icon\s*{[^}]*display:\s*none/)
  expect(phone).toMatch(/\.kx-settings-rail-item\s*{[^}]*min-height:\s*40px/)
})

it('brings the open entry into view when it opens and when it changes', async () => {
  const shown: string[] = []
  const scroll = vi.spyOn(HTMLElement.prototype, 'scrollIntoView').mockImplementation(function (this: HTMLElement) { shown.push(this.textContent!.trim()) })
  try {
    const rail = mount(SettingsRail, { props: { label: 'Catalog', value: 'layout', groups: [{ heading: 'Products', items: [{ value: 'fields', label: 'Fields' }, { value: 'layout', label: 'Form layout' }] }] } })
    await nextTick()
    expect(shown).toEqual(['Form layout'])
    await rail.setProps({ value: 'fields' })
    expect(shown).toEqual(['Form layout', 'Fields'])
    // The same entries in a new array leave the rail where the person scrolled it.
    await rail.setProps({ groups: [{ heading: 'Products', items: [{ value: 'fields', label: 'Fields' }, { value: 'layout', label: 'Form layout' }] }] })
    expect(shown).toEqual(['Form layout', 'Fields'])
    expect(scroll).toHaveBeenLastCalledWith({ block: 'nearest', inline: 'nearest' })
  } finally { scroll.mockRestore() }
})

