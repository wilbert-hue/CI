/**
 * Reads Demo Customer Intelligence Database Excel and writes lib/customer-intelligence-tables.json
 * Includes merged multi-row headers (rows 5–7) + leaf column band keys for styling.
 * Run: node scripts/export-customer-intelligence.mjs
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import XLSX from 'xlsx'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const excelPath = path.join(
  root,
  'Demo Customer Intelligence Database_Industrial Rubber Compound Users_CMI.xlsx'
)
const outPath = path.join(root, 'lib', 'customer-intelligence-tables.json')

const HEADER_EXCEL_START = 5
const HEADER_ROW_COUNT = 3

function cleanStr(v) {
  if (v === null || v === undefined) return ''
  return String(v)
    .replace(/\r?\n/g, ' ')
    .replace(/\uFFFD/g, '–')
    .trim()
}

function cell(ws, excelRow1Based, excelCol1Based) {
  const addr = XLSX.utils.encode_cell({ r: excelRow1Based - 1, c: excelCol1Based - 1 })
  const z = ws[addr]
  if (!z || z.v === undefined || z.v === null) return null
  return z.v
}

function mergeContaining(merges, sheetRow0, col0) {
  for (const m of merges) {
    if (
      sheetRow0 >= m.s.r &&
      sheetRow0 <= m.e.r &&
      col0 >= m.s.c &&
      col0 <= m.e.c
    ) {
      return m
    }
  }
  return null
}

/** Top-row band key per leaf column (matches Excel row 5 segments). */
function assignLeafBands(ws, merges, numCols) {
  const sheetRow = HEADER_EXCEL_START - 1
  const bands = []
  let col = 0
  while (col < numCols) {
    const m = mergeContaining(merges, sheetRow, col)
    const isOrigin = !m || (m.s.r === sheetRow && m.s.c === col)
    if (m && !isOrigin) {
      col += 1
      continue
    }
    const colspan = m && isOrigin ? Math.min(m.e.c - m.s.c + 1, numCols - col) : 1
    const raw = cell(ws, sheetRow + 1, col + 1)
    const text = cleanStr(raw || '')
    const key = bandKeyFromText(text)
    for (let k = 0; k < colspan; k++) bands.push(key)
    col += colspan
  }
  return bands
}

function bandKeyFromText(t) {
  const x = t.toLowerCase()
  if (x.includes('s.no')) return 'index'
  if (x.includes('company & facility')) return 'company'
  if (x.includes('decision-maker')) return 'contact'
  if (x.includes('product requirement')) return 'product'
  if (x.includes('compound requirement')) return 'compound'
  if (x.includes('buying')) return 'buying'
  if (x.includes('customer size')) return 'size'
  if (x.includes('lead scoring')) return 'lead'
  return 'default'
}

function buildHeaderBandRows(ws, merges, numCols) {
  const baseR = HEADER_EXCEL_START - 1
  const depth = HEADER_ROW_COUNT
  const occupied = Array.from({ length: depth }, () => Array(numCols).fill(false))
  const rows = []

  for (let hr = 0; hr < depth; hr++) {
    const sheetRow = baseR + hr
    const cells = []
    let col = 0
    while (col < numCols) {
      if (occupied[hr][col]) {
        col += 1
        continue
      }

      const m = mergeContaining(merges, sheetRow, col)
      const isOrigin = !m || (m.s.r === sheetRow && m.s.c === col)
      if (m && !isOrigin) {
        col += 1
        continue
      }

      let rowspan = 1
      let colspan = 1
      if (m && isOrigin) {
        colspan = Math.min(m.e.c - m.s.c + 1, numCols - col)
        const mergeRowspan = m.e.r - m.s.r + 1
        const roomBelow = depth - hr
        rowspan = Math.min(mergeRowspan, roomBelow)
      }

      const val = cell(ws, sheetRow + 1, col + 1)
      const text = cleanStr(val || '')

      cells.push({ text, colspan, rowspan })

      for (let dr = 0; dr < rowspan; dr++) {
        for (let dc = 0; dc < colspan; dc++) {
          const r = hr + dr
          const c = col + dc
          if (r < depth && c < numCols) occupied[r][c] = true
        }
      }
      col += colspan
    }

    const sum = cells.reduce((a, c) => a + c.colspan, 0)
    if (sum !== numCols && hr === 0) {
      // Row 0 must span all logical columns (no hanging rowspan above yet).
      console.warn(`Header row 0 colspan sum ${sum} != ${numCols}`)
    }
    rows.push({ cells })
  }

  return rows
}

