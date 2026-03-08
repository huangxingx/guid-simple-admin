import { describe, it, expect, beforeEach } from 'vitest'
import { getToken, setToken, removeToken, getUserInfo, setUserInfo } from '../../../src/utils/auth'

describe('auth utils', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('should set and get token', () => {
    const token = 'test_token_123'
    setToken(token)
    expect(getToken()).toBe(token)
  })

  it('should remove token', () => {
    setToken('test_token')
    removeToken()
    expect(getToken()).toBeNull()
  })

  it('should set and get user info', () => {
    const userInfo = { id: '1', username: 'admin' }
    setUserInfo(userInfo)
    expect(getUserInfo()).toEqual(userInfo)
  })

  it('should remove user info when logout', () => {
    setToken('token')
    setUserInfo({ id: '1' })
    removeToken()
    expect(getToken()).toBeNull()
    expect(getUserInfo()).toBeNull()
  })
})
