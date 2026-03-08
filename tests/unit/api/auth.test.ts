import { describe, it, expect, vi, beforeEach } from 'vitest'
import axios from 'axios'
import { loginApi, logoutApi, refreshApi, getUserInfoApi } from '../../../src/api/auth'

vi.mock('axios')

describe('auth api', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should login successfully', async () => {
    const mockData = { accessToken: 'test_token', expiresIn: 3600 }
    ;(axios.post as any).mockResolvedValue({ data: { code: 200, data: mockData } })

    const result = await loginApi({ username: 'admin', password: 'admin123' })
    expect(axios.post).toHaveBeenCalledWith('/api/auth/login', { username: 'admin', password: 'admin123' })
    expect(result).toEqual(mockData)
  })

  it('should logout successfully', async () => {
    ;(axios.post as any).mockResolvedValue({ data: { code: 200, data: null } })

    await logoutApi()
    expect(axios.post).toHaveBeenCalledWith('/api/auth/logout')
  })

  it('should refresh token successfully', async () => {
    const mockData = { accessToken: 'new_token', expiresIn: 3600 }
    ;(axios.post as any).mockResolvedValue({ data: { code: 200, data: mockData } })

    const result = await refreshApi('refresh_token')
    expect(axios.post).toHaveBeenCalledWith('/api/auth/refresh', { refreshToken: 'refresh_token' })
    expect(result).toEqual(mockData)
  })

  it('should get user info successfully', async () => {
    const mockData = { id: '1', username: 'admin' }
    ;(axios.post as any).mockResolvedValue({ data: { code: 200, data: mockData } })

    const result = await getUserInfoApi()
    expect(axios.post).toHaveBeenCalledWith('/api/auth/userInfo')
    expect(result).toEqual(mockData)
  })
})
