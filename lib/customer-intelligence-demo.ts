import type { CustomerIntelligenceRow, CustomerIntelligenceTable } from '@/lib/customer-intelligence-types'

const COMPANY_NAMES = [
  'Continental ContiTech AG',
  'Freudenberg Sealing Technologies',
  'Trelleborg Industrial Solutions',
  'Parker Hannifin — Engineered Materials',
  'Sumitomo Riko Company Limited',
  'NOK Corporation',
  'Hutchinson Industrial Rubber',
  'Dana Incorporated — Thermal Products',
  'Gates Corporation',
  'Saint-Gobain Performance Plastics',
  'Zhong Ding Group',
  'Zhuzhou Times New Material Tech',
  'Air Liquide Advanced Materials',
  'ZF Friedrichshafen — Aftermarket',
  'Bridgestone Engineered Products',
  'Minor Rubber Company',
  'ERP Rubber Compounding LLC',
  'James Dawson Enterprises Ltd',
  'Precision Associates Incorporated',
  'APM Automotive Profiles',
  'Cooper Standard Automotive',
  'Lear Corporation — Seating',
  'Magna International — Exteriors',
  'Valeo Thermal Systems',
  'Schaeffler Technologies — Industrial',
  'SKF USA — Seals',
  'Ericsson Antenna Systems',
  'ABB Installation Products',
  'Siemens Mobility — Rolling Stock',
  'Bosch Rexroth — Mobile Hydraulics',
  'Voith Turbo — Transmission',
  'ITT Cannon — Industrial',
  'Danfoss Power Solutions',
  'Alstom Transport — Bogie Systems',
  'Wabtec Faiveley Transport',
]

const HQ = [
  'Hanover, Germany',
  'Weinheim, Germany',
  'Trelleborg, Sweden',
  'Cleveland, OH, USA',
  'Komaki, Japan',
  'Tokyo, Japan',
  'Paris, France',
  'Maumee, OH, USA',
  'Denver, CO, USA',
  'Courbevoie, France',
  'Nantong, China',
  'Zhuzhou, China',
  'Paris, France',
  'Friedrichshafen, Germany',
  'Tokyo, Japan',
  'Bloomfield, NJ, USA',
  'Akron, OH, USA',
  'Castleford, UK',
  'Minneapolis, MN, USA',
  'Barcelona, Spain',
  'Novi, MI, USA',
  'Southfield, MI, USA',
  'Newmarket, Canada',
  'Creteil, France',
  'Herzogenaurach, Germany',
  'Gothenburg, Sweden',
  'Stockholm, Sweden',
  'Zurich, Switzerland',
  'Erlangen, Germany',
  'Stuttgart, Germany',
  'Heidenheim, Germany',
  'Santa Ana, CA, USA',
  'Nordborg, Denmark',
  'Saint-Ouen, France',
  'Wilmerding, PA, USA',
]

const CUSTOMER_TYPES = [
  'Tier-1 Supplier',
  'Rubber Product Manufacturer',
  'OEM',
  'Tier-1 Supplier',
  'Rubber Compound Converter',
  'Industrial Distributor / Converter',
  'OEM',
  'Tier-1 Supplier',
]

const SEGMENTS = [
  'Automotive',
  'Construction',
  'Electrical & Electronics',
  'Industrial Machinery',
  'Aerospace & Defense',
  'Healthcare Devices',
  'Energy & Utilities',
  'Rail & Mass Transit',
]

const SUB_SEGMENTS = [
  'Seals & Gaskets',
  'Hoses & Tubes',
  'Molded Rubber Parts',
  'Extruded Profiles',
  'Anti-vibration mounts',
  'Cable sealing systems',
  'Pump diaphragms',
  'Rail dampers',
]

const APPLICATIONS = [
  'Sealing',
  'Insulation',
  'Vibration control',
  'Fluid conveyance',
  'EMI shielding gaskets',
  'Thermal management',
  'Wear pads',
  'Noise damping',
]

