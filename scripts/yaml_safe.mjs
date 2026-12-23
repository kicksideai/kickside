// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Zero-dependency YAML loader (safe_load / safe_load_all) and dumper for repository tooling. */

export class YamlError extends Error {
  constructor(line, message) {
    super(`line ${line}: ${message}`)
    this.name = 'YamlError'
    this.line = line || 1
    this.problem = message
  }
}

function parsePlainScalar(raw) {
  if (raw === '' || raw === '~' || raw === 'null' || raw === 'Null' || raw === 'NULL') return null
  if (raw === 'true' || raw === 'True' || raw === 'TRUE') return true
  if (raw === 'false' || raw === 'False' || raw === 'FALSE') return false
  if (/^[-+]?(?:0|[1-9][0-9]*)$/.test(raw)) return Number.parseInt(raw, 10)
  if (/^[-+]?(?:[0-9]+\.[0-9]*|\.[0-9]+)(?:[eE][-+]?[0-9]+)?$/.test(raw)) return Number.parseFloat(raw)
  return raw
}

function stripInlineComment(s) {
  let quote = null
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (quote) {
      if (quote === '"' && ch === '\\') { i++; continue }
      if (quote === "'" && ch === "'" && s[i + 1] === "'") { i++; continue }
      if (ch === quote) quote = null
      continue
    }
    if (ch === '"' || ch === "'") { quote = ch; continue }
    if (ch === '#' && (i === 0 || s[i - 1] === ' ' || s[i - 1] === '\t')) {
      return s.slice(0, i).trimEnd()
    }
  }
  return s.trimEnd()
}

function findBlockMappingColon(s) {
  let quote = null
  let flowDepth = 0
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (quote) {
      if (quote === '"' && ch === '\\') { i++; continue }
      if (quote === "'" && ch === "'" && s[i + 1] === "'") { i++; continue }
      if (ch === quote) quote = null
      continue
    }
    if (ch === '"' || ch === "'") { quote = ch; continue }
    if (ch === '{' || ch === '[') { flowDepth++; continue }
    if (ch === '}' || ch === ']') { flowDepth = Math.max(0, flowDepth - 1); continue }
    if (ch === '#' && flowDepth === 0 && (i === 0 || s[i - 1] === ' ' || s[i - 1] === '\t')) return -1
    if (flowDepth === 0 && ch === ':' && (i + 1 === s.length || s[i + 1] === ' ' || s[i + 1] === '\t')) return i
  }
  return -1
}

function decodeDoubleQuoted(s) {
  let out = ''
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (ch === '\\' && i + 1 < s.length) {
      const next = s[++i]
      if (next === 'n') out += '\n'
      else if (next === 'r') out += '\r'
      else if (next === 't') out += '\t'
      else if (next === '\\') out += '\\'
      else if (next === '"') out += '"'
      else if (next === '/') out += '/'
      else if (next === '0') out += '\0'
      else if (next === 'b') out += '\b'
      else if (next === 'f') out += '\f'
      else if (next === ' ') out += ' '
      else if (next === 'x' && i + 2 < s.length) { out += String.fromCharCode(Number.parseInt(s.slice(i + 1, i + 3), 16)); i += 2 }
      else if (next === 'u' && i + 4 < s.length) { out += String.fromCharCode(Number.parseInt(s.slice(i + 1, i + 5), 16)); i += 4 }
      else if (next === 'U' && i + 8 < s.length) { out += String.fromCodePoint(Number.parseInt(s.slice(i + 1, i + 9), 16)); i += 8 }
      else if (next === '\n') { while (i + 1 < s.length && (s[i + 1] === ' ' || s[i + 1] === '\t')) i++ }
      else out += next
    } else {
      out += ch
    }
  }
  return out
}

function countNewlines(text, end = text.length) {
  let n = 0
  for (let i = 0; i < end; i++) if (text.charCodeAt(i) === 10) n++
  return n
}

