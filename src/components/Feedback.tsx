type FeedbackProps = {
  loading?: boolean
  error?: string | null
  empty?: boolean
  emptyMessage?: string
  onRetry?: () => void
}

function Feedback({ loading, error, empty, emptyMessage, onRetry }: FeedbackProps) {
  if (loading) {
    return <p role="status">Cargando...</p>
  }
  if (error) {
    return (
      <div role="alert">
        <p>{error}</p>
        {onRetry && (
          <button type="button" onClick={onRetry}>
            Reintentar
          </button>
        )}
      </div>
    )
  }
  if (empty) {
    return <p>{emptyMessage ?? 'No hay elementos para mostrar.'}</p>
  }
  return null
}

export default Feedback
