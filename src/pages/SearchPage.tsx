import { useState, type FormEvent } from 'react'
import { search } from '../api/search'
import type { SearchIntent, SearchResult } from '../types/models'
import SearchResultCard from '../components/SearchResultCard'
import Feedback from '../components/Feedback'
import { getErrorMessage } from '../utils/errors'
import styles from './SearchPage.module.css'

function SearchPage() {
  const [intent, setIntent] = useState<SearchIntent | null>(null)
  const [species, setSpecies] = useState('')
  const [breed, setBreed] = useState('')
  const [color, setColor] = useState('')
  const [results, setResults] = useState<SearchResult[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!intent) return
    setLoading(true)
    setError(null)
    try {
      const data = await search({
        intent,
        metadata: {
          species: species || undefined,
          breed: breed || undefined,
          color: intent === 'VERIFY_LOST' ? color || undefined : undefined,
        },
      })
      setResults(data)
    } catch (err) {
      setError(getErrorMessage(err))
      setResults(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.container}>
      <h1>Buscar</h1>
      <form onSubmit={handleSubmit}>
        <div className={styles.intents}>
          <label>
            <input
              type="radio"
              name="intent"
              value="ADOPTION"
              checked={intent === 'ADOPTION'}
              onChange={() => setIntent('ADOPTION')}
            />
            Buscar en adopción
          </label>
          <label>
            <input
              type="radio"
              name="intent"
              value="VERIFY_LOST"
              checked={intent === 'VERIFY_LOST'}
              onChange={() => setIntent('VERIFY_LOST')}
            />
            Verificar mascota perdida
          </label>
        </div>
        <div className={styles.filters}>
          <label htmlFor="species">Especie (opcional)</label>
          <input id="species" value={species} onChange={(e) => setSpecies(e.target.value)} />
          <label htmlFor="breed">Raza (opcional)</label>
          <input id="breed" value={breed} onChange={(e) => setBreed(e.target.value)} />
          {intent === 'VERIFY_LOST' && (
            <>
              <label htmlFor="color">Color (opcional)</label>
              <input id="color" value={color} onChange={(e) => setColor(e.target.value)} />
            </>
          )}
        </div>
        <button type="submit" disabled={!intent || loading}>
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      <Feedback
        loading={loading}
        error={error}
        empty={results !== null && results.length === 0}
        emptyMessage="Sin resultados."
      />

      {results === null && !loading && !error && <p>Elige una intención y busca.</p>}

      {results !== null && results.length > 0 && (
        <div className={styles.results}>
          {results.map((result) => (
            <SearchResultCard key={result.id} result={result} />
          ))}
        </div>
      )}
    </div>
  )
}

export default SearchPage
