import { useEffect, useState } from 'react'
import { listReports } from '../api/reports'
import type { PetReport } from '../types/models'
import ReportCard from '../components/ReportCard'
import Feedback from '../components/Feedback'
import { getErrorMessage } from '../utils/errors'
import styles from './HomePage.module.css'

function HomePage() {
  const [reports, setReports] = useState<PetReport[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    let cancelled = false
    listReports()
      .then((data) => {
        if (cancelled) return
        setReports(data)
        setError(null)
      })
      .catch((err) => {
        if (cancelled) return
        setError(getErrorMessage(err))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [retryCount])

  function retry() {
    setLoading(true)
    setRetryCount((n) => n + 1)
  }

  return (
    <>
      <h1>Reportes activos</h1>
      <Feedback
        loading={loading}
        error={error}
        empty={!loading && !error && reports.length === 0}
        emptyMessage="No hay reportes activos."
        onRetry={retry}
      />
      {!loading && !error && reports.length > 0 && (
        <div className={styles.grid}>
          {reports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>
      )}
    </>
  )
}

export default HomePage
