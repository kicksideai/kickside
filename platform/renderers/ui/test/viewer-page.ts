// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { createApp } from 'vue'
import { pptxToHtml } from '@jvmr/pptx-to-html'
import RenderPptx from '../src/app/RenderPptx.vue'
import stylesText from '../src/styles.css?inline'

/** Mounts the slide viewer in a shadow root, as its element does, and answers the stage of the first slide. */
export async function mountViewer(sourceUrl: string): Promise<HTMLElement> {
  ;(window as any).viewerProps = { sourceUrl }
  const host = document.body.appendChild(document.createElement('div'))
  const root = host.attachShadow({ mode: 'open' })
  const style = root.appendChild(document.createElement('style'))
  style.textContent = stylesText
  createApp(RenderPptx).mount(root.appendChild(document.createElement('div')))
  for (let attempt = 0; attempt < 200; attempt++) {
    const stage = root.querySelector<HTMLElement>('.pptxv-stage')
    if (stage) return stage
    const failure = root.querySelector('.rv-state.err')
    if (failure) throw new Error(failure.textContent ?? 'The viewer failed')
    await new Promise(resolve => setTimeout(resolve, 50))
  }
  throw new Error('The viewer shows no slide')
}

/** The slides as the converter writes them, parsed without being shown. */
export async function convert(deck: ArrayBuffer): Promise<HTMLElement[]> {
  const slides = await pptxToHtml(deck, { width: 960, height: 540, scaleToFit: true })
  return slides.map(html => {
    const stage = document.implementation.createHTMLDocument().createElement('div')
    stage.innerHTML = html
    return stage
  })
}

/** Every element of a slide with its attributes; marker names are random per conversion. */
export function describe(stage: HTMLElement): string[] {
  const stable = (value: string) => value.replace(/\b(mstart|mend)-[a-z0-9]+/g, '$1')
  return [...stage.querySelectorAll<HTMLElement>('*')].map(element => [
    element.localName,
    ...element.getAttributeNames().sort().map(name => `${name}=${stable(name === 'style' ? element.style.cssText : element.getAttribute(name)!)}`),
    ...[...element.childNodes].filter(node => node.nodeType === Node.TEXT_NODE && node.nodeValue!.trim()).map(node => node.nodeValue!),
  ].join(' '))
}
