export type ReportStatus = 'LOST' | 'SPOTTED' | 'REUNITED' | 'CLOSED'

export type SearchIntent = 'ADOPTION' | 'VERIFY_LOST'

export type SafeUser = {
  id: string
  email: string
  name: string
  createdAt: string
}

export type AuthToken = {
  token: string
}

export type PetReport = {
  id: string
  ownerId: string
  name: string
  species: string
  breed: string | null
  color: string | null
  description: string
  photoUrl: string
  lat: number
  lng: number
  status: ReportStatus
  createdAt: string
}

export type Sighting = {
  id: string
  reportId: string | null
  photoUrl: string
  lat: number
  lng: number
  note: string | null
  createdAt: string
}

export type AlertFeedItem = {
  id: string
  ownerId: string
  name: string
  species: string
  breed: string | null
  description: string
  photoUrl: string
  lat: number
  lng: number
  status: ReportStatus
  createdAt: string
  viewed: boolean
}

export type SearchResult = {
  id: string
  source: 'REPORT' | 'ORGANIZATION'
  name: string
  species: string
  breed?: string
  description: string
  photoUrl?: string
  lat?: number
  lng?: number
  contact?: string
}
