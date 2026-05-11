import { format, parseISO } from 'date-fns'
import type {
  Dataset,
  DayEntry,
  DateRange,
  KPIData,
  FunnelStep,
  Alert,
  ChartPoint,
  MetricKey,
} from '../types/metrics'

export function filterByRange(days: DayEntry[], range: DateRange): DayEntry[] {
  if (range === 'all') return days
  const n = range === '7d' ? 7 : range === '30d' ? 30 : 90
  return days.slice(-n)
}

function safeSum(days: DayEntry[], key: MetricKey): number {
  return days.reduce((acc, d) => acc + (d.metrics[key] ?? 0), 0)
}

function safeAvg(days: DayEntry[], key: MetricKey): number | null {
  const vals = days.map(d => d.metrics[key]).filter((v): v is number => v !== null)
  if (vals.length === 0) return null
  return vals.reduce((a, b) => a + b, 0) / vals.length
}

function winRate(days: DayEntry[]): number | null {
  const won = safeSum(days, 'deals_won')
  const lost = safeSum(days, 'deals_lost')
  if (won + lost === 0) return null
  return won / (won + lost)
}

function deltaPercent(current: number | null, previous: number | null): number | null {
  if (current === null || previous === null || previous === 0) return null
  return (current - previous) / Math.abs(previous)
}

export function computeKPIs(dataset: Dataset, range: DateRange): KPIData[] {
  const current = filterByRange(dataset.days, range)
  const n = current.length
  const startIdx = dataset.days.indexOf(current[0])
  const prev = dataset.days.slice(Math.max(0, startIdx - n), startIdx)

  const wr = winRate(current)
  const prevWr = winRate(prev)
  const wrDelta = deltaPercent(wr, prevWr)

  const respTime = safeAvg(current, 'avg_response_time_min')
  const prevRespTime = safeAvg(prev, 'avg_response_time_min')
  const respDelta = deltaPercent(respTime, prevRespTime)

  const lastStale = current.length > 0 ? current[current.length - 1].metrics.stale_deals : null
  const firstStale = current.length > 0 ? current[0].metrics.stale_deals : null
  const staleDelta = deltaPercent(lastStale, firstStale)

  const totalWon = safeSum(current, 'deals_won')
  const prevWon = safeSum(prev, 'deals_won')
  const wonDelta = deltaPercent(totalWon, prevWon)

  const avgLeads = safeAvg(current, 'leads_created')
  const prevAvgLeads = safeAvg(prev, 'leads_created')
  const leadsDelta = deltaPercent(avgLeads, prevAvgLeads)

  const supportRes = safeAvg(current, 'support_avg_resolution_hours')
  const prevSupportRes = safeAvg(prev, 'support_avg_resolution_hours')
  const supportDelta = deltaPercent(supportRes, prevSupportRes)

  function statusForDelta(
    delta: number | null,
    direction: 'higher_is_better' | 'lower_is_better'
  ): KPIData['status'] {
    if (delta === null) return 'neutral'
    const improved = direction === 'higher_is_better' ? delta > 0 : delta < 0
    if (improved) return Math.abs(delta) > 0.05 ? 'good' : 'neutral'
    return Math.abs(delta) > 0.1 ? 'bad' : 'warning'
  }

  function trendDir(delta: number | null): KPIData['trend'] {
    if (delta === null || Math.abs(delta) < 0.01) return 'flat'
    return delta > 0 ? 'up' : 'down'
  }

  return [
    {
      key: 'win_rate',
      label: 'win_rate',
      value: wr !== null ? wr * 100 : null,
      unit: '%',
      direction: 'higher_is_better',
      delta: wrDelta,
      deltaLabel: range,
      trend: trendDir(wrDelta),
      status: statusForDelta(wrDelta, 'higher_is_better'),
    },
    {
      key: 'avg_response_time_min',
      label: 'avg_response_time_min',
      value: respTime,
      unit: 'min',
      direction: 'lower_is_better',
      delta: respDelta,
      deltaLabel: range,
      trend: trendDir(respDelta),
      status: statusForDelta(respDelta, 'lower_is_better'),
    },
    {
      key: 'stale_deals',
      label: 'stale_deals',
      value: lastStale,
      unit: 'deals',
      direction: 'lower_is_better',
      delta: staleDelta,
      deltaLabel: 'period',
      trend: trendDir(staleDelta),
      status: statusForDelta(staleDelta, 'lower_is_better'),
    },
    {
      key: 'deals_won',
      label: 'deals_won',
      value: totalWon,
      unit: 'deals',
      direction: 'higher_is_better',
      delta: wonDelta,
      deltaLabel: range,
      trend: trendDir(wonDelta),
      status: statusForDelta(wonDelta, 'higher_is_better'),
    },
    {
      key: 'leads_created',
      label: 'leads_created',
      value: avgLeads !== null ? Math.round(avgLeads * 10) / 10 : null,
      unit: 'leads/day',
      direction: 'higher_is_better',
      delta: leadsDelta,
      deltaLabel: range,
      trend: trendDir(leadsDelta),
      status: statusForDelta(leadsDelta, 'higher_is_better'),
    },
    {
      key: 'support_avg_resolution_hours',
      label: 'support_avg_resolution_hours',
      value: supportRes !== null ? Math.round(supportRes * 10) / 10 : null,
      unit: 'hrs',
      direction: 'lower_is_better',
      delta: supportDelta,
      deltaLabel: range,
      trend: trendDir(supportDelta),
      status: statusForDelta(supportDelta, 'lower_is_better'),
    },
  ]
}

