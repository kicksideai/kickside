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

// On a phone the rail is rows of entries, a group heading above its own: an entry as wide as the rail
// takes a line of its own and pushes the open page out of the rail's height.
it('lays the entries of a group side by side on phones, under the group heading', () => {
  const css = readFileSync(resolve(__dirname, '../package/kx-settings-rail.css'), 'utf8')
  const start = css.indexOf('@media (max-width: 640px)')
  const phone = css.slice(start, css.indexOf('\n}\n', start))
  expect(phone).toMatch(/\.kx-settings-rail-item\s*{[^}]*width:\s*auto/)
  expect(phone).toMatch(/\.kx-settings-rail-group\s*{[^}]*flex-basis:\s*100%/)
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

it('leaves the scrolling on phones to the layout around the rail', () => {
  const css = readFileSync(resolve(__dirname, '../package/kx-settings-rail.css'), 'utf8')
  const phone = [...css.matchAll(/@media \(max-width: 640px\) {\n([\s\S]*?)\n}\n/g)].map(block => block[1]).join('\n')
  expect(phone).toMatch(/:has\(> \.kx-settings-rail-standalone > \.kx-settings-rail\)[^{]*{[^}]*overflow-y:\s*auto/)
  expect(phone).toMatch(/\.kx-settings-rail\s*{[^}]*overflow:\s*visible/)
  expect(phone).not.toMatch(/max-height:\s*\d/)
})
