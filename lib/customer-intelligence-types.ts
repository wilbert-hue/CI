export type CustomerIntelligenceRow = (string | number | null | undefined)[]

export interface HeaderBandCell {
  text: string
  colspan: number
  rowspan: number
}

export interface HeaderBandRow {
  cells: HeaderBandCell[]
}

export interface CustomerIntelligenceTable {
  id: string
  label: string
  description: string
  columns: string[]
  rows: CustomerIntelligenceRow[]
  headerBands?: HeaderBandRow[]
  leafBands?: string[]
}
