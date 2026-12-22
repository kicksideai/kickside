// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'
import PrimeVue from 'primevue/config'
import EmptyState from '../package/EmptyState.vue'
import KxChip from '../package/KxChip.vue'
import KxConfirm from '../package/KxConfirm.vue'
import KxCountPill from '../package/KxCountPill.vue'
import KxDrawer from '../package/KxDrawer.vue'
import KxNote from '../package/KxNote.vue'
import KxOverlay from '../package/KxOverlay.vue'
import KxPanel from '../package/KxPanel.vue'
import KxRailItem from '../package/KxRailItem.vue'
import KxTabs from '../package/KxTabs.vue'

vi.mock('@iconify/vue', () => ({ Icon: { template: '<svg />' } }))

const global = { plugins: [PrimeVue] }
const host = () => { const el = document.createElement('div'); document.body.appendChild(el); return el }

describe('KxConfirm', () => {
  const props = { open: true, title: 'Delete model', confirmLabel: 'Delete', danger: true }

  it('is an alert dialog with a danger tone and confirm and cancel actions', async () => {
    const view = mount(KxConfirm, { props, slots: { default: 'This cannot be undone.' }, attachTo: host(), global })
    await nextTick()
    const dialog = view.get('[role="alertdialog"]')
    expect(dialog.attributes('aria-label')).toBe('Delete model')
    expect(dialog.classes()).toContain('danger')
    expect(view.get('.kx-btn-danger').text()).toBe('Delete')
    await view.get('.kx-btn-danger').trigger('click')
    await view.get('.kx-btn-ghost').trigger('click')
    expect(view.emitted('confirm')).toHaveLength(1)
    expect(view.emitted('cancel')).toHaveLength(1)
    view.unmount()
  })

  it('moves focus into the dialog, closes on Escape and returns focus to the invoker', async () => {
    const invoker = document.createElement('button')
    document.body.appendChild(invoker)
    invoker.focus()
    const view = mount(KxConfirm, { props: { ...props, open: false }, attachTo: host(), global })
    await view.setProps({ open: true })
    await nextTick(); await nextTick()
    expect(document.activeElement?.getAttribute('aria-label')).toBe('Close')
    await view.get('.kx-modal-mask').trigger('keydown', { key: 'Escape' })
    expect(view.emitted('cancel')).toHaveLength(1)
    await view.setProps({ open: false })
    await nextTick(); await nextTick()
    expect(document.activeElement).toBe(invoker)
    view.unmount()
  })

  it('loops Tab inside the dialog', async () => {
    const view = mount(KxConfirm, { props, attachTo: host(), global })
    await nextTick(); await nextTick()
    const buttons = view.findAll('button')
    ;(buttons[buttons.length - 1]!.element as HTMLElement).focus()
    await view.get('.kx-modal-mask').trigger('keydown', { key: 'Tab' })
    expect(document.activeElement).toBe(buttons[0]!.element)
    view.unmount()
  })

  it('locks dismissal while busy', async () => {
    const view = mount(KxConfirm, { props: { ...props, busy: true }, attachTo: host(), global })
    await nextTick()
    await view.get('.kx-modal-mask').trigger('keydown', { key: 'Escape' })
    await view.get('.kx-modal-mask').trigger('click')
    expect(view.emitted('cancel')).toBeUndefined()
    expect(view.findAll('button').every(b => b.attributes('disabled') !== undefined)).toBe(true)
    view.unmount()
  })

  it('makes the rest of the page inert while open and restores it on close', async () => {
    const sibling = document.createElement('main')
    document.body.appendChild(sibling)
    const view = mount(KxConfirm, { props: { ...props, open: false }, attachTo: host(), global })
    await view.setProps({ open: true })
    await nextTick(); await nextTick()
    expect(sibling.inert).toBe(true)
    await view.setProps({ open: false })
    await nextTick()
    expect(sibling.inert).toBe(false)
    view.unmount()
  })
})

describe('KxOverlay', () => {
  it('takes focus itself, so keys pressed after a click on plain text reach it', async () => {
    const view = mount(KxOverlay, { props: { open: true, kind: 'dialog' }, slots: { default: '<p>Text</p>' }, attachTo: host(), global })
    await nextTick(); await nextTick()
    const mask = view.get('.kx-modal-mask')
    expect(mask.attributes('tabindex')).toBe('-1')
    expect(document.activeElement).toBe(mask.element)
    view.unmount()
  })

  it('moves Shift+Tab from the overlay itself to the last control', async () => {
    const view = mount(KxConfirm, { props: { open: true, title: 'Delete' }, attachTo: host(), global })
    await nextTick(); await nextTick()
    const mask = view.get('.kx-modal-mask')
    ;(mask.element as HTMLElement).focus()
    await mask.trigger('keydown', { key: 'Tab', shiftKey: true })
    const buttons = view.findAll('button')
    expect(document.activeElement).toBe(buttons[buttons.length - 1]!.element)
    view.unmount()
  })

  it('leaves Escape and Tab in a nested overlay to that overlay', async () => {
    const view = mount(KxOverlay, {
      props: { open: true, kind: 'drawer' },
      slots: { default: () => h(KxOverlay, { open: true, kind: 'dialog', dismissible: false }, () => h('button', 'Inner')) },
      attachTo: host(), global,
    })
    await nextTick(); await nextTick()
    await view.get('.kx-modal-mask').trigger('keydown', { key: 'Escape' })
    expect(view.emitted('close')).toBeUndefined()
    view.unmount()
  })
})

