import { Sun, Moon } from 'lucide-react'
import { cn } from '../../utils/cn'
import { useAppContext } from '../../context/AppContext'
import type { DatasetId, DateRange } from '../../types/metrics'

interface Props {
  dataset: DatasetId
  onDatasetChange: (d: DatasetId) => void
  range: DateRange
  onRangeChange: (r: DateRange) => void
  lastDate: string
}

const DATASETS: DatasetId[] = ['A', 'B', 'C', 'D']
const RANGE_KEYS: DateRange[] = ['7d', '30d', '90d', 'all']

export function Header({ dataset, onDatasetChange, range, onRangeChange, lastDate }: Props) {
  const { t, theme, toggleTheme, lang, setLang } = useAppContext()

  return (
    <header
      className="sticky top-0 z-20 backdrop-blur-sm"
      style={{
        borderBottom: '1px solid var(--border)',
        background: theme === 'dark'
          ? 'rgba(6, 13, 28, 0.92)'
          : 'rgba(242, 245, 251, 0.92)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-14 flex items-center justify-between gap-4">

        {/* Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="h-7 w-7 rounded-lg flex items-center justify-center text-[10px] font-mono font-medium"
            style={{ background: 'var(--accent)', color: '#fff' }}
          >
            SP
          </div>
          <div className="hidden sm:block">
            <span
              className="font-display text-sm font-normal italic"
              style={{ color: 'var(--text)' }}
            >
              Sales Pulse
            </span>
            <span
              className="font-mono text-[10px] ml-2"
              style={{ color: 'var(--text-faint)' }}
            >
              {t.app.asOf} {lastDate}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Dataset */}
          <div
            className="flex items-center gap-0.5 rounded-lg p-1"
            style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)' }}
          >
            <span
              className="font-ui text-[10px] px-1.5 hidden sm:block"
              style={{ color: 'var(--text-faint)' }}
            >
              {t.app.dataset}
            </span>
            {DATASETS.map(d => (
              <button
                key={d}
                onClick={() => onDatasetChange(d)}
                className={cn('h-7 w-7 rounded-md font-mono text-xs font-medium transition-all duration-150')}
                style={
                  dataset === d
                    ? { background: 'var(--accent)', color: '#fff' }
                    : { color: 'var(--text-muted)' }
                }
              >
                {d}
              </button>
            ))}
          </div>

          {/* Range */}
          <div
            className="flex items-center gap-0.5 rounded-lg p-1"
            style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)' }}
          >
            {RANGE_KEYS.map(r => (
              <button
                key={r}
                onClick={() => onRangeChange(r)}
                className="h-7 px-3 rounded-md font-ui text-xs font-medium transition-all duration-150"
                style={
                  range === r
                    ? { background: 'var(--border)', color: 'var(--text)' }
                    : { color: 'var(--text-muted)' }
                }
              >
                {t.ranges[r]}
              </button>
            ))}
          </div>

          {/* Language */}
          <button
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
            className="h-8 px-2.5 rounded-lg font-mono text-xs font-medium transition-colors duration-150"
            style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
          >
            {t.app.language}
          </button>

          {/* Theme */}
          <button
            onClick={toggleTheme}
            className="h-8 w-8 flex items-center justify-center rounded-lg transition-colors duration-150"
            style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
          >
            {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
          </button>
        </div>
      </div>
    </header>
  )
}
