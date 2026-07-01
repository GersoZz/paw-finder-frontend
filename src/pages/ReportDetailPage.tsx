import { useEffect, useState } from 'react'
import { AxiosError } from 'axios'
import { Link, useParams } from 'react-router-dom'
import { getReport, changeReportStatus, type ReportStatusAction } from '../api/reports'
import type { PetReport } from '../types/models'
import StatusBadge from '../components/StatusBadge'
import MapView from '../components/MapView'
import Feedback from '../components/Feedback'
import { useAuth } from '../hooks/useAuth'
import { getErrorMessage } from '../utils/errors'
import styles from './ReportDetailPage.module.css'

const ACTIONS_BY_STATUS: Record<
  PetReport['status'],
  { action: ReportStatusAction; label: string; confirm?: boolean }[]
> = {
  LOST: [
    { action: 'spotted', label: 'Marcar como avistada' },
    { action: 'close', label: 'Cerrar reporte', confirm: true },
  ],
  SPOTTED: [
    { action: 'reunited', label: 'Marcar como reunida', confirm: true },
    { action: 'close', label: 'Cerrar reporte', confirm: true },
  ],
  REUNITED: [],
  CLOSED: [],
}

function ReportDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { userId } = useAuth()
  const [report, setReport] = useState<PetReport | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  const [actionError, setActionError] = useState<string | null>(null)
  const [actionPending, setActionPending] = useState(false)

  useEffect(() => {
    if (!id) return
    let cancelled = false
    getReport(id)
      .then((data) => {
        if (cancelled) return
        setReport(data)
        setError(null)
        setNotFound(false)
      })
      .catch((err) => {
        if (cancelled) return
        if (err instanceof AxiosError && err.response?.status === 404) {
          setNotFound(true)
        } else {
          setError(getErrorMessage(err))
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [id, retryCount])

  function retry() {
    setLoading(true)
    setRetryCount((n) => n + 1)
  }

  async function handleAction(action: ReportStatusAction, confirmMessage?: string) {
    if (!id) return
    if (confirmMessage && !window.confirm(confirmMessage)) return
    setActionPending(true)
    setActionError(null)
    try {
      const updated = await changeReportStatus(id, action)
      setReport(updated)
    } catch (err) {
      setActionError(getErrorMessage(err))
    } finally {
      setActionPending(false)
    }
  }

  if (notFound) {
    return (
      <p>
        Reporte no encontrado. <Link to="/">Volver al inicio</Link>
      </p>
    )
  }

  if (loading || error || !report) {
    return <Feedback loading={loading} error={error} onRetry={retry} />
  }

  return (
    <div className={styles.container}>
      <img src={report.photoUrl} alt={report.name} className={styles.photo} />
      <h1>{report.name}</h1>
      <StatusBadge status={report.status} />
      <p className={styles.meta}>
        {report.species}
        {report.breed ? ` · ${report.breed}` : ''}
        {report.color ? ` · ${report.color}` : ''}
      </p>
      <p>{report.description}</p>
      <p className={styles.meta}>
        {new Date(report.createdAt).toLocaleDateString()}
      </p>
      <MapView lat={report.lat} lng={report.lng} />
      <Link to={`/sightings/new?reportId=${report.id}`}>
        ¿La has visto? Reportar avistamiento
      </Link>
      {userId === report.ownerId && ACTIONS_BY_STATUS[report.status].length > 0 && (
        <div>
          {ACTIONS_BY_STATUS[report.status].map(({ action, label, confirm }) => (
            <button
              key={action}
              type="button"
              disabled={actionPending}
              onClick={() =>
                handleAction(action, confirm ? `¿Confirmas: ${label}?` : undefined)
              }
            >
              {label}
            </button>
          ))}
          {actionError && <p className={styles.error}>{actionError}</p>}
        </div>
      )}
    </div>
  )
}

export default ReportDetailPage
