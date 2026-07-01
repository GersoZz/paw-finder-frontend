import { apiClient } from './client'
import type { Sighting } from '../types/models'

export type CreateSightingPayload = {
  photo: File
  lat: number
  lng: number
  reportId?: string
  note?: string
}

export function createSighting(data: CreateSightingPayload): Promise<Sighting> {
  const formData = new FormData()
  formData.append('photo', data.photo)
  formData.append('lat', String(data.lat))
  formData.append('lng', String(data.lng))
  if (data.reportId) formData.append('reportId', data.reportId)
  if (data.note) formData.append('note', data.note)
  return apiClient.post('/api/sightings', formData).then((res) => res.data)
}
