import { useState, type ReactNode } from 'react'
import { TOKEN_KEY } from '../api/client'
import { login as loginRequest } from '../api/auth'
import { decodeToken } from '../utils/jwt'
import { AuthContext } from './auth-context'

function getUserIdFromToken(token: string | null): string | null {
  if (!token) return null
  return decodeToken(token)?.id ?? null
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(TOKEN_KEY),
  )
  const [userId, setUserId] = useState<string | null>(() =>
    getUserIdFromToken(localStorage.getItem(TOKEN_KEY)),
  )

  async function login(email: string, password: string) {
    const { token } = await loginRequest({ email, password })
    localStorage.setItem(TOKEN_KEY, token)
    setToken(token)
    setUserId(getUserIdFromToken(token))
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY)
    setToken(null)
    setUserId(null)
  }

  return (
    <AuthContext.Provider
      value={{ token, userId, isAuthenticated: token !== null, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}
