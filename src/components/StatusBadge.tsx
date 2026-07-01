import type { ReportStatus } from '../types/models'
import styles from './StatusBadge.module.css'

const LABELS: Record<ReportStatus, string> = {
  LOST: 'Perdida',
  SPOTTED: 'Avistada',
  REUNITED: 'Reunida',
  CLOSED: 'Cerrado',
}

const CLASS_BY_STATUS: Record<ReportStatus, string> = {
  LOST: styles.lost,
  SPOTTED: styles.spotted,
  REUNITED: styles.reunited,
  CLOSED: styles.closed,
}

function StatusBadge({ status }: { status: ReportStatus }) {
  return (
    <span className={`${styles.badge} ${CLASS_BY_STATUS[status]}`}>
      {LABELS[status]}
    </span>
  )
}

export default StatusBadge
