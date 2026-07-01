import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { createReport } from '../api/reports'
import MapPicker from '../components/MapPicker'
import { getErrorMessage } from '../utils/errors'
import styles from './CreateReportPage.module.css'

type LatLng = { lat: number; lng: number }

function CreateReportPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [species, setSpecies] = useState('')
  const [breed, setBreed] = useState('')
  const [color, setColor] = useState('')
  const [description, setDescription] = useState('')
  const [location, setLocation] = useState<LatLng | null>(null)
  const [photo, setPhoto] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  function handlePhotoChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null
    setPhoto(file)
    setPreviewUrl(file ? URL.createObjectURL(file) : null)
  }

  const canSubmit =
    name && species && description && photo && location && !submitting

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!photo || !location) return
    setSubmitting(true)
    setError(null)
    try {
      const report = await createReport({
        photo,
        name,
        species,
        breed: breed || undefined,
        color: color || undefined,
        description,
        lat: location.lat,
        lng: location.lng,
      })
      navigate(`/reports/${report.id}`)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className={styles.form}>
      <h1>Crear reporte</h1>
      <form onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="name">Nombre</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className={styles.field}>
          <label htmlFor="species">Especie</label>
          <input id="species" value={species} onChange={(e) => setSpecies(e.target.value)} required />
        </div>
        <div className={styles.field}>
          <label htmlFor="breed">Raza (opcional)</label>
          <input id="breed" value={breed} onChange={(e) => setBreed(e.target.value)} />
        </div>
        <div className={styles.field}>
          <label htmlFor="color">Color (opcional)</label>
          <input id="color" value={color} onChange={(e) => setColor(e.target.value)} />
        </div>
        <div className={styles.field}>
          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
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
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" disabled={!canSubmit}>
          {submitting ? 'Publicando...' : 'Publicar'}
        </button>
      </form>
    </div>
  )
}

export default CreateReportPage
