import { KPICard } from '../ui/KPICard'
import type { KPIData } from '../../types/metrics'

interface Props {
  kpis: KPIData[]
}

export function KPIGrid({ kpis }: Props) {
  return (
    <div
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 overflow-hidden rounded-[10px]"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
    >
      {kpis.map(kpi => (
        <KPICard key={kpi.key} kpi={kpi} />
      ))}
    </div>
  )
}
