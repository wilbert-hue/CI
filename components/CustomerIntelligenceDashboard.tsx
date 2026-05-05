'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronDown, Info, Layers } from 'lucide-react'
import ciPayload from '@/lib/customer-intelligence-tables.json'
import { enrichWithDemoData } from '@/lib/customer-intelligence-demo'
import type { CustomerIntelligenceTable } from '@/lib/customer-intelligence-types'
import { cn } from '@/lib/utils'

function formatCell(value: unknown): string {
  if (value === null || value === undefined) return ''
  if (typeof value === 'number' && Number.isFinite(value)) return String(value)
  return String(value).trim()
}

function bannerClassFromText(text: string): string {
  const t = text.toLowerCase()
  if (!text.trim()) return 'bg-zinc-600 text-white border-white/20'
  if (t.includes('s.no')) return 'bg-slate-800 text-white border-white/25'
  if (t.includes('company & facility')) return 'bg-emerald-800 text-white border-emerald-900/30'
  if (t.includes('decision-maker')) return 'bg-sky-700 text-white border-sky-900/25'
  if (t.includes('product requirement')) return 'bg-amber-600 text-white border-amber-900/25'
  if (t.includes('compound requirement')) return 'bg-orange-600 text-white border-orange-900/25'
  if (t.includes('buying & procurement')) return 'bg-rose-700 text-white border-rose-900/25'
  if (t.includes('customer size')) return 'bg-violet-700 text-white border-violet-900/25'
  if (t.includes('lead scoring')) return 'bg-teal-900 text-white border-teal-950/35'
  return 'bg-zinc-700 text-white border-white/20'
}

function midHeaderClass(text: string): string {
  const raw = text.trim()
  const t = raw.toLowerCase()
  if (!raw) return 'bg-zinc-600 text-white border-white/15'
  if (t.includes('corporate details')) return 'bg-emerald-600 text-white border-emerald-800/30'
  if (t.includes('customer segment mapping')) return 'bg-teal-600 text-white border-teal-800/30'
  if (['name', 'designation', 'email'].includes(t)) return 'bg-sky-600 text-white border-sky-800/30'
  if (t.includes('phone') && t.includes('mobile')) return 'bg-sky-600 text-white border-sky-800/30'
  if (t.includes('linkedin')) return 'bg-sky-600 text-white border-sky-800/30'
  if (t.includes('required rubber') || t.includes('process product') || t.includes('elastofirm'))
    return 'bg-amber-600 text-white border-amber-800/30'
  if (t.includes('rubber compound required') || t.includes('technical requirement'))
    return 'bg-orange-600 text-white border-orange-800/30'
  if (t.includes('buying model') || t.includes('existing supplier') || t.includes('competitor supplier'))
    return 'bg-rose-600 text-white border-rose-800/30'
  if (
    t.includes('customer size') ||
    t.includes('purchase volume') ||
    t.includes('purchase value')
  )
    return 'bg-violet-600 text-white border-violet-800/30'
  if (t.includes('potential score') || t.includes('priority level'))
    return 'bg-teal-800 text-white border-teal-950/30'
  return 'bg-zinc-600 text-white border-zinc-700/30'
}

function leafClassFromBand(band: string): string {
  switch (band) {
    case 'index':
      return 'bg-slate-700 text-white border-slate-600/35'
    case 'company':
      return 'bg-emerald-900 text-white border-emerald-950/35'
    case 'contact':
      return 'bg-sky-900 text-white border-sky-950/35'
    case 'product':
      return 'bg-amber-800 text-white border-amber-950/35'
    case 'compound':
      return 'bg-orange-800 text-white border-orange-950/35'
    case 'buying':
      return 'bg-rose-900 text-white border-rose-950/35'
    case 'size':
      return 'bg-violet-900 text-white border-violet-950/35'
    case 'lead':
      return 'bg-teal-950 text-white border-teal-950/45'
    default:
      return 'bg-zinc-800 text-white border-zinc-700/35'
  }
}

