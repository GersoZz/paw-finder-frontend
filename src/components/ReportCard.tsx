import { Link } from 'react-router-dom'
import type { PetReport } from '../types/models'
import StatusBadge from './StatusBadge'
import styles from './ReportCard.module.css'

function ReportCard({ report }: { report: PetReport }) {
  return (
    <Link to={`/reports/${report.id}`} className={styles.card}>
      <img src={report.photoUrl} alt={report.name} className={styles.photo} />
      <div className={styles.body}>
        <span className={styles.name}>{report.name}</span>
        <span className={styles.meta}>
          {report.species}
          {report.breed ? ` · ${report.breed}` : ''}
        </span>
        <StatusBadge status={report.status} />
        <span className={styles.meta}>
          {new Date(report.createdAt).toLocaleDateString()}
        </span>
      </div>
    </Link>
  )
}

export default ReportCard
