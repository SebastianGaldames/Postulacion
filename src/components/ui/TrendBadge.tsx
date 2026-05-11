import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '../../utils/cn'
import type { KPIData } from '../../types/metrics'

interface Props {
  trend: KPIData['trend']
  status: KPIData['status']
  delta: number | null
  deltaLabel: string
}

const colorMap: Record<KPIData['status'], string> = {
  good: 'text-emerald-600 dark:text-emerald-400',
  warning: 'text-amber-600 dark:text-amber-400',
  bad: 'text-red-600 dark:text-red-400',
  neutral: 'text-gray-500 dark:text-gray-400',
}

export function TrendBadge({ trend, status, delta, deltaLabel }: Props) {
  const icon =
    trend === 'up' ? (
      <TrendingUp size={13} />
    ) : trend === 'down' ? (
      <TrendingDown size={13} />
    ) : (
      <Minus size={13} />
    )

  const deltaStr =
    delta !== null ? `${delta >= 0 ? '+' : ''}${(delta * 100).toFixed(1)}%` : null

  return (
    <div className={cn('flex items-center gap-1 text-xs font-medium', colorMap[status])}>
      {icon}
      <span>{deltaStr ?? '—'}</span>
      <span className="text-gray-400 dark:text-gray-500 font-normal">{deltaLabel}</span>
    </div>
  )
}
