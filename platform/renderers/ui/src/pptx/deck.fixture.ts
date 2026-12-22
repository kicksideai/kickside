// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import * as XLSX from 'xlsx'

const NS = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart"'
const REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
const PIXEL = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='

const escapeXml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const relationships = (items: Array<[id: string, type: string, target: string]>) =>
  `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${items.map(([id, type, target]) => `<Relationship Id="${id}" Type="${REL}/${type}" Target="${target}"/>`).join('')}</Relationships>`
const frame = (tag: 'a' | 'p', x: number, y: number, cx: number, cy: number) =>
  `<${tag}:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></${tag}:xfrm>`
const paragraph = (text: string) => `<a:p><a:r><a:rPr sz="2000" b="1"><a:solidFill><a:schemeClr val="accent1"/></a:solidFill><a:latin typeface="Calibri"/></a:rPr><a:t>${escapeXml(text)}</a:t></a:r></a:p>`
const cell = (text: string) => `<a:tc><a:txBody><a:bodyPr/>${paragraph(text)}</a:txBody><a:tcPr><a:solidFill><a:srgbClr val="EEF2FF"/></a:solidFill></a:tcPr></a:tc>`

const plainCell = (text: string) => `<a:tc><a:txBody><a:bodyPr/><a:p><a:r><a:t>${escapeXml(text)}</a:t></a:r></a:p></a:txBody><a:tcPr/></a:tc>`

/** A one-slide .pptx with text, a list, a table, a bar chart, a picture, an arrow and theme colours. */
export function buildDeck(): ArrayBuffer {
  const slide = `<p:sld ${NS}><p:cSld><p:bg><p:bgPr><a:solidFill><a:schemeClr val="lt1"/></a:solidFill></p:bgPr></p:bg><p:spTree>
    <p:sp><p:nvSpPr><p:cNvPr id="2" name="Title"/><p:nvPr/></p:nvSpPr><p:spPr>${frame('a', 457200, 200000, 8000000, 700000)}</p:spPr><p:txBody><a:bodyPr anchor="ctr"/>${paragraph('Quarterly plan')}</p:txBody></p:sp>
    <p:sp><p:nvSpPr><p:cNvPr id="3" name="List"/><p:nvPr/></p:nvSpPr><p:spPr>${frame('a', 457200, 1000000, 3000000, 900000)}</p:spPr><p:txBody><a:bodyPr/>
      <a:p><a:pPr><a:buAutoNum type="arabicPeriod"/></a:pPr><a:r><a:t>First step</a:t></a:r></a:p>
      <a:p><a:pPr lvl="1"><a:buChar char="-"/></a:pPr><a:r><a:t>Second step</a:t></a:r></a:p></p:txBody></p:sp>
    <p:cxnSp><p:nvCxnSpPr><p:cNvPr id="4" name="Arrow"/><p:nvPr/></p:nvCxnSpPr><p:spPr>${frame('a', 457200, 2100000, 2000000, 300000)}<a:prstGeom prst="straightConnector1"/><a:ln w="19050"><a:solidFill><a:schemeClr val="accent2"/></a:solidFill><a:tailEnd type="triangle"/></a:ln></p:spPr></p:cxnSp>
    <p:pic><p:nvPicPr><p:cNvPr id="5" name="Picture"/><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="rId2"/></p:blipFill><p:spPr>${frame('a', 457200, 2600000, 900000, 900000)}</p:spPr></p:pic>
    <p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="6" name="Table"/><p:nvPr/></p:nvGraphicFramePr>${frame('p', 457200, 3700000, 3600000, 900000)}<a:graphic><a:graphicData><a:tbl><a:tblPr firstRow="1"/><a:tblGrid><a:gridCol w="1800000"/><a:gridCol w="1800000"/></a:tblGrid><a:tr h="450000">${cell('Region')}${cell('Total')}</a:tr><a:tr h="450000">${cell('North')}${plainCell('42')}</a:tr></a:tbl></a:graphicData></a:graphic></p:graphicFrame>
    <p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="7" name="Chart"/><p:nvPr/></p:nvGraphicFramePr>${frame('p', 4400000, 1000000, 4200000, 3600000)}<a:graphic><a:graphicData><c:chart r:id="rId3"/></a:graphicData></a:graphic></p:graphicFrame>
  </p:spTree></p:cSld></p:sld>`
  const points = (values: string[]) => values.map((value, index) => `<c:pt idx="${index}"><c:v>${value}</c:v></c:pt>`).join('')
  const chart = `<c:chartSpace ${NS}><c:chart><c:title><c:tx><c:rich><a:p><a:r><a:t>Sales</a:t></a:r></a:p></c:rich></c:tx></c:title><c:plotArea><c:barChart><c:barDir val="col"/><c:ser><c:tx><c:strRef><c:strCache><c:pt idx="0"><c:v>North</c:v></c:pt></c:strCache></c:strRef></c:tx><c:spPr><a:solidFill><a:srgbClr val="4E79A7"/></a:solidFill></c:spPr><c:cat><c:strRef><c:strCache>${points(['Q1', 'Q2'])}</c:strCache></c:strRef></c:cat><c:val><c:numRef><c:numCache>${points(['12', '30'])}</c:numCache></c:numRef></c:val></c:ser></c:barChart></c:plotArea><c:legend/></c:chart></c:chartSpace>`
  const theme = `<a:theme ${NS}><a:themeElements><a:clrScheme name="Deck">${Object.entries({ dk1: '1F2937', lt1: 'FFFFFF', accent1: '2F5597', accent2: 'C55A11' }).map(([name, color]) => `<a:${name}><a:srgbClr val="${color}"/></a:${name}>`).join('')}</a:clrScheme></a:themeElements></a:theme>`

  const parts: Record<string, string> = {
    'ppt/presentation.xml': `<p:presentation ${NS}><p:sldIdLst><p:sldId id="256" r:id="rId1"/></p:sldIdLst><p:sldSz cx="9144000" cy="5143500"/></p:presentation>`,
    'ppt/_rels/presentation.xml.rels': relationships([['rId1', 'slide', 'slides/slide1.xml']]),
    'ppt/theme/theme1.xml': theme,
    'ppt/slides/slide1.xml': slide,
    'ppt/slides/_rels/slide1.xml.rels': relationships([['rId2', 'image', '../media/image1.png'], ['rId3', 'chart', '../charts/chart1.xml']]),
    'ppt/charts/chart1.xml': chart,
  }
  const zip = XLSX.CFB.utils.cfb_new()
  for (const [path, xml] of Object.entries(parts)) {
    XLSX.CFB.utils.cfb_add(zip, `/${path}`, new TextEncoder().encode(`<?xml version="1.0" encoding="UTF-8"?>${xml}`))
  }
  XLSX.CFB.utils.cfb_add(zip, '/ppt/media/image1.png', Uint8Array.from(atob(PIXEL), character => character.charCodeAt(0)))
  return Uint8Array.from(XLSX.CFB.write(zip, { fileType: 'zip', type: 'array' }) as ArrayLike<number>).buffer
}
