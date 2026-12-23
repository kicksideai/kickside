// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { renderMarkdown } from './markdown'

describe('markdown renderer', () => {
  it('typesets inline LaTeX as MathML', () => {
    const html = renderMarkdown('Effect $\\beta=0.147$ holds, so $A \\rightarrow B$.')
    expect(html).toContain('<math')
    expect(html).toContain('β')
    expect(html).toContain('→')
    expect(html).not.toContain('$\\beta')
  })

  it('typesets display LaTeX as a block equation', () => {
    const html = renderMarkdown('$$\nx = \\frac{1}{2}\n$$')
    expect(html).toMatch(/<math[^>]*display="block"/)
    expect(html).toContain('<mfrac>')
  })

  it('leaves currency amounts as text', () => {
    const html = renderMarkdown('It costs $5 and $10 today.')
    expect(html).not.toContain('<math')
    expect(html).toContain('$5 and $10')
  })

  it('marks a mermaid fence as a diagram carrying its source, not as a code block', () => {
    const html = renderMarkdown('```mermaid\ngantt\n  title Plan\n  task A :a1, 2026-01-01, 3d\n```')
    expect(html).toContain('<div class="md-mermaid">')
    expect(html).toContain('gantt')
    expect(html).not.toContain('<pre class="hljs">')
  })

  it('keeps scripts and event handlers out of rendered math and diagrams', () => {
    const html = renderMarkdown('```mermaid\ngraph TD; A-->B\n```\n\n$x$ <img src=x onerror=alert(1)>')
    expect(html).not.toMatch(/<img|<script|<[^>]*\son\w+=/)
  })

  it('preserves unordered, ordered, and nested list markup', () => {
    const html = renderMarkdown('- Alpha\n  - Beta\n    - Gamma\n\n1. One\n   1. Two\n      1. Three')
    expect(html).toContain('<ul>')
    expect(html).toContain('<ol>')
    expect(html.match(/<ul>/g)).toHaveLength(3)
    expect(html.match(/<ol>/g)).toHaveLength(3)
    expect(html).toContain('<li>Alpha')
    expect(html).toContain('<li>One')
  })
})
