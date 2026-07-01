import { apiClient } from './client'
import type { AlertFeedItem } from '../types/models'

export function getAlerts(): Promise<AlertFeedItem[]> {
  return apiClient.get('/api/alerts').then((res) => res.data)
}

export function markAlertViewed(reportId: string): Promise<{ viewed: boolean }> {
  return apiClient
    .post(`/api/alerts/${reportId}/view`)
    .then((res) => res.data)
}