function buildHeaders(ws, maxCol) {
  const headers = []
  for (let c = 1; c <= maxCol; c++) {
    let h
    if (c === 1) {
      const r5 = cell(ws, 5, 1)
      h = r5 != null && String(r5).trim() !== '' ? cleanStr(r5) : 'S.No.'
    } else {
      const r7 = cell(ws, 7, c)
      const r6 = cell(ws, 6, c)
      const raw = r7 != null && String(r7).trim() !== '' ? r7 : r6
      h = raw != null && String(raw).trim() !== '' ? cleanStr(raw) : ''
    }
    headers.push(h)
  }
  return headers
}

function trimColumns(headers, rows) {
  let last = -1
  for (let c = 0; c < headers.length; c++) {
    const hdr = headers[c]
    const hdrMeaningful = hdr !== '' && !/^Column \d+$/i.test(hdr)
    let dataHit = false
    for (const row of rows) {
      const v = row[c]
      if (v !== null && v !== undefined && String(v).trim() !== '') {
        dataHit = true
        break
      }
    }
    if (hdrMeaningful || dataHit) last = c
  }
  if (last < 0) return { headers: [], rows: [] }
  const h = headers.slice(0, last + 1)
  const r = rows.map((row) => row.slice(0, last + 1))
  return { headers: h, rows: r }
}

/** Drop trailing Excel phantom cols (empty / "Column N") with no data — fixes misaligned rowspan headers. */
function stripTrailingGhostColumns(fixed) {
  let { headers, rows } = fixed
  while (headers.length > 0) {
    const i = headers.length - 1
    const h = headers[i]
    const ghost = h === '' || /^Column \d+$/i.test(h)
    if (!ghost) break
    const hasData = rows.some(
      (row) =>
        row[i] !== null &&
        row[i] !== undefined &&
        String(row[i]).trim() !== '' &&
        String(row[i]).trim().toLowerCase() !== 'xx'
    )
    if (hasData) break
    headers = headers.slice(0, -1)
    rows = rows.map((row) => row.slice(0, -1))
  }
  return { headers, rows }
}

function extractTable(wb, sheetName, label) {
  const ws = wb.Sheets[sheetName]
  if (!ws || !ws['!ref']) throw new Error(`Missing sheet or range: ${sheetName}`)
  const range = XLSX.utils.decode_range(ws['!ref'])
  const maxCol = range.e.c + 1
  const merges = ws['!merges'] || []

  const description = cleanStr(cell(ws, 1, 1))
  let headers = buildHeaders(ws, maxCol)

  const rows = []
  for (let r = 8; r <= range.e.r + 1; r++) {
    const row = []
    let empty = true
    for (let c = 1; c <= maxCol; c++) {
      const v = cell(ws, r, c)
      row.push(v)
      if (v !== null && v !== undefined && String(v).trim() !== '') empty = false
    }
    if (!empty) rows.push(row)
  }

  const fixedRaw = trimColumns(headers, rows)
  const fixed = stripTrailingGhostColumns(fixedRaw)

  for (let c = 0; c < fixed.headers.length; c++) {
    if (!fixed.headers[c]) fixed.headers[c] = `Column ${c + 1}`
  }

  const n = fixed.headers.length
  const headerBands = buildHeaderBandRows(ws, merges, n)
  const leafBands = assignLeafBands(ws, merges, n)

  return {
    id: sheetName.toLowerCase().replace(/\s+/g, '-'),
    label,
    description,
    columns: fixed.headers,
    headerBands,
    leafBands,
    rows: fixed.rows,
  }
}

const wb = XLSX.readFile(excelPath, { cellDates: true, raw: false })

const payload = {
  sourceFile:
    'Demo Customer Intelligence Database_Industrial Rubber Compound Users_CMI.xlsx',
  exportedAt: new Date().toISOString(),
  tables: [
    extractTable(wb, 'Preposition 1', 'Preposition 1 — Company & segment mapping'),
    extractTable(wb, 'Preposition 2', 'Preposition 2 — Contacts'),
    extractTable(wb, 'Preposition 3', 'Preposition 3 — Requirements & lead scoring'),
  ],
}

fs.mkdirSync(path.dirname(outPath), { recursive: true })
fs.writeFileSync(outPath, JSON.stringify(payload, null, 2), 'utf8')
console.log('Wrote', outPath)
