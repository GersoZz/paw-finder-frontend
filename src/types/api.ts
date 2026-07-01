import type { SearchIntent } from './models'

export type ApiErrorBody = {
  error: {
    message: string
  }
}

export type SearchQuery = {
  intent: SearchIntent
  metadata?: {
    species?: string
    breed?: string
    color?: string
  }
}
