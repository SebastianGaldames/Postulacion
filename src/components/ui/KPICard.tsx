import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { useCountUp } from '../../hooks/useCountUp'
import { useAppContext } from '../../context/AppContext'
import type { KPIData } from '../../types/metrics'

interface Props {
  kpi: KPIData
}

const STATUS_COLOR: Record<KPIData['status'], string> = {
  good:    'var(--up)',
  warning: 'var(--accent)',
  bad:     'var(--down)',
  neutral: 'var(--border)',
}

function formatAnimated(value: number | null, unit: string): string {
  if (value === null) return 'N/A'
  if (unit === '%')   return value.toFixed(1)
  if (unit === 'min') return value.toFixed(0)
  if (unit === 'hrs') return value.toFixed(1)
  if (value >= 1000)  return `${(value / 1000).toFixed(1)}k`
  return Number.isInteger(Math.round(value)) ? Math.round(value).toString() : value.toFixed(1)
}

export function KPICard({ kpi }: Props) {
  const { t } = useAppContext()
  const animated = useCountUp(kpi.value)
  const label  = t.kpis[kpi.key] ?? kpi.key
  const unit   = t.units[kpi.unit] ?? kpi.unit
  const color  = STATUS_COLOR[kpi.status]

  const TrendIcon = kpi.trend === 'up' ? TrendingUp : kpi.trend === 'down' ? TrendingDown : Minus

  const deltaStr = kpi.delta !== null
    ? `${kpi.delta >= 0 ? '+' : ''}${(kpi.delta * 100).toFixed(1)}%`
    : null

  const deltaLabel = kpi.deltaLabel === 'period'
    ? t.periodChange
    : t.periodLabel(kpi.deltaLabel)

  return (
    <div
      style={{
        borderTop: `3px solid ${color}`,
        borderRight: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '14px 18px 12px',
      }}
    >
      {/* Label */}
      <p
        style={{
          fontFamily: 'var(--font-ui)',
          fontSize: '10px',
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          color: 'var(--text-muted)',
          marginBottom: '8px',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {label}
      </p>

      {/* Value + unit */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '8px' }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '1.75rem',
            fontWeight: 500,
            lineHeight: 1,
            color: 'var(--text)',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {formatAnimated(animated, kpi.unit)}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: 'var(--text-muted)',
          }}
        >
          {unit}
        </span>
      </div>

      {/* Delta */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          fontFamily: 'var(--font-ui)',
          fontSize: '11px',
          fontWeight: 500,
          color,
        }}
      >
        <TrendIcon size={11} />
        <span>{deltaStr ?? '—'}</span>
        <span style={{ color: 'var(--text-faint)', fontWeight: 400 }}>{deltaLabel}</span>
      </div>
    </div>
  )
}
