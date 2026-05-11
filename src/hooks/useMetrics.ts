import { useMemo } from 'react'
import { format, parseISO } from 'date-fns'
import type { Dataset, DateRange } from '../types/metrics'
import {
  computeKPIs,
  computeFunnel,
  computeAlerts,
  computeChartSeries,
  filterByRange,
} from '../utils/calculations'

// Cumulative win rate from the start of the selected period.
// Each point = sum(won day_1..day_i) / sum(won+lost day_1..day_i).
// The last point always matches the KPI card value.
function cumulativeWinRate(dataset: Dataset, range: DateRange) {
  const days = filterByRange(dataset.days, range)
  let won = 0, lost = 0

  return days.map(d => {
    won  += d.metrics.deals_won  ?? 0
    lost += d.metrics.deals_lost ?? 0
    const wr = won + lost > 0 ? (won / (won + lost)) * 100 : null
    return {
      date: format(parseISO(d.date), 'MMM d'),
      value: wr,
      ma7: wr,
    }
  })
}

export function useMetrics(dataset: Dataset, range: DateRange) {
  const kpis   = useMemo(() => computeKPIs(dataset, range),   [dataset, range])
  const funnel  = useMemo(() => computeFunnel(dataset, range),  [dataset, range])
  const alerts  = useMemo(() => computeAlerts(dataset, range),  [dataset, range])

  const winRateSeries      = useMemo(() => cumulativeWinRate(dataset, range),                           [dataset, range])
  const responseTimeSeries = useMemo(() => computeChartSeries(dataset, range, 'avg_response_time_min'), [dataset, range])
  const staleDealsSeries   = useMemo(() => computeChartSeries(dataset, range, 'stale_deals'),           [dataset, range])
  const leadsSeries        = useMemo(() => computeChartSeries(dataset, range, 'leads_created'),         [dataset, range])

  return { kpis, funnel, alerts, winRateSeries, responseTimeSeries, staleDealsSeries, leadsSeries }
}
