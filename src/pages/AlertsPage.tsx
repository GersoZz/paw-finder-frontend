import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAlerts, markAlertViewed } from '../api/alerts'
import type { AlertFeedItem } from '../types/models'
import StatusBadge from '../components/StatusBadge'
import Feedback from '../components/Feedback'
import { getErrorMessage } from '../utils/errors'
import styles from './AlertsPage.module.css'

function AlertsPage() {
  const [alerts, setAlerts] = useState<AlertFeedItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    let cancelled = false
    getAlerts()
      .then((data) => {
        if (cancelled) return
        setAlerts(data)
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

  async function handleMarkViewed(reportId: string) {
    await markAlertViewed(reportId)
    setAlerts((prev) =>
      prev.map((a) => (a.id === reportId ? { ...a, viewed: true } : a)),
    )
  }

  return (
    <div className={styles.list}>
      <h1>Alertas</h1>
      <Feedback
        loading={loading}
        error={error}
        empty={!loading && !error && alerts.length === 0}
        emptyMessage="No tienes alertas."
        onRetry={retry}
      />
      {!loading &&
        !error &&
        alerts.map((alert) => (
          <div
            key={alert.id}
            className={`${styles.item} ${!alert.viewed ? styles.itemNew : ''}`}
          >
            <img src={alert.photoUrl} alt={alert.name} className={styles.photo} />
            <div className={styles.body}>
              <Link to={`/reports/${alert.id}`}>{alert.name}</Link>
              <StatusBadge status={alert.status} />
              {!alert.viewed && <span className={styles.newDot}>Nueva</span>}
            </div>
            {!alert.viewed && (
              <button type="button" onClick={() => handleMarkViewed(alert.id)}>
                Marcar como vista
              </button>
            )}
          </div>
        ))}
    </div>
  )
}

export default AlertsPage
