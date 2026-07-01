import { apiClient } from './client'
import type { SearchQuery } from '../types/api'
import type { SearchResult } from '../types/models'

export function search(query: SearchQuery): Promise<SearchResult[]> {
  return apiClient.post('/api/search', query).then((res) => res.data)
}
