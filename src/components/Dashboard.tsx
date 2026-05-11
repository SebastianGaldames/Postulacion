import { useState } from 'react'
import type { MetricsFile, DatasetId, DateRange } from '../types/metrics'
import { useMetrics } from '../hooks/useMetrics'
import { getLatestDate } from '../utils/calculations'
import { useAppContext } from '../context/AppContext'
import { Header } from './layout/Header'
import { FocusAlerts } from './sections/FocusAlerts'
import { KPIGrid } from './sections/KPIGrid'
import { FunnelSection } from './sections/FunnelSection'
import { TrendsSection } from './sections/TrendsSection'
import { SectionTitle } from './ui/SectionTitle'

interface Props {
  data: MetricsFile
}

export function Dashboard({ data }: Props) {
  const { t } = useAppContext()
  const [datasetId, setDatasetId] = useState<DatasetId>('A')
  const [range, setRange]         = useState<DateRange>('30d')

  const dataset  = data[datasetId]
  const lastDate = getLatestDate(dataset)
  const { kpis, funnel, alerts, winRateSeries, responseTimeSeries, staleDealsSeries, leadsSeries } =
    useMetrics(dataset, range)

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
      <Header
        dataset={datasetId}
        onDatasetChange={setDatasetId}
        range={range}
        onRangeChange={setRange}
        lastDate={lastDate}
      />

      <main
        className="mx-auto max-w-7xl px-4 sm:px-6"
        style={{ paddingTop: '20px', paddingBottom: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}
      >
        {/* KPIs */}
        <section>
          <SectionTitle
            title={t.sections.kpis.title}
            subtitle={t.sections.kpis.subtitle(range)}
          />
          <KPIGrid kpis={kpis} />
        </section>

        {/* Alerts + Funnel */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <SectionTitle title={t.sections.focus.title} subtitle={t.sections.focus.subtitle} />
            <FocusAlerts alerts={alerts} />
          </div>
          <div className="lg:col-span-2">
            <SectionTitle title={t.sections.funnel.title} subtitle={t.sections.funnel.subtitle} />
            <FunnelSection steps={funnel} />
          </div>
        </section>

        {/* Trends */}
        <section>
          <SectionTitle title={t.sections.trends.title} subtitle={t.sections.trends.subtitle} />
          <TrendsSection
            winRateSeries={winRateSeries}
            responseTimeSeries={responseTimeSeries}
            staleDealsSeries={staleDealsSeries}
            leadsSeries={leadsSeries}
            range={range}
          />
        </section>
      </main>
    </div>
  )
}
