import { MetricChart } from '../charts/MetricChart'
import { useAppContext } from '../../context/AppContext'
import type { ChartPoint } from '../../types/metrics'

interface Props {
  winRateSeries: ChartPoint[]
  responseTimeSeries: ChartPoint[]
  staleDealsSeries: ChartPoint[]
  leadsSeries: ChartPoint[]
  range: string
}

interface ChartCardProps {
  title: string
  subtitle: string
  accent: string
  children: React.ReactNode
}

function ChartCard({ title, subtitle, accent, children }: ChartCardProps) {
  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '10px',
        padding: '16px 18px 14px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '12px',
        }}
      >
        <div
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '2px',
            background: accent,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: '12px',
            fontWeight: 600,
            color: 'var(--text)',
          }}
        >
          {title}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: '11px',
            color: 'var(--text-faint)',
          }}
        >
          · {subtitle}
        </span>
      </div>
      {children}
    </div>
  )
}

export function TrendsSection({
  winRateSeries,
  responseTimeSeries,
  staleDealsSeries,
  leadsSeries,
  range,
}: Props) {
  const { t } = useAppContext()
  const winRateSubtitle = typeof t.charts.winRate.subtitle === 'function'
    ? t.charts.winRate.subtitle(range)
    : t.charts.winRate.subtitle

  return (
    <div className="grid gap-3 md:grid-cols-2">
      <ChartCard title={t.charts.winRate.title} subtitle={winRateSubtitle} accent="var(--up)">
        <MetricChart data={winRateSeries} color="var(--up)" unit="%" yDomain={[0, 'auto']} />
      </ChartCard>

      <ChartCard title={t.charts.responseTime.title} subtitle={t.charts.responseTime.subtitle} accent="var(--accent)">
        <MetricChart data={responseTimeSeries} color="var(--accent)" unit="min" showMA />
      </ChartCard>

      <ChartCard title={t.charts.staleDeals.title} subtitle={t.charts.staleDeals.subtitle} accent="var(--down)">
        <MetricChart data={staleDealsSeries} color="var(--down)" unit="deals" />
      </ChartCard>

      <ChartCard title={t.charts.dailyLeads.title} subtitle={t.charts.dailyLeads.subtitle} accent="var(--info)">
        <MetricChart data={leadsSeries} color="var(--info)" unit="leads" showMA />
      </ChartCard>
    </div>
  )
}
