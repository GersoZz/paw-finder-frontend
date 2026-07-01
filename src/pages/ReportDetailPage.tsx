import { useEffect, useState } from 'react'
import { AxiosError } from 'axios'
import { Link, useParams } from 'react-router-dom'
import { getReport } from '../api/reports'
import type { PetReport } from '../types/models'
import StatusBadge from '../components/StatusBadge'
import MapView from '../components/MapView'
import Feedback from '../components/Feedback'
import { getErrorMessage } from '../utils/errors'
import styles from './ReportDetailPage.module.css'

function ReportDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [report, setReport] = useState<PetReport | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [retryCount, setRetryCount] = useState(0)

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
    </div>
  )
}

export default ReportDetailPage