describe('KxDrawer', () => {
  it('renders a titled dialog with body, pinned footer, wide and back controls', async () => {
    const view = mount(KxDrawer, {
      props: { open: true, title: 'Add provider', icon: 'tabler:plug', wide: true, back: true },
      slots: { default: 'Body', footer: 'Foot' }, attachTo: host(), global,
    })
    await nextTick()
    const drawer = view.get('.kx-drawer')
    expect(drawer.attributes('role')).toBe('dialog')
    expect(drawer.attributes('aria-label')).toBe('Add provider')
    expect(drawer.classes()).toContain('wide')
    expect(view.get('.kx-drawer-b').text()).toBe('Body')
    expect(view.get('.kx-drawer-f').text()).toBe('Foot')
    await view.get('[aria-label="Back"]').trigger('click')
    await view.get('[aria-label="Close"]').trigger('click')
    await view.get('.kx-drawer-mask').trigger('keydown', { key: 'Escape' })
    expect(view.emitted('back')).toHaveLength(1)
    expect(view.emitted('close')).toHaveLength(2)
    view.unmount()
  })

  it('omits the footer and back control when unused and renders nothing when closed', async () => {
    const view = mount(KxDrawer, { props: { open: true, title: 'Settings' }, attachTo: host(), global })
    await nextTick()
    expect(view.find('.kx-drawer-f').exists()).toBe(false)
    expect(view.find('[aria-label="Back"]').exists()).toBe(false)
    await view.setProps({ open: false })
    await nextTick()
    expect(view.find('.kx-drawer').exists()).toBe(false)
    view.unmount()
  })
})

describe('KxTabs', () => {
  const tabs = [{ id: 'a', label: 'One', count: 3 }, { id: 'b', label: 'Two' }, { id: 'c', label: 'Three' }]

  it('marks the active tab, shows counts and selects on click', async () => {
    const view = mount(KxTabs, { props: { tabs, active: 'a' }, global })
    const tab = view.findAll('[role="tab"]')
    expect(tab[0]!.attributes('aria-selected')).toBe('true')
    expect(tab[0]!.classes()).toContain('on')
    expect(tab[0]!.get('.kx-count').text()).toBe('3')
    expect(tab[1]!.attributes('tabindex')).toBe('-1')
    await tab[1]!.trigger('click')
    expect(view.emitted('select')?.[0]).toEqual(['b'])
  })

  it('moves with arrow, Home and End keys and wraps', async () => {
    const view = mount(KxTabs, { props: { tabs, active: 'a' }, global })
    const tab = view.findAll('[role="tab"]')
    await tab[0]!.trigger('keydown', { key: 'ArrowLeft' })
    await tab[0]!.trigger('keydown', { key: 'ArrowRight' })
    await tab[1]!.trigger('keydown', { key: 'End' })
    await tab[2]!.trigger('keydown', { key: 'Home' })
    expect(view.emitted('select')?.map(e => e[0])).toEqual(['c', 'b', 'c', 'a'])
  })
})

describe('small pieces', () => {
  it('chip and count pill use the shared classes', () => {
    expect(mount(KxChip, { slots: { default: 'pdf' } }).get('.kx-chip').text()).toBe('pdf')
    expect(mount(KxCountPill, { props: { value: 7 } }).get('.kx-count').text()).toBe('7')
  })

  it('panel shows head, hint, actions and body', () => {
    const view = mount(KxPanel, { props: { title: 'Fields', hint: 'Shown on records' }, slots: { default: 'Rows', actions: '<button>Add</button>' } })
    expect(view.get('.kx-panel-title').text()).toBe('Fields')
    expect(view.get('.kx-panel-hint').text()).toBe('Shown on records')
    expect(view.get('.kx-panel-acts button').text()).toBe('Add')
    expect(view.get('.kx-panel-body').text()).toBe('Rows')
    expect(mount(KxPanel, { props: { title: 'x' } }).find('.kx-panel-acts').exists()).toBe(false)
  })

  it('rail item marks the current page and selects', async () => {
    const view = mount(KxRailItem, { props: { label: 'Objects', icon: 'tabler:box', active: true } })
    expect(view.attributes('aria-current')).toBe('page')
    expect(view.classes()).toContain('on')
    await view.trigger('click')
    expect(view.emitted('select')).toHaveLength(1)
    expect(view.get('span').classes()).toContain('kx-cut')
    await view.setProps({ active: false })
    expect(view.attributes('aria-current')).toBeUndefined()
  })

  it('note is a status line, an alert for the error tone', () => {
    expect(mount(KxNote, { slots: { default: 'Nothing here' } }).attributes('role')).toBe('status')
    const err = mount(KxNote, { props: { tone: 'error' }, slots: { default: 'Failed' } })
    expect(err.attributes('role')).toBe('alert')
    expect(err.classes()).toContain('error')
  })

  it('empty state takes an error tone', () => {
    const view = mount(EmptyState, { props: { icon: 'tabler:x', title: 'Could not load', tone: 'error' }, global })
    expect(view.get('.kx-empty-ico').classes()).toContain('error')
    expect(view.attributes('role')).toBe('alert')
    expect(mount(EmptyState, { props: { icon: 'tabler:x', title: 'Empty' }, global }).attributes('role')).toBeUndefined()
  })
})
