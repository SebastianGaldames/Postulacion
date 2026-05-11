import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'
import { useAppContext } from '../../context/AppContext'
import type { ChartPoint } from '../../types/metrics'

interface Props {
  data: ChartPoint[]
  color?: string
  unit?: string
  showMA?: boolean
  yDomain?: [number | 'auto', number | 'auto']
}

function CustomTooltip({ active, payload, label, unit }: any) {
  if (!active || !payload?.length) return null
  const val = payload[0]?.value
  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '8px',
        padding: '8px 12px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
      }}
    >
      <p
        className="font-ui text-[10px] uppercase tracking-wider mb-1"
        style={{ color: 'var(--text-faint)' }}
      >
        {label}
      </p>
      {val !== null && val !== undefined ? (
        <p
          className="font-mono text-sm font-medium tabular-nums"
          style={{ color: 'var(--text)' }}
        >
          {typeof val === 'number' ? val.toFixed(1) : val}
          {unit ? ` ${unit}` : ''}
        </p>
      ) : (
        <p className="font-mono text-sm" style={{ color: 'var(--text-faint)' }}>N/A</p>
      )}
    </div>
  )
}

export function MetricChart({ data, color = '#6366f1', unit, showMA = false, yDomain }: Props) {
  const { theme } = useAppContext()
  const gridColor   = theme === 'dark' ? '#1a2f4a' : '#e8edf8'
  const tickColor   = theme === 'dark' ? '#486080' : '#9aaabe'
  const interval    = data.length <= 30 ? undefined : 6

  return (
    <ResponsiveContainer width="100%" height={190}>
      <LineChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 10, fill: tickColor, fontFamily: 'var(--font-mono)' }}
          axisLine={false}
          tickLine={false}
          interval={interval ?? 'preserveStartEnd'}
        />
        <YAxis
          tick={{ fontSize: 10, fill: tickColor, fontFamily: 'var(--font-mono)' }}
          axisLine={false}
          tickLine={false}
          width={36}
          domain={yDomain}
        />
        <Tooltip content={<CustomTooltip unit={unit} />} />
        {showMA && (
          <Line
            type="monotone"
            dataKey="ma7"
            stroke={color}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 3, fill: color }}
            connectNulls
          />
        )}
        <Line
          type="monotone"
          dataKey="value"
          stroke={showMA ? `${color}40` : color}
          strokeWidth={showMA ? 1 : 2}
          dot={false}
          activeDot={{ r: 4, fill: color, strokeWidth: 0 }}
          connectNulls
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