const FIRST_NAMES = [
  'Anika',
  'Rajesh',
  'Sophie',
  'Marcus',
  'Yuki',
  'Elena',
  'James',
  'Priya',
  'Thomas',
  'Laura',
  'Kenji',
  'Fatima',
  'David',
  'Chiara',
  'Olivier',
  'Michael',
  'Sarah',
  'Henrik',
  'Anna',
  'Paul',
  'Jennifer',
  'Diego',
  'Wei',
  'Robert',
  'Lisa',
  'Jonas',
  'Maria',
  'Andrew',
  'Helena',
  'Victor',
]

const LAST_NAMES = [
  'Müller',
  'Schmidt',
  'Patel',
  'Bernard',
  'Tanaka',
  'Rossi',
  'OConnor',
  'Kumar',
  'Andersson',
  'Petrov',
  'Yamamoto',
  'Al-Farsi',
  'Nguyen',
  'Costa',
  'Duarte',
  'Chen',
  'Martinez',
  'Lindqvist',
  'Novak',
  'Fischer',
  'Brown',
  'Romero',
  'Zhang',
  'Taylor',
  'Novak',
  'Johansson',
  'Silva',
  'Murphy',
  'Katz',
  'Ionescu',
]

const DESIGNATIONS = [
  'Chief Procurement Officer',
  'Director of Strategic Sourcing',
  'Materials Engineering Manager',
  'VP Supply Chain',
  'Senior Buyer — Polymers',
  'Head of Compound Development',
  'Plant Manager — Mixing',
  'Technical Purchasing Lead',
]

const PRODUCTS = [
  'Custom EPDM profiles + masterbatch',
  'Silicone LSR compounds & molded seals',
  'NBR fuel-resistant hoses',
  'HNBR high-pressure seals',
  'FKM fluoroelastomer sheets',
  'Natural rubber anti-vibration pads',
  'CR cable jacket compounds',
]

const PROCESSES = [
  'Extrusion-based profiles',
  'Injection molding LSR',
  'Compression molding',
  'Calendered sheet goods',
  'Continuous vulcanization line',
]

const ELASTOFIRM_FITS = [
  'Rubber Compounding — high-fill EPDM',
  'Silicone Compounding — FDA grades',
  'LSR twin-shot molding support',
  'Low-VOC automotive compounds',
]

const COMPOUNDS = ['EPDM', 'NBR', 'FKM', 'Silicone VMQ', 'HNBR', 'CR', 'IIR']

const TECH_SPECS = [
  'Heat resistance — continuous 150 °C',
  'Oil resistance — ASTM D471 Class B',
  'Weather & ozone — EN 60811',
  'Low compression set (<15%)',
  'Flame retardance UL94 V-0',
]

const BUYING_MODELS = [
  'Long-term contract (annual)',
  'Direct purchase — spot + forecast',
  'Distributor-led — regional stocking',
  'Dual sourcing — competitive tender',
]

const SUPPLIER_STATES = ['Known incumbent', 'To be verified', 'Unknown — greenfield']

const VOLUMES = ['Medium (~120 t/yr)', 'Low (~35 t/yr)', 'High (~420 t/yr)', 'Medium (~90 t/yr)']

const VALUES = ['EUR 1.8–2.4M / yr', 'USD 0.6–0.9M / yr', 'EUR 4.2–5.8M / yr', 'USD 2.1–3.0M / yr']

const PRIORITIES = [
  'Tier 1 — validated 2026-Q1 — CRM',
  'Tier 2 — LinkedIn verified — Feb 2026',
  'Tier 3 — desk research — pending call',
]

function at<T>(arr: T[], i: number): T {
  return arr[i % arr.length]
}

function slug(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48)
}

function emailFor(i: number): string {
  const fn = slug(at(FIRST_NAMES, i))
  const ln = slug(at(LAST_NAMES, i + 3))
  return `${fn}.${ln}.${i + 1}@demo-industrial.io`
}

