import { AxiosError } from 'axios'
import type { ApiErrorBody } from '../types/api'

export function getErrorMessage(err: unknown): string {
  if (err instanceof AxiosError) {
    const body = err.response?.data as ApiErrorBody | undefined
    if (body?.error?.message) {
      return body.error.message
    }
  }
  return 'No se pudo conectar con el servidor'
}
