import axios from 'axios'

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResult {
  accessToken: string
  expiresIn: number
}

export interface UserInfo {
  id: string
  username: string
  realName: string
  avatar: string
  roles: string[]
  [key: string]: any
}

export function loginApi(params: LoginParams): Promise<LoginResult> {
  // 开发模式下返回模拟数据
  if (import.meta.env.DEV) {
    return Promise.resolve({
      accessToken: 'dev-token-' + Date.now(),
      expiresIn: 7200
    })
  }
  return axios.post('/api/auth/login', params).then(res => res.data.data)
}

export function logoutApi(): Promise<void> {
  // 开发模式下直接返回成功
  if (import.meta.env.DEV) {
    return Promise.resolve()
  }
  return axios.post('/api/auth/logout').then(res => res.data.data)
}

export function refreshApi(refreshToken: string): Promise<LoginResult> {
  if (import.meta.env.DEV) {
    return Promise.resolve({
      accessToken: 'dev-token-' + Date.now(),
      expiresIn: 7200
    })
  }
  return axios.post('/api/auth/refresh', { refreshToken }).then(res => res.data.data)
}

export function getUserInfoApi(): Promise<UserInfo> {
  // 开发模式下返回模拟用户信息
  if (import.meta.env.DEV) {
    return Promise.resolve({
      id: '1',
      username: 'admin',
      realName: '管理员',
      avatar: '',
      roles: ['admin']
    })
  }
  return axios.post('/api/auth/userInfo').then(res => res.data.data)
}

export function getCodesApi(): Promise<string[]> {
  if (import.meta.env.DEV) {
    return Promise.resolve(['code1', 'code2'])
  }
  return axios.post('/api/auth/codes').then(res => res.data.data)
}