function linkedInFor(i: number): string {
  return `https://linkedin.com/in/${slug(at(FIRST_NAMES, i))}-${slug(at(LAST_NAMES, i))}-${i + 1}`
}

function phoneFor(i: number): string {
  const base = 12025550000 + i * 137
  const s = String(base)
  return `+1 (${s.slice(2, 5)}) ${s.slice(5, 8)}-${s.slice(8)}`
}

function normHeader(h: string): string {
  return h.toLowerCase().replace(/\s+/g, ' ').trim()
}

function valueForHeader(header: string, rowIndex: number): string | number {
  const h = normHeader(header)

  if (h.includes('s.no') || h === 's.no.') return rowIndex + 1
  if (h.includes('company name')) return COMPANY_NAMES[rowIndex % COMPANY_NAMES.length]
  if (h.includes('year of establishment')) return String(1978 + (rowIndex * 11) % 42)
  if (h.includes('headquarters')) return HQ[rowIndex % HQ.length]
  if (h.includes('customer type')) return at(CUSTOMER_TYPES, rowIndex)
  if (h.includes('customer segment')) return at(SEGMENTS, rowIndex + 1)
  if (h.includes('sub-segment')) return at(SUB_SEGMENTS, rowIndex + 2)
  if (h.includes('application area')) return at(APPLICATIONS, rowIndex + 3)
  if (h === 'name' || h.startsWith('name ')) return `${at(FIRST_NAMES, rowIndex)} ${at(LAST_NAMES, rowIndex)}`
  if (h.includes('designation')) return at(DESIGNATIONS, rowIndex)
  if (h.includes('email')) return emailFor(rowIndex)
  if (h.includes('phone') || h.includes('mobile')) return phoneFor(rowIndex)
  if (h.includes('linkedin')) return linkedInFor(rowIndex)
  if (h.includes('required rubber product')) return at(PRODUCTS, rowIndex)
  if (h.includes('process product required')) return at(PROCESSES, rowIndex)
  if (h.includes('elastofirm product fit')) return at(ELASTOFIRM_FITS, rowIndex)
  if (h.includes('rubber compound required')) return at(COMPOUNDS, rowIndex)
  if (h.includes('technical requirement')) return at(TECH_SPECS, rowIndex)
  if (h.includes('buying model')) return at(BUYING_MODELS, rowIndex)
  if (h.includes('existing supplier') || h.includes('competitor supplier')) return at(SUPPLIER_STATES, rowIndex)
  if (h.includes('customer size')) return at(['Large', 'Medium', 'Small', 'Large'], rowIndex)
  if (h.includes('purchase volume')) return at(VOLUMES, rowIndex)
  if (h.includes('purchase value')) return at(VALUES, rowIndex)
  if (h.includes('potential score') || h.includes('score')) return ((rowIndex % 5) + 1) as unknown as number
  if (h.includes('priority level') || h.includes('remarks')) return at(PRIORITIES, rowIndex)
  if (
    h.includes('notes') ||
    h.includes('validation trail') ||
    h.includes('column 26') ||
    h.includes('internal notes')
  )
    return `Validated via LinkedIn + registry match (${2026 - (rowIndex % 3)} archive)`

  return '—'
}

export function enrichWithDemoData(tables: CustomerIntelligenceTable[]): CustomerIntelligenceTable[] {
  return tables.map((table) => {
    const columns = table.columns.map((c) => {
      if (c === 'Column 26') return 'Notes / validation trail'
      return c
    })

    const n = Math.max(table.rows.length, 12)
    const rows: CustomerIntelligenceRow[] = []
    for (let i = 0; i < n; i++) {
      rows.push(columns.map((col) => valueForHeader(col, i)))
    }

    let leafBands = table.leafBands
    if (!leafBands || leafBands.length !== columns.length) {
      leafBands = columns.map(() => 'default')
    }

    return {
      ...table,
      columns,
      rows,
      leafBands,
    }
  })
}
