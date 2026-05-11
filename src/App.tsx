import metricsData from './data/metrics.json'
import type { MetricsFile } from './types/metrics'
import { AppProvider } from './context/AppContext'
import { Dashboard } from './components/Dashboard'

const data = metricsData as unknown as MetricsFile

function App() {
  return (
    <AppProvider>
      <Dashboard data={data} />
    </AppProvider>
  )
}

export default App
