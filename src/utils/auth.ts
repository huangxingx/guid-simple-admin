const TOKEN_KEY = 'access_token'
const USER_INFO_KEY = 'user_info'

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_INFO_KEY)
}

export function getUserInfo(): Record<string, unknown> | null {
  const str = localStorage.getItem(USER_INFO_KEY)
  return str ? JSON.parse(str) : null
}

export function setUserInfo(info: Record<string, unknown>): void {
  localStorage.setItem(USER_INFO_KEY, JSON.stringify(info))
}
