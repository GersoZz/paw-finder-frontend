import { apiClient } from './client'
import type { PetReport } from '../types/models'

export function listReports(): Promise<PetReport[]> {
  return apiClient.get('/api/reports').then((res) => res.data)
}

export function getReport(id: string): Promise<PetReport> {
  return apiClient.get(`/api/reports/${id}`).then((res) => res.data)
}