export function computeFunnel(dataset: Dataset, range: DateRange): FunnelStep[] {
  const days = filterByRange(dataset.days, range)

  const traffic = safeSum(days, 'traffic')
  const leads = safeSum(days, 'leads_created')
  const qualified = safeSum(days, 'leads_qualified')
  const dealsCreated = safeSum(days, 'deals_created')
  const dealsWon = safeSum(days, 'deals_won')

  // Labels are i18n keys resolved in the component
  return [
    { label: 'Visits', value: traffic, conversionRate: null },
    { label: 'Leads', value: leads, conversionRate: traffic > 0 ? leads / traffic : null },
    { label: 'Qualified', value: qualified, conversionRate: leads > 0 ? qualified / leads : null },
    { label: 'Deals', value: dealsCreated, conversionRate: qualified > 0 ? dealsCreated / qualified : null },
    { label: 'Won', value: dealsWon, conversionRate: dealsCreated > 0 ? dealsWon / dealsCreated : null },
  ]
}

export function computeChartSeries(
  dataset: Dataset,
  range: DateRange,
  key: MetricKey
): ChartPoint[] {
  const days = filterByRange(dataset.days, range)
  const points: ChartPoint[] = days.map(d => ({
    date: format(parseISO(d.date), 'MMM d'),
    value: d.metrics[key],
  }))

  for (let i = 0; i < points.length; i++) {
    const window = points.slice(Math.max(0, i - 6), i + 1).filter(p => p.value !== null)
    points[i].ma7 =
      window.length > 0
        ? window.reduce((a, p) => a + (p.value ?? 0), 0) / window.length
        : null
  }

  return points
}

