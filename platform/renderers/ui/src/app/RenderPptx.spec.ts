// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { pptxToHtml } from '@jvmr/pptx-to-html'
import { api } from '@wippy-fe/proxy'
import RenderPptx from './RenderPptx.vue'

vi.mock('@jvmr/pptx-to-html', () => ({ pptxToHtml: vi.fn() }))

const PICTURE = 'data:image/png;base64,iVBORw0KGgo='

async function show(slide: string) {
  vi.mocked(pptxToHtml).mockResolvedValue([slide])
  const wrapper = mount(RenderPptx)
  await flushPromises()
  await vi.dynamicImportSettled()
  await flushPromises()
  return wrapper.get('.pptxv-stage').element as HTMLElement
}

describe('RenderPptx slide markup', () => {
  beforeEach(() => {
    ;(globalThis as any).__props__ = { sourceUrl: '/deck.pptx' }
    vi.mocked(api.get).mockResolvedValue({ data: new ArrayBuffer(8) })
  })

  it('keeps the layout, pictures and drawings of a slide', async () => {
    const stage = await show(`<div class="slide" style="position: absolute; left: 0px; width: 960px; transform: scale(1.5); transform-origin: top left; background-color: #fff;">
      <div style="position:absolute; z-index:-1; background-image: url('${PICTURE}'); background-size: cover;"></div>
      <div style="z-index: 20001; font-family: Segoe UI, Arial; font-size: 18pt; color: #2F5597; transform:rotate(-12.5deg); white-space: pre-wrap;">Plan &lt;b&gt;<ol style="list-style-type: lower-roman;"><li style="margin-left:24px">First<br>line</li></ol></div>
      <img src="${PICTURE}" style="position: absolute; object-fit: fill;" />
      <table style="border-collapse:collapse; table-layout:fixed;"><colgroup><col style="width:50%"></colgroup><tbody><tr><td colspan="2" style="border-top: 1px dashed #000; padding:2px 6px 2px 6px;">Total</td></tr></tbody></table>
      <svg viewBox="0 0 100 100" overflow="visible" style="left: 10px;"><defs><marker id="mend-a1b2c3" markerUnits="strokeWidth" markerWidth="8" orient="auto-start-reverse"><polygon points="0,0 8,4 0,8" fill="#C55A11" /></marker></defs><polyline points="0,0 100,0" fill="none" stroke="#C55A11" stroke-width="2" vector-effect="non-scaling-stroke" marker-end="url(#mend-a1b2c3)" /></svg>
      <svg width="40" height="40"><rect x="1" y="2" width="3" height="4" fill="#4e79a7" /><text x="5" y="6" text-anchor="middle" font-size="10" fill="#333">Q1</text></svg></div>`)

    const slide = stage.querySelector<HTMLElement>('.slide')!
    expect(slide.style.transform).toBe('scale(1.5)')
    expect(slide.style.position).toBe('absolute')
    const [background, body] = [...slide.children] as HTMLElement[]
    expect(background.style.backgroundImage).toContain(PICTURE)
    expect(background.style.zIndex).toBe('-1')
    expect(body.style.fontFamily.replaceAll('"', '')).toBe('Segoe UI, Arial')
    expect(body.style.transform).toBe('rotate(-12.5deg)')
    expect(body.textContent).toContain('Plan <b>')
    expect(stage.querySelector('ol')!.style.listStyleType).toBe('lower-roman')
    expect(stage.querySelector('img')!.getAttribute('src')).toBe(PICTURE)
    expect(stage.querySelector('td')!.getAttribute('colspan')).toBe('2')
    expect(stage.querySelector('td')!.getAttribute('style')).toContain('1px dashed #000')
    expect(stage.querySelector('polyline')!.getAttribute('marker-end')).toBe('url(#mend-a1b2c3)')
    expect(stage.querySelector('marker')!.id).toBe('mend-a1b2c3')
    expect(stage.querySelectorAll('svg')[1].children).toHaveLength(2)
    expect(stage.querySelector('text')!.textContent).toBe('Q1')
  })
})
