import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { createSighting } from '../api/sightings'
import MapPicker from '../components/MapPicker'
import { getErrorMessage } from '../utils/errors'
import styles from './SightingPage.module.css'

type LatLng = { lat: number; lng: number }

function SightingPage() {
  const [searchParams] = useSearchParams()
  const reportId = searchParams.get('reportId') ?? undefined

  const [location, setLocation] = useState<LatLng | null>(null)
  const [photo, setPhoto] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handlePhotoChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null
    setPhoto(file)
    setPreviewUrl(file ? URL.createObjectURL(file) : null)
  }

  const canSubmit = photo && location && !submitting

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!photo || !location) return
    setSubmitting(true)
    setError(null)
    try {
      await createSighting({
        photo,
        lat: location.lat,
        lng: location.lng,
        reportId,
        note: note || undefined,
      })
      setSubmitted(true)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className={styles.form}>
        <p className={styles.success}>¡Avistamiento registrado con éxito!</p>
        {reportId && <Link to={`/reports/${reportId}`}>Volver al reporte</Link>}
      </div>
    )
  }

  return (
    <div className={styles.form}>
      <h1>Reportar avistamiento</h1>
      {reportId && <p>Avistamiento vinculado al reporte {reportId}</p>}
      <form onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="photo">Foto</label>
          <input
            id="photo"
            type="file"
            accept="image/jpeg,image/png"
            onChange={handlePhotoChange}
            required
          />
          {previewUrl && <img src={previewUrl} alt="Vista previa" className={styles.preview} />}
        </div>
        <div className={styles.field}>
          <label>Ubicación (clic en el mapa)</label>
          <MapPicker value={location} onChange={setLocation} />
        </div>
        <div className={styles.field}>
          <label htmlFor="note">Nota (opcional)</label>
          <textarea id="note" value={note} onChange={(e) => setNote(e.target.value)} />
        </div>
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" disabled={!canSubmit}>
          {submitting ? 'Enviando...' : 'Enviar avistamiento'}
        </button>
      </form>
    </div>
  )
}

export default SightingPage
