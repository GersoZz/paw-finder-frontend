import { apiClient } from './client'
import type { PetReport } from '../types/models'

export function listReports(): Promise<PetReport[]> {
  return apiClient.get('/api/reports').then((res) => res.data)
}

export function getReport(id: string): Promise<PetReport> {
  return apiClient.get(`/api/reports/${id}`).then((res) => res.data)
}

export type CreateReportPayload = {
  photo: File
  name: string
  species: string
  breed?: string
  color?: string
  description: string
  lat: number
  lng: number
}

export function createReport(data: CreateReportPayload): Promise<PetReport> {
  const formData = new FormData()
  formData.append('photo', data.photo)
  formData.append('name', data.name)
  formData.append('species', data.species)
  if (data.breed) formData.append('breed', data.breed)
  if (data.color) formData.append('color', data.color)
  formData.append('description', data.description)
  formData.append('lat', String(data.lat))
  formData.append('lng', String(data.lng))
  return apiClient.post('/api/reports', formData).then((res) => res.data)
}

export type ReportStatusAction = 'spotted' | 'reunited' | 'close'

export function changeReportStatus(
  id: string,
  action: ReportStatusAction,
): Promise<PetReport> {
  return apiClient
    .patch(`/api/reports/${id}/status`, { action })
    .then((res) => res.data)
}
