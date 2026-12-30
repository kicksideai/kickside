// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

/** Component-scoped CSS injected into the shadow root; `:host` applies here. */
export const noticeStyles = `
  :host { display: block; color: inherit; font-family: inherit; }
  *, *::before, *::after { box-sizing: border-box; }
  .notice { display: flex; flex-direction: column; gap: 16px; color: var(--p-text-color, currentColor); }
  .content { display: block; margin: 0; font-size: 13.5px; line-height: 1.6; }
  section { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
  h3 { margin: 0; font-size: 13.5px; font-weight: 700; line-height: 1.4; }
  .progress { display: flex; align-items: center; gap: 10px; margin: 0; color: var(--p-text-muted-color, currentColor); font-size: 12px; font-variant-numeric: tabular-nums; }
  progress { flex: 0 1 180px; height: 6px; border: 0; border-radius: 3px; overflow: hidden; appearance: none; background: color-mix(in srgb, var(--p-text-color, currentColor) 12%, transparent); }
  progress::-webkit-progress-bar { background: transparent; }
  progress::-webkit-progress-value { background: var(--p-primary-color, currentColor); }
  progress::-moz-progress-bar { background: var(--p-primary-color, currentColor); }

  .rows { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--p-content-border-color, currentColor); }
  .row { display: flex; align-items: flex-start; gap: 4px; padding: 8px 0; border-bottom: 1px solid var(--p-content-border-color, currentColor); }
  .tick { flex: none; display: grid; place-items: center; width: 32px; height: 32px; margin: -4px 0 0 -6px; cursor: pointer; }
  .tick input { width: 17px; height: 17px; margin: 0; accent-color: var(--p-primary-color, currentColor); cursor: pointer; }
  .row-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px; }
  .row-text { display: block; font-size: 13.5px; line-height: 1.5; overflow-wrap: anywhere; }
  .row.done .row-text { opacity: .6; text-decoration: line-through; }

  .buttons { display: flex; flex-wrap: wrap; gap: 8px; }
  .button { display: inline-flex; align-items: center; max-width: 100%; min-height: 30px; padding: 4px 11px; border: 1px solid var(--p-content-border-color, currentColor); border-radius: 8px; background: var(--p-content-background, transparent); color: var(--p-text-color, currentColor); font: inherit; font-size: 12.5px; font-weight: 600; line-height: 1.35; text-decoration: none; overflow-wrap: anywhere; cursor: pointer; }
  .button:hover { border-color: var(--p-primary-color, currentColor); color: var(--kx-ink-primary, currentColor); }
  .text-button { align-self: flex-start; padding: 2px 0; border: 0; background: none; color: var(--kx-ink-primary, currentColor); font: inherit; font-size: 12.5px; font-weight: 600; cursor: pointer; }
  .button:focus-visible { border-color: var(--p-focus-ring-color, var(--p-primary-color, currentColor)); outline: none; box-shadow: var(--p-focus-ring-shadow, none); }
  .text-button:focus-visible, summary:focus-visible, .tick input:focus-visible { outline: var(--p-focus-ring-width, 2px) var(--p-focus-ring-style, solid) var(--p-focus-ring-color, var(--p-primary-color, currentColor)); outline-offset: var(--p-focus-ring-offset, 2px); }

  details > summary { padding: 4px 0; font-size: 13.5px; font-weight: 700; cursor: pointer; }
  details[open] > summary { margin-bottom: 6px; }
  .original > summary { color: var(--p-text-muted-color, currentColor); font-size: 12.5px; font-weight: 600; }

  .message { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding: 10px 0 12px; border-top: 1px solid var(--p-content-border-color, currentColor); }
  details.message { display: block; }
  details.message > .buttons { margin-top: 8px; }
  .message header, .message > summary { font-size: 13px; }
  .message header { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; }
  .message time { color: var(--p-text-muted-color, currentColor); font-size: 12px; font-weight: 400; }
  .message > summary time { margin-left: 10px; }
  .subject, .line { margin: 0; font-size: 13px; font-weight: 600; overflow-wrap: anywhere; }
  .line .label { display: inline-block; min-width: 58px; font-weight: 400; }
  .letter { margin: 0; font-size: 13.5px; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere; }
  .letter.cut { max-height: 12.8em; overflow: hidden; mask-image: linear-gradient(black 70%, transparent); }
  .reply { padding: 10px 0 12px 14px; border-top: 0; border-left: 3px solid var(--p-primary-color, currentColor); }
  .note { margin: 0; color: var(--p-text-muted-color, currentColor); font-size: 12px; }

  .fields { border: 1px solid var(--p-content-border-color, currentColor); border-radius: 10px; overflow: hidden; }
  .field { display: flex; justify-content: space-between; gap: 18px; padding: 10px 12px; border-bottom: 1px solid var(--p-content-border-color, currentColor); font-size: 13px; }
  .field:last-child { border-bottom: 0; }
  .label { color: var(--p-text-muted-color, currentColor); flex: none; }
  .value { font-weight: 600; text-align: right; white-space: pre-wrap; word-break: break-word; }
  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

  @media (max-width: 640px) {
    .field { flex-direction: column; gap: 4px; }
    .field .value { text-align: left; }
  }
`
