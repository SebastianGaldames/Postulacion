import { AlertTriangle, TrendingUp, CheckCircle2 } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'
import type { Alert } from '../../types/metrics'
import type { AlertDefinition } from '../../i18n/translations'

interface Props {
  alerts: Alert[]
}

const SEVERITY = {
  critical: { Icon: AlertTriangle, color: 'var(--down)',   bg: 'rgba(220,38,38,0.06)',   bgDark: 'rgba(255,79,79,0.06)'  },
  warning:  { Icon: AlertTriangle, color: 'var(--accent)', bg: 'rgba(212,137,10,0.06)',  bgDark: 'rgba(240,165,0,0.06)'  },
  info:     { Icon: TrendingUp,    color: 'var(--up)',     bg: 'rgba(0,149,106,0.06)',   bgDark: 'rgba(0,204,136,0.06)'  },
}

export function FocusAlerts({ alerts }: Props) {
  const { t, theme } = useAppContext()

  if (alerts.length === 0) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          borderRadius: '8px',
          padding: '10px 14px',
          background: theme === 'dark' ? 'rgba(0,204,136,0.06)' : 'rgba(0,149,106,0.06)',
          border: '1px solid rgba(0,204,136,0.2)',
        }}
      >
        <CheckCircle2 size={13} style={{ color: 'var(--up)', flexShrink: 0 }} />
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: '13px', color: 'var(--up)', margin: 0 }}>
          {t.alerts.allGood as string}
        </p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {alerts.map(alert => {
        const cfg      = SEVERITY[alert.severity]
        const Icon     = cfg.Icon
        const alertDef = t.alerts[alert.id] as AlertDefinition | undefined
        const title    = alertDef?.title ?? alert.id
        const body     = alertDef?.body(alert.params) ?? ''

        return (
          <div
            key={alert.id}
            style={{
              display: 'flex',
              gap: '10px',
              borderRadius: '8px',
              padding: '10px 14px',
              background: theme === 'dark' ? cfg.bgDark : cfg.bg,
              borderLeft: `3px solid ${cfg.color}`,
              border: `1px solid ${cfg.color}30`,
              borderLeftColor: cfg.color,
              borderLeftWidth: '3px',
            }}
          >
            <Icon size={13} style={{ color: cfg.color, flexShrink: 0, marginTop: '2px' }} />
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: cfg.color,
                  margin: 0,
                  lineHeight: 1.3,
                }}
              >
                {title}
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: '11px',
                  color: 'var(--text-muted)',
                  margin: '4px 0 0',
                  lineHeight: 1.5,
                }}
              >
                {body}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