function clonePlain(value) {
  if (Array.isArray(value)) return value.map(clonePlain)
  if (value && typeof value === 'object') {
    const out = {}
    for (const [k, v] of Object.entries(value)) out[k] = clonePlain(v)
    return out
  }
  return value
}

class Parser {
  constructor(text) {
    this.lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n')
    this.idx = 0
    this.anchors = new Map()
  }

  indentOf(line) {
    let i = 0
    while (i < line.length && line[i] === ' ') i++
    if (i < line.length && line[i] === '\t') {
      throw new YamlError(this.idx + 1, 'found tab indentation')
    }
    return i
  }

  isEmpty(line) {
    const t = line.trim()
    return t === '' || t.startsWith('#')
  }

  skipEmpty() {
    while (this.idx < this.lines.length && this.isEmpty(this.lines[this.idx])) this.idx++
  }

  parseAll() {
    const docs = []
    while (true) {
      this.skipEmpty()
      if (this.idx >= this.lines.length) break
      if (/^---\s*(?:#.*)?$/.test(this.lines[this.idx]) || /^---\s+/.test(this.lines[this.idx])) {
        const rest = this.lines[this.idx].slice(3).trim()
        if (rest && !rest.startsWith('#')) {
          this.lines[this.idx] = rest
        } else {
          this.idx++
        }
        this.anchors = new Map()
        this.skipEmpty()
        if (this.idx >= this.lines.length || /^---(?:\s|$)/.test(this.lines[this.idx]) || /^\.\.\.(?:\s|$)/.test(this.lines[this.idx])) {
          docs.push(null)
          if (this.idx < this.lines.length && /^\.\.\.(?:\s|$)/.test(this.lines[this.idx])) this.idx++
          continue
        }
      }
      if (/^\.\.\.(?:\s|$)/.test(this.lines[this.idx])) {
        this.idx++
        continue
      }
      this.anchors = new Map()
      const doc = this.parseBlock(this.indentOf(this.lines[this.idx]))
      docs.push(doc)
      this.skipEmpty()
      if (this.idx < this.lines.length) {
        const cur = this.lines[this.idx]
        if (/^\.\.\.(?:\s|$)/.test(cur)) {
          this.idx++
        } else if (!/^---(?:\s|$)/.test(cur)) {
          throw new YamlError(this.idx + 1, `unexpected content: ${cur.trim()}`)
        }
      }
    }
    return docs
  }

  stripMeta(text, lineNum) {
    let rest = text
    let anchor = null
    while (true) {
      const trimmed = rest.trimStart()
      if (trimmed.startsWith('&')) {
        const m = /^&([^\s,[\]{}]+)(?:\s+|$)/.exec(trimmed)
        if (!m) throw new YamlError(lineNum, 'invalid anchor')
        anchor = m[1]
        rest = trimmed.slice(m[0].length)
        continue
      }
      if (trimmed.startsWith('!')) {
        const m = /^!(?:<[^>]+>|[^\s,[\]{}]*)(?:\s+|$)/.exec(trimmed)
        if (!m) throw new YamlError(lineNum, 'invalid tag')
        rest = trimmed.slice(m[0].length)
        continue
      }
      break
    }
    return { anchor, rest }
  }

  parseBlock(minIndent) {
    this.skipEmpty()
    if (this.idx >= this.lines.length) return null
    const line = this.lines[this.idx]
    const indent = this.indentOf(line)
    if (indent < minIndent) return null
    const rest = line.slice(indent)
    if (/^---(?:\s|$)/.test(rest) || /^\.\.\.(?:\s|$)/.test(rest)) return null
    if (rest === '-' || rest.startsWith('- ')) return this.parseBlockSeq(indent)
    if (rest.startsWith('{') || rest.startsWith('[')) return this.parseInline(rest, this.idx + 1, indent)
    if (findBlockMappingColon(rest) >= 0) return this.parseBlockMap(indent)
    const meta = this.stripMeta(rest, this.idx + 1)
    if (meta.anchor || meta.rest !== rest) {
      const after = stripInlineComment(meta.rest).trim()
      let val
      if (after === '') {
        this.idx++
        this.skipEmpty()
        val = this.idx < this.lines.length && this.indentOf(this.lines[this.idx]) > indent
          ? this.parseBlock(this.indentOf(this.lines[this.idx]))
          : null
      } else if (after.startsWith('|') || after.startsWith('>')) {
        val = this.parseBlockScalar(meta.rest.trimStart(), indent, this.idx + 1)
      } else {
        val = this.parseInline(meta.rest.trimStart(), this.idx + 1, indent)
      }
      if (meta.anchor) this.anchors.set(meta.anchor, val)
      return val
    }
    if (rest.startsWith('|') || rest.startsWith('>')) return this.parseBlockScalar(rest, indent, this.idx + 1)
    return this.parseInline(rest, this.idx + 1, indent)
  }

  parseBlockScalar(headerRaw, parentIndent, startLine) {
    const header = stripInlineComment(headerRaw).trim()
    const m = /^([|>])([1-9])?([-+])?$/.exec(header)
    if (!m) throw new YamlError(startLine, `invalid block scalar header: ${header}`)
    const folded = m[1] === '>'
    const explicitIndent = m[2] ? Number.parseInt(m[2], 10) : null
    const chomp = m[3] || ''
    this.idx++
    const contentLines = []
    let blockIndent = explicitIndent !== null ? parentIndent + explicitIndent : null
    while (this.idx < this.lines.length) {
      const line = this.lines[this.idx]
      if (line.trim() === '') { contentLines.push(''); this.idx++; continue }
      let lead = 0
      while (lead < line.length && line[lead] === ' ') lead++
      if (blockIndent === null) {
        if (lead <= parentIndent) break
        blockIndent = lead
      } else if (lead < blockIndent) break
      contentLines.push(line.slice(blockIndent))
      this.idx++
    }
    let trailing = 0
    while (contentLines.length > 0 && contentLines[contentLines.length - 1] === '') {
      contentLines.pop()
      trailing++
    }
    let out
    if (!folded) {
      out = contentLines.join('\n')
    } else {
      out = ''
      for (let i = 0; i < contentLines.length; i++) {
        const cur = contentLines[i]
        const prev = i > 0 ? contentLines[i - 1] : null
        if (i === 0) out += cur
        else if (cur === '' || prev === '' || cur.startsWith(' ') || cur.startsWith('\t') || prev.startsWith(' ') || prev.startsWith('\t')) out += '\n' + cur
        else out += ' ' + cur
      }
    }
    if (chomp === '-') return out
    if (chomp === '+') return contentLines.length === 0 ? '\n'.repeat(trailing) : out + '\n'.repeat(trailing + 1)
    return contentLines.length === 0 ? '' : out + '\n'
  }

  parseMapKey(raw) {
    if (raw.startsWith('"') && raw.endsWith('"') && raw.length >= 2) return decodeDoubleQuoted(raw.slice(1, -1))
    if (raw.startsWith("'") && raw.endsWith("'") && raw.length >= 2) return raw.slice(1, -1).replaceAll("''", "'")
    const val = parsePlainScalar(raw)
    return val === null ? 'null' : String(val)
  }

  applyMerge(out, src, lineNum) {
    const sources = Array.isArray(src) ? src : [src]
    for (const item of sources) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        throw new YamlError(lineNum, "merge key '<<' needs a mapping")
      }
      for (const [k, v] of Object.entries(item)) {
        if (!Object.hasOwn(out, k)) out[k] = v
      }
    }
  }

  parseBlockMap(indent) {
    const out = {}
    const merges = []
    while (this.idx < this.lines.length) {
      this.skipEmpty()
      if (this.idx >= this.lines.length) break
      const line = this.lines[this.idx]
      const curIndent = this.indentOf(line)
      if (curIndent < indent) break
      if (curIndent > indent) throw new YamlError(this.idx + 1, 'mapping values are not allowed in this context')
      const rest = line.slice(curIndent)
      if (/^---(?:\s|$)/.test(rest) || /^\.\.\.(?:\s|$)/.test(rest) || rest === '-' || rest.startsWith('- ')) break
      const colon = findBlockMappingColon(rest)
      if (colon < 0) throw new YamlError(this.idx + 1, "could not find expected ':'")
      const keyLine = this.idx + 1
      const key = this.parseMapKey(rest.slice(0, colon).trim())
      const rawVal = rest.slice(colon + 1).trimStart()
      let val
      if (stripInlineComment(rawVal).trim() === '') {
        this.idx++
        this.skipEmpty()
        if (this.idx < this.lines.length) {
          const nextIndent = this.indentOf(this.lines[this.idx])
          const nextRest = this.lines[this.idx].slice(nextIndent)
          if (nextIndent > indent || (nextIndent === indent && (nextRest === '-' || nextRest.startsWith('- ')))) {
            val = this.parseBlock(nextIndent)
          } else {
            val = null
          }
        } else val = null
      } else {
        const meta = this.stripMeta(rawVal, keyLine)
        const after = stripInlineComment(meta.rest).trim()
        if (after === '') {
          this.idx++
          this.skipEmpty()
          if (this.idx < this.lines.length && this.indentOf(this.lines[this.idx]) > indent) {
            val = this.parseBlock(this.indentOf(this.lines[this.idx]))
          } else if (this.idx < this.lines.length && this.indentOf(this.lines[this.idx]) === indent) {
            const nr = this.lines[this.idx].slice(indent)
            val = nr === '-' || nr.startsWith('- ') ? this.parseBlockSeq(indent) : null
          } else val = null
        } else if (meta.rest.trimStart().startsWith('|') || meta.rest.trimStart().startsWith('>')) {
          val = this.parseBlockScalar(meta.rest.trimStart(), indent, keyLine)
        } else {
          val = this.parseInline(meta.rest.trimStart(), keyLine, indent)
        }
        if (meta.anchor) this.anchors.set(meta.anchor, val)
      }
      if (key === '<<') merges.push([val, keyLine])
      else out[key] = val
    }
    for (const [src, ml] of merges) this.applyMerge(out, src, ml)
    return out
  }

  parseBlockSeq(indent) {
    const out = []
    while (this.idx < this.lines.length) {
      this.skipEmpty()
      if (this.idx >= this.lines.length) break
      const line = this.lines[this.idx]
      const curIndent = this.indentOf(line)
      if (curIndent < indent) break
      if (curIndent > indent) throw new YamlError(this.idx + 1, 'unexpected indentation in sequence')
      const rest = line.slice(curIndent)
      if (!(rest === '-' || rest.startsWith('- '))) break
      const itemLine = this.idx + 1
      const afterDash = rest.length === 1 ? '' : rest.slice(2)
      const afterIndent = afterDash.length - afterDash.trimStart().length
      const content = afterDash.trimStart()
      const contentIndent = curIndent + 2 + afterIndent
      if (stripInlineComment(content).trim() === '') {
        this.idx++
        this.skipEmpty()
        out.push(this.idx < this.lines.length && this.indentOf(this.lines[this.idx]) > curIndent
          ? this.parseBlock(this.indentOf(this.lines[this.idx]))
          : null)
      } else {
        const meta = this.stripMeta(content, itemLine)
        const trimmed = meta.rest.trimStart()
        const trimmedIndent = contentIndent + (meta.rest.length - trimmed.length)
        let val
        if (stripInlineComment(trimmed).trim() === '') {
          this.idx++
          this.skipEmpty()
          val = this.idx < this.lines.length && this.indentOf(this.lines[this.idx]) > curIndent
            ? this.parseBlock(this.indentOf(this.lines[this.idx]))
            : null
        } else if (trimmed === '-' || trimmed.startsWith('- ')) {
          const saved = this.lines[this.idx]
          this.lines[this.idx] = ' '.repeat(trimmedIndent) + trimmed
          val = this.parseBlockSeq(trimmedIndent)
          if (this.idx === itemLine - 1) this.lines[this.idx] = saved
        } else if (findBlockMappingColon(trimmed) >= 0 && !trimmed.startsWith('{') && !trimmed.startsWith('[')) {
          const saved = this.lines[this.idx]
          this.lines[this.idx] = ' '.repeat(trimmedIndent) + trimmed
          val = this.parseBlockMap(trimmedIndent)
          if (this.idx === itemLine - 1) this.lines[this.idx] = saved
        } else if (trimmed.startsWith('|') || trimmed.startsWith('>')) {
          val = this.parseBlockScalar(trimmed, curIndent, itemLine)
        } else {
          val = this.parseInline(trimmed, itemLine, curIndent)
        }
        if (meta.anchor) this.anchors.set(meta.anchor, val)
        out.push(val)
      }
    }
    return out
  }

  parseInline(firstRest, startLine, parentIndent) {
    const stripped = firstRest.trimStart()
    if (stripped.startsWith('{') || stripped.startsWith('[')) return this.parseFlow(firstRest)
    if (stripped.startsWith('*')) {
      const noComment = stripInlineComment(stripped).trim()
      const m = /^\*([^\s,[\]{}]+)$/.exec(noComment)
      if (!m) throw new YamlError(startLine, `invalid alias: ${noComment}`)
      if (!this.anchors.has(m[1])) throw new YamlError(startLine, `undefined alias '${m[1]}'`)
      this.idx++
      return clonePlain(this.anchors.get(m[1]))
    }
    if (stripped.startsWith('"') || stripped.startsWith("'")) {
      return this.parseQuotedMultiline(stripped[0], stripped, startLine)
    }
    const parts = [stripInlineComment(stripped).trim()]
    this.idx++
    while (this.idx < this.lines.length) {
      const next = this.lines[this.idx]
      if (this.isEmpty(next)) {
        let peek = this.idx
        while (peek < this.lines.length && this.isEmpty(this.lines[peek])) peek++
        if (peek < this.lines.length && this.indentOf(this.lines[peek]) > parentIndent) {
          const pRest = this.lines[peek].slice(this.indentOf(this.lines[peek]))
          if (findBlockMappingColon(pRest) >= 0 || pRest === '-' || pRest.startsWith('- ')) break
          parts.push('')
          this.idx = peek
          continue
        }
        break
      }
      const nextIndent = this.indentOf(next)
      if (nextIndent <= parentIndent) break
      const nextRest = next.slice(nextIndent)
      if (findBlockMappingColon(nextRest) >= 0 || nextRest === '-' || nextRest.startsWith('- ') || /^---(?:\s|$)/.test(nextRest) || /^\.\.\.(?:\s|$)/.test(nextRest)) break
      parts.push(stripInlineComment(nextRest).trim())
      this.idx++
    }
    return parsePlainScalar(parts.join(' ').replace(/\s* \s*/g, ' ').trim())
  }

  parseQuotedMultiline(quote, startText, startLine) {
    let raw = ''
    let text = startText
    let i = 1
    let line = startLine
    while (true) {
      while (i < text.length) {
        const ch = text[i]
        if (quote === '"' && ch === '\\') {
          if (i + 1 < text.length) { raw += text.slice(i, i + 2); i += 2 }
          else { raw += '\n'; i++ }
          continue
        }
        if (quote === "'" && ch === "'" && text[i + 1] === "'") { raw += "''"; i += 2; continue }
        if (ch === quote) {
          const rest = stripInlineComment(text.slice(i + 1)).trim()
          if (rest !== '') throw new YamlError(line, `unexpected content after closing quote: ${rest}`)
          this.idx++
          return quote === '"' ? decodeDoubleQuoted(raw) : raw.replaceAll("''", "'")
        }
        raw += ch
        i++
      }
      this.idx++
      if (this.idx >= this.lines.length) throw new YamlError(startLine, 'unexpected end of stream in quoted scalar')
      line = this.idx + 1
      const next = this.lines[this.idx]
      if (next.trim() === '') { raw += '\n'; text = ''; i = 0 }
      else { raw += ' '; text = next.trimStart(); i = 0 }
    }
  }

  parseFlow(firstRest) {
    const startColOffset = this.lines[this.idx].length - firstRest.length
    const startIdx = this.idx
    const text = this.lines.slice(startIdx).join('\n')
    let pos = startColOffset
    const lineAt = p => startIdx + 1 + countNewlines(text, p)
    const skipWs = () => {
      while (pos < text.length) {
        const ch = text[pos]
        if (ch === ' ' || ch === '\t' || ch === '\n') { pos++; continue }
        if (ch === '#') { while (pos < text.length && text[pos] !== '\n') pos++; continue }
        break
      }
    }
    const parseQuoted = (quote) => {
      const sl = lineAt(pos)
      pos++
      let raw = ''
      while (pos < text.length) {
        const ch = text[pos]
        if (quote === '"' && ch === '\\') { raw += text.slice(pos, pos + 2); pos += 2; continue }
        if (quote === "'" && ch === "'" && text[pos + 1] === "'") { raw += "''"; pos += 2; continue }
        if (ch === quote) { pos++; return quote === '"' ? decodeDoubleQuoted(raw) : raw.replaceAll("''", "'") }
        raw += ch
        pos++
      }
      throw new YamlError(sl, 'unexpected end of stream in quoted scalar')
    }
    const parsePlain = () => {
      const s = pos
      while (pos < text.length) {
        const ch = text[pos]
        if (ch === ',' || ch === ']' || ch === '}' || ch === '\n') break
        if (ch === '#' && pos > s && (text[pos - 1] === ' ' || text[pos - 1] === '\t')) break
        if (ch === ':' && (pos + 1 >= text.length || /[\s,[\]{}]/.test(text[pos + 1]))) break
        pos++
      }
      return parsePlainScalar(text.slice(s, pos).trim())
    }
    const parseVal = () => {
      skipWs()
      if (pos >= text.length) throw new YamlError(lineAt(pos), 'expected flow node')
      let anchor = null
      while (text[pos] === '&' || text[pos] === '!') {
        const isAnchor = text[pos] === '&'
        pos++
        const s = pos
        while (pos < text.length && !/[\s,[\]{}]/.test(text[pos])) pos++
        if (isAnchor) anchor = text.slice(s, pos)
        skipWs()
      }
      let val
      const ch = text[pos]
      if (ch === '{') val = parseMap()
      else if (ch === '[') val = parseSeq()
      else if (ch === '"' || ch === "'") val = parseQuoted(ch)
      else if (ch === '*') {
        pos++
        const s = pos
        while (pos < text.length && !/[\s,[\]{}:]/.test(text[pos])) pos++
        const alias = text.slice(s, pos)
        if (!this.anchors.has(alias)) throw new YamlError(lineAt(pos), `undefined alias '${alias}'`)
        val = clonePlain(this.anchors.get(alias))
      } else val = parsePlain()
      if (anchor) this.anchors.set(anchor, val)
      return val
    }
    const parseSeq = () => {
      const list = []
      pos++
      skipWs()
      if (pos < text.length && text[pos] === ']') { pos++; return list }
      while (true) {
        skipWs()
        if (pos >= text.length) throw new YamlError(lineAt(pos), "expected ',' or ']'")
        if (text[pos] === ']') { pos++; return list }
        list.push(parseVal())
        skipWs()
        if (pos >= text.length) throw new YamlError(lineAt(pos), "expected ',' or ']'")
        if (text[pos] === ',') { pos++; continue }
        if (text[pos] === ']') { pos++; return list }
        throw new YamlError(lineAt(pos), `expected ',' or ']', got '${text[pos]}'`)
      }
    }
    const parseMap = () => {
      const map = {}
      const merges = []
      pos++
      skipWs()
      if (pos < text.length && text[pos] === '}') { pos++; return map }
      while (true) {
        skipWs()
        if (pos >= text.length) throw new YamlError(lineAt(pos), "expected ',' or '}'")
        if (text[pos] === '}') {
          pos++
          for (const [src, ml] of merges) this.applyMerge(map, src, ml)
          return map
        }
        const kl = lineAt(pos)
        const key = (text[pos] === '"' || text[pos] === "'") ? parseQuoted(text[pos]) : parsePlain()
        skipWs()
        let val = null
        if (pos < text.length && text[pos] === ':') {
          pos++
          skipWs()
          if (pos < text.length && text[pos] !== ',' && text[pos] !== '}') val = parseVal()
        } else if (pos >= text.length || (text[pos] !== ',' && text[pos] !== '}')) {
          throw new YamlError(lineAt(pos), "expected ':', ',' or '}'")
        }
        if (key === '<<') merges.push([val, kl])
        else map[key === null ? 'null' : String(key)] = val
        skipWs()
        if (pos >= text.length) throw new YamlError(lineAt(pos), "expected ',' or '}'")
        if (text[pos] === ',') { pos++; continue }
        if (text[pos] === '}') {
          pos++
          for (const [src, ml] of merges) this.applyMerge(map, src, ml)
          return map
        }
        throw new YamlError(lineAt(pos), `expected ',' or '}', got '${text[pos]}'`)
      }
    }
    const result = parseVal()
    const lineEnd = text.indexOf('\n', pos)
    const tail = stripInlineComment(text.slice(pos, lineEnd < 0 ? text.length : lineEnd)).trim()
    if (tail !== '') throw new YamlError(lineAt(pos), `unexpected trailing content: ${tail}`)
    this.idx = startIdx + countNewlines(text, pos) + 1
    return result
  }
}

