import { Link } from 'react-router-dom'
import type { SearchResult } from '../types/models'
import styles from './SearchResultCard.module.css'

function SearchResultCard({ result }: { result: SearchResult }) {
  return (
    <div className={styles.card}>
      {result.photoUrl ? (
        <img src={result.photoUrl} alt={result.name} className={styles.photo} />
      ) : (
        <div className={styles.photo} />
      )}
      <div className={styles.body}>
        <span className={styles.name}>{result.name}</span>
        <span className={styles.meta}>
          {result.species}
          {result.breed ? ` · ${result.breed}` : ''}
        </span>
        <span className={styles.meta}>{result.description}</span>
        {result.source === 'REPORT' && (
          <>
            {result.lat !== undefined && result.lng !== undefined && (
              <span className={styles.meta}>
                {result.lat.toFixed(4)}, {result.lng.toFixed(4)}
              </span>
            )}
            <Link to={`/reports/${result.id}`}>Ver reporte</Link>
          </>
        )}
        {result.source === 'ORGANIZATION' && result.contact && (
          <a href={`mailto:${result.contact}`}>{result.contact}</a>
        )}
      </div>
    </div>
  )
}

export default SearchResultCard
