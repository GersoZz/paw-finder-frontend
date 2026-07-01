import { apiClient } from './client'
import type { SafeUser, AuthToken } from '../types/models'

export type RegisterPayload = {
  email: string
  password: string
  name: string
}

export type LoginPayload = {
  email: string
  password: string
}

export function register(data: RegisterPayload): Promise<SafeUser> {
  return apiClient.post('/api/auth/register', data).then((res) => res.data)
}

export function login(data: LoginPayload): Promise<AuthToken> {
  return apiClient.post('/api/auth/login', data).then((res) => res.data)
}