export function loadAll(text) {
  return new Parser(text).parseAll()
}

export function load(text) {
  const docs = loadAll(text)
  if (docs.length === 0) return null
  if (docs.length > 1) throw new YamlError(1, 'expected a single document in the stream')
  return docs[0]
}

function formatScalar(value) {
  if (value === null || value === undefined) return 'null'
  if (typeof value === 'boolean' || typeof value === 'number') return String(value)
  const s = String(value)
  if (
    s === '' ||
    /^[ \t]|[ \t]$/.test(s) ||
    /^(?:null|Null|NULL|~|true|True|TRUE|false|False|FALSE)$/.test(s) ||
    /^[-+]?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/.test(s) ||
    /[\n\r:{}[\],&*#?|\-<>=!%@`'"\\]/.test(s)
  ) {
    return JSON.stringify(s)
  }
  return s
}

function formatKey(key) {
  return /^[A-Za-z0-9_.-]+$/.test(key) && !/^(?:true|false|null|yes|no)$/i.test(key)
    ? key
    : JSON.stringify(key)
}

function dumpValue(value, indent) {
  const pad = ' '.repeat(indent)
  if (Array.isArray(value)) {
    if (value.length === 0) return '[]'
    return value.map(item => {
      if (item && typeof item === 'object' && !Array.isArray(item) && Object.keys(item).length > 0) {
        const lines = dumpValue(item, indent + 2).split('\n')
        return `${pad}- ${lines[0].trimStart()}` + (lines.length > 1 ? '\n' + lines.slice(1).join('\n') : '')
      }
      if (Array.isArray(item) && item.length > 0) {
        return `${pad}-\n${dumpValue(item, indent + 2)}`
      }
      return `${pad}- ${formatScalar(item)}`
    }).join('\n')
  }
  if (value && typeof value === 'object') {
    const entries = Object.entries(value)
    if (entries.length === 0) return '{}'
    return entries.map(([k, v]) => {
      const fk = formatKey(k)
      if (v && typeof v === 'object') {
        if ((Array.isArray(v) && v.length === 0) || (!Array.isArray(v) && Object.keys(v).length === 0)) {
          return `${pad}${fk}: ${Array.isArray(v) ? '[]' : '{}'}`
        }
        return `${pad}${fk}:\n${dumpValue(v, indent + 2)}`
      }
      return `${pad}${fk}: ${formatScalar(v)}`
    }).join('\n')
  }
  return `${pad}${formatScalar(value)}`
}

export function dump(value) {
  return dumpValue(value, 0) + '\n'
}
