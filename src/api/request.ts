import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios'
import type { Result } from '@/types/api'
import { getToken, removeToken } from '@/utils/auth'

// 创建 Axios 实例
const request: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    const token = getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器
request.interceptors.response.use(
  (response: AxiosResponse<Result<unknown>>) => {
    const { code, message, data } = response.data

    // 200 表示成功
    if (code === 200) {
      return data
    }

    // 其他状态码表示失败
    console.error('API Error:', message)
    return Promise.reject(new Error(message))
  },
  (error) => {
    const { response } = error

    if (response?.status === 401) {
      // Token 过期，清除并跳转登录页
      removeToken()
      window.location.href = '/login'
    }

    console.error('HTTP Error:', response?.status || error.message)
    return Promise.reject(error)
  }
)

// 封装请求方法
export function get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
  return request.get(url, config).then((res) => res as T)
}

export function post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
  return request.post(url, data, config).then((res) => res as T)
}

export default request