export function computeAlerts(dataset: Dataset, range: DateRange): Alert[] {
  const days = filterByRange(dataset.days, range)
  const alerts: Alert[] = []

  if (days.length >= 14) {
    const mid = Math.floor(days.length / 2)
    const first = days.slice(0, mid)
    const second = days.slice(mid)

    // Stale deals
    const staleFirst = safeAvg(first, 'stale_deals') ?? 0
    const staleSecond = safeAvg(second, 'stale_deals') ?? 0
    const staleGrowth = staleFirst > 0 ? (staleSecond - staleFirst) / staleFirst : 0
    if (staleGrowth > 0.15) {
      alerts.push({
        id: 'stale_growing',
        severity: 'critical',
        metric: 'stale_deals',
        params: { growth: Math.round(staleGrowth * 100) },
      })
    } else if (staleGrowth < -0.1) {
      alerts.push({
        id: 'stale_improving',
        severity: 'info',
        metric: 'stale_deals',
        params: { growth: Math.round(Math.abs(staleGrowth) * 100) },
      })
    }

    // Response time
    const rtFirst = safeAvg(first, 'avg_response_time_min') ?? 0
    const rtSecond = safeAvg(second, 'avg_response_time_min') ?? 0
    const rtGrowth = rtFirst > 0 ? (rtSecond - rtFirst) / rtFirst : 0
    if (rtGrowth > 0.1) {
      alerts.push({
        id: 'response_time_growing',
        severity: 'critical',
        metric: 'avg_response_time_min',
        params: {
          growth: Math.round(rtGrowth * 100),
          from: rtFirst.toFixed(0),
          to: rtSecond.toFixed(0),
        },
      })
    }

    // Win rate
    const wrFirst = winRate(first)
    const wrSecond = winRate(second)
    if (wrFirst !== null && wrSecond !== null) {
      const delta = wrSecond - wrFirst
      if (delta > 0.05) {
        alerts.push({
          id: 'win_rate_improving',
          severity: 'info',
          metric: 'deals_won',
          params: {
            delta: (delta * 100).toFixed(1),
            from: (wrFirst * 100).toFixed(1),
            to: (wrSecond * 100).toFixed(1),
          },
        })
      } else if (delta < -0.05) {
        alerts.push({
          id: 'win_rate_declining',
          severity: 'warning',
          metric: 'deals_won',
          params: {
            delta: (Math.abs(delta) * 100).toFixed(1),
            from: (wrFirst * 100).toFixed(1),
            to: (wrSecond * 100).toFixed(1),
          },
        })
      }
    }
  }

  // Support spike — only meaningful when the period is longer than 7 days,
  // otherwise last7 === the entire period and the ratio is always 1.
  if (days.length > 14) {
    const baseline       = days.slice(0, days.length - 7)   // everything except the last week
    const last7          = days.slice(-7)
    const baselineAvg    = safeAvg(baseline, 'support_tickets_opened') ?? 0
    const last7AvgTickets = safeAvg(last7, 'support_tickets_opened') ?? 0
    if (baselineAvg > 0 && last7AvgTickets / baselineAvg > 1.3) {
      alerts.push({
        id: 'support_spike',
        severity: 'warning',
        metric: 'support_tickets_opened',
        params: { pct: Math.round((last7AvgTickets / baselineAvg - 1) * 100) },
      })
    }
  }

  // Low qualification rate
  const totalLeads = safeSum(days, 'leads_created')
  const totalQualified = safeSum(days, 'leads_qualified')
  const qualRate = totalLeads > 0 ? totalQualified / totalLeads : null
  if (qualRate !== null && qualRate < 0.4) {
    alerts.push({
      id: 'low_qualification',
      severity: 'warning',
      metric: 'leads_qualified',
      params: { rate: (qualRate * 100).toFixed(0) },
    })
  }

  return alerts.sort((a, b) => {
    const order = { critical: 0, warning: 1, info: 2 }
    return order[a.severity] - order[b.severity]
  })
}

export function formatValue(value: number | null, unit: string): string {
  if (value === null) return 'N/A'
  if (unit === '%') return `${value.toFixed(1)}%`
  if (unit === 'min') return `${value.toFixed(0)}m`
  if (unit === 'hrs') return `${value.toFixed(1)}h`
  if (value >= 1000) return `${(value / 1000).toFixed(1)}k`
  if (Number.isInteger(value)) return value.toString()
  return value.toFixed(1)
}

export function getLatestDate(dataset: Dataset): string {
  if (dataset.days.length === 0) return ''
  return format(parseISO(dataset.days[dataset.days.length - 1].date), 'MMM d, yyyy')
}
