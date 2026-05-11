export type MetricKey =
  | 'traffic'
  | 'leads_created'
  | 'leads_qualified'
  | 'deals_created'
  | 'deals_won'
  | 'deals_lost'
  | 'avg_response_time_min'
  | 'avg_deal_cycle_days'
  | 'stale_deals'
  | 'support_tickets_opened'
  | 'support_avg_resolution_hours'

export type Direction = 'higher_is_better' | 'lower_is_better'

export type DatasetId = 'A' | 'B' | 'C' | 'D'

export interface MetricDefinition {
  key: MetricKey
  label: string
  unit: string
  direction: Direction
  description: string
}

export interface DatasetMetadata {
  start_date: string
  end_date: string
  days: number
  metrics: MetricDefinition[]
}

export type RawDayMetrics = Record<MetricKey, number | null>

export interface DayEntry {
  date: string
  metrics: RawDayMetrics
}

export interface Dataset {
  metadata: DatasetMetadata
  days: DayEntry[]
}

export type MetricsFile = Record<DatasetId, Dataset>

export type DateRange = '7d' | '30d' | '90d' | 'all'

export interface PeriodStats {
  total: number
  avg: number
  min: number
  max: number
  count: number
}

export interface KPIData {
  key: string
  label: string
  value: number | null
  unit: string
  direction: Direction
  delta: number | null
  deltaLabel: string
  trend: 'up' | 'down' | 'flat'
  status: 'good' | 'warning' | 'bad' | 'neutral'
}

export interface FunnelStep {
  label: string
  value: number
  conversionRate: number | null
}

export interface Alert {
  id: string
  severity: 'critical' | 'warning' | 'info'
  metric: string
  params: Record<string, string | number>
}

export interface ChartPoint {
  date: string
  value: number | null
  ma7?: number | null
}
