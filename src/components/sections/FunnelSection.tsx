import { useAppContext } from '../../context/AppContext'
import type { FunnelStep } from '../../types/metrics'

interface Props {
  steps: FunnelStep[]
}

const BAR_COLORS = ['#6366f1', '#5358e8', '#444de0', '#3542d7', '#2637cf']

function fmt(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000)     return `${(n / 1_000).toFixed(1)}k`
  return n.toString()
}

export function FunnelSection({ steps }: Props) {
  const { t } = useAppContext()
  const maxVal = steps[0]?.value ?? 1

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '10px',
        overflow: 'hidden',
      }}
    >
      {/* Bars */}
      <div style={{ padding: '14px 16px 12px' }}>
        {steps.map((step, i) => {
          const label    = t.funnel.steps[i] ?? step.label
          const widthPct = maxVal > 0 ? (step.value / maxVal) * 100 : 0
          return (
            <div key={label} style={{ marginBottom: i < steps.length - 1 ? '10px' : 0 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  marginBottom: '4px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: '10px',
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--text-muted)',
                  }}
                >
                  {label}
                </span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                  {step.conversionRate !== null && (
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        color: 'var(--text-faint)',
                      }}
                    >
                      {(step.conversionRate * 100).toFixed(1)}%
                    </span>
                  )}
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '13px',
                      fontWeight: 500,
                      color: 'var(--text)',
                      minWidth: '3rem',
                      textAlign: 'right',
                    }}
                  >
                    {fmt(step.value)}
                  </span>
                </div>
              </div>
              <div
                style={{
                  height: '5px',
                  borderRadius: '2px',
                  background: 'var(--bg-raised)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    borderRadius: '2px',
                    width: `${widthPct}%`,
                    background: BAR_COLORS[i] ?? BAR_COLORS[BAR_COLORS.length - 1],
                    transition: 'width 0.5s ease',
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Conversion rates grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          borderTop: '1px solid var(--border)',
        }}
      >
        {steps.slice(1).map((step, i) => (
          <div
            key={step.label}
            style={{
              padding: '10px 12px',
              borderRight: i < steps.length - 2 ? '1px solid var(--border)' : 'none',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '9px',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--text-faint)',
                marginBottom: '3px',
              }}
            >
              {t.funnel.steps[i]} → {t.funnel.steps[i + 1]}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '16px',
                fontWeight: 500,
                color: step.conversionRate !== null ? 'var(--text)' : 'var(--text-faint)',
              }}
            >
              {step.conversionRate !== null ? `${(step.conversionRate * 100).toFixed(1)}%` : '—'}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