function IntelligenceTable({
  table,
  maxHeight,
}: {
  table: CustomerIntelligenceTable
  maxHeight: number
}) {
  const leafBands =
    table.leafBands && table.leafBands.length === table.columns.length
      ? table.leafBands
      : table.columns.map(() => 'default')

  const headerBands =
    table.headerBands && table.headerBands.length > 0
      ? table.headerBands
      : [
          {
            cells: table.columns.map((c) => ({
              text: c,
              colspan: 1,
              rowspan: 1,
            })),
          },
        ]

  return (
    <div
      className="rounded-xl border border-teal-900/[0.06] bg-gradient-to-b from-slate-50/90 to-white shadow-inner overflow-hidden"
      style={{ maxHeight }}
    >
      <div className="overflow-auto max-h-[inherit] overscroll-x-contain">
        <table className="w-max min-w-full table-auto border-separate border-spacing-0">
          <thead>
            {headerBands.map((bandRow, ri) => {
              const isLeafHeaderRow = ri === headerBands.length - 1
              return (
                <tr key={`${table.id}-hdr-${ri}`}>
                  {bandRow.cells.map((cell, ci) => {
                    let tone = ''
                    if (isLeafHeaderRow) {
                      const idx = table.columns.findIndex((h) => h === cell.text)
                      const band = idx >= 0 ? leafBands[idx] ?? 'default' : 'default'
                      tone = leafClassFromBand(band)
                    } else if (ri === 0) {
                      tone = bannerClassFromText(cell.text)
                    } else {
                      tone = midHeaderClass(cell.text)
                    }

                    return (
                      <th
                        key={`${table.id}-h-${ri}-${ci}`}
                        colSpan={cell.colspan}
                        rowSpan={cell.rowspan}
                        scope={cell.colspan === 1 ? 'col' : undefined}
                        className={cn(
                          'box-border border border-white/10 px-3 py-2.5 text-center align-middle text-[10px] font-bold uppercase leading-snug tracking-wide text-white',
                          'whitespace-normal break-words min-w-[8rem] max-w-[20rem]',
                          tone
                        )}
                      >
                        {cell.text?.trim() ? cell.text : '\u00a0'}
                      </th>
                    )
                  })}
                </tr>
              )
            })}
          </thead>
          <tbody className="bg-white">
            {table.rows.map((row, ri) => {
              const zebra = ri % 2 === 0 ? 'bg-white' : 'bg-teal-50/[0.35]'
              return (
                <tr
                  key={`${table.id}-r-${ri}`}
                  className={cn(
                    'border-b border-slate-100 transition-colors hover:bg-cyan-50/50',
                    zebra
                  )}
                >
                  {table.columns.map((_, ci) => {
                    const raw = row[ci]
                    const text = formatCell(raw)
                    const isScore =
                      typeof raw === 'number' &&
                      table.columns[ci]?.toLowerCase().includes('score')
                    const isTier =
                      text.includes('Tier 1') ||
                      text.includes('Tier 2') ||
                      text.includes('Tier 3')

                    return (
                      <td
                        key={`${table.id}-c-${ri}-${ci}`}
                        className={cn(
                          'box-border border-b border-r border-slate-200/90 px-3 py-2.5 align-top text-[13px] text-slate-800',
                          'whitespace-normal break-words [overflow-wrap:anywhere]',
                          ci === 0 &&
                            'min-w-[3rem] max-w-[4rem] text-center tabular-nums font-semibold text-slate-900',
                          ci === 1 && 'min-w-[12rem] font-medium text-slate-900',
                          ci >= 2 && 'min-w-[10rem] max-w-[22rem]',
                          isScore && 'text-center font-semibold tabular-nums text-teal-800'
                        )}
                      >
                        {isScore ? (
                          <span className="inline-flex min-w-[2rem] justify-center rounded-full bg-teal-100 px-2 py-0.5 text-xs font-bold text-teal-900 ring-1 ring-teal-200/80">
                            {text}
                          </span>
                        ) : isTier ? (
                          <span
                            className={cn(
                              'inline-block rounded-md px-2 py-1 text-xs font-semibold ring-1',
                              text.includes('Tier 1') &&
                                'bg-emerald-50 text-emerald-900 ring-emerald-200',
                              text.includes('Tier 2') &&
                                'bg-amber-50 text-amber-900 ring-amber-200',
                              text.includes('Tier 3') &&
                                'bg-slate-100 text-slate-700 ring-slate-200'
                            )}
                          >
                            {text}
                          </span>
                        ) : text.startsWith('http') ? (
                          <a
                            href={text}
                            className="text-cyan-700 underline decoration-cyan-300 underline-offset-2 hover:text-cyan-900"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Profile link
                          </a>
                        ) : text ? (
                          text
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function TableAccordionItem({
  table,
  index,
  openId,
  setOpenId,
}: {
  table: CustomerIntelligenceTable
  index: number
  openId: string | null
  setOpenId: (id: string | null) => void
}) {
  const isOpen = openId === table.id

  return (
    <div
      className={cn(
        'rounded-2xl border transition-all duration-300',
        isOpen
          ? 'border-teal-400/50 bg-white shadow-[0_8px_40px_-12px_rgba(13,148,136,0.35)] ring-1 ring-teal-500/10'
          : 'border-slate-200/80 bg-white/70 shadow-sm hover:border-teal-300/40 hover:shadow-md'
      )}
    >
      <button
        type="button"
        id={`accordion-trigger-${table.id}`}
        aria-expanded={isOpen}
        aria-controls={`accordion-panel-${table.id}`}
        onClick={() => setOpenId(isOpen ? null : table.id)}
        className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-teal-50/40 rounded-2xl"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 text-sm font-bold text-white shadow-md">
          {index + 1}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-base font-semibold text-slate-900">{table.label}</span>
          <span className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <Layers className="h-3.5 w-3.5 text-teal-600" aria-hidden />
            <span>{table.columns.length} columns</span>
            <span className="text-slate-300">·</span>
            <span>{table.rows.length} accounts</span>
          </span>
        </span>
        <span
          className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-teal-200/80 bg-teal-50 text-teal-700 transition-transform duration-300',
            isOpen && 'rotate-180 bg-teal-600 text-white border-teal-600'
          )}
        >
          <ChevronDown className="h-5 w-5" aria-hidden />
        </span>
      </button>

      <div
        id={`accordion-panel-${table.id}`}
        role="region"
        aria-labelledby={`accordion-trigger-${table.id}`}
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-out',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        )}
      >
        <div className="overflow-hidden">
          <div className="border-t border-teal-100/80 px-5 pb-5 pt-2">
            <IntelligenceTable table={table} maxHeight={520} />
          </div>
        </div>
      </div>
    </div>
  )
}

export function CustomerIntelligenceDashboard() {
  const rawTables = ciPayload.tables as CustomerIntelligenceTable[]
  const tables = enrichWithDemoData(rawTables)
  const blurb = tables[0]?.description ?? 'Customer intelligence'

  const [openId, setOpenId] = useState<string | null>('preposition-1')

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-100 via-gray-50 to-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(13,148,136,0.12),transparent)]" />

      <div className="relative container mx-auto px-4 py-6 sm:px-6 flex-1">
        <header className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Coherent Market Insights Logo"
              width={150}
              height={60}
              className="h-auto w-auto max-w-[150px] drop-shadow-sm"
              priority
            />
          </div>
          <div className="flex-1 space-y-1 text-center lg:text-right">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Coherent Dashboard</h1>
            <p className="text-sm text-slate-600 max-w-2xl lg:ml-auto">
              Industrial Rubber Compound Users — Customer Intelligence Database
            </p>
          </div>
        </header>

        <div
          role="note"
          aria-label="Demo data disclaimer"
          className="mb-6 flex gap-3 rounded-xl border border-amber-200/90 bg-gradient-to-r from-amber-50/95 to-orange-50/80 px-4 py-3.5 shadow-sm ring-1 ring-amber-400/20 sm:px-5"
        >
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden />
          <p className="text-sm leading-relaxed text-amber-950">
            <span className="font-bold tracking-wide">NOTE:</span>{' '}
            All the data in the dashboard is demo data. No real-world data is related to this.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 shadow-xl shadow-teal-950/5 backdrop-blur-sm">
          <div className="border-b border-slate-200/80 bg-gradient-to-r from-white via-teal-50/30 to-cyan-50/40 px-4 pt-3">
            <nav className="flex -mb-px">
              <span
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold border-b-[3px] border-[#008b8b] text-[#006060]"
                aria-current="page"
              >
                <span className="h-2 w-2 rounded-full bg-[#008b8b] shadow-[0_0_8px_rgba(0,139,139,0.6)]" />
                Customer intelligence
              </span>
            </nav>
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            <div className="flex gap-4 rounded-xl border border-teal-100/80 bg-gradient-to-r from-teal-50/90 via-white to-cyan-50/40 px-5 py-4 shadow-sm">
              <div
                className="mt-0.5 h-auto w-1 shrink-0 rounded-full bg-[#008b8b]"
                aria-hidden
              />
              <p className="text-sm leading-relaxed text-slate-800">{blurb}</p>
            </div>

            <div className="space-y-4">
              {tables.map((table, index) => (
                <TableAccordionItem
                  key={table.id}
                  table={table}
                  index={index}
                  openId={openId}
                  setOpenId={setOpenId}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
