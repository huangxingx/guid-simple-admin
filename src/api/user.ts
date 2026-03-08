import { post, get } from './request'
import type { UserVO, PageVO, PageQuery } from '@/types/user'

export interface UserCreateParams {
  username: string
  email?: string
  phone?: string
  status?: number
}

export interface UserUpdateParams extends UserCreateParams {
  id: number
}

export interface UserQueryParams extends PageQuery {
  username?: string
  status?: number
}

// 生成模拟用户数据
const generateMockUsers = (): UserVO[] => {
  return Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    username: `user${i + 1}`,
    email: `user${i + 1}@example.com`,
    phone: `138${String(i).padStart(8, '0')}`,
    status: i % 5 === 0 ? 0 : 1,
    createTime: new Date(Date.now() - i * 86400000).toISOString(),
    updateTime: new Date().toISOString()
  }))
}

/**
 * 创建用户
 */
export function createUserApi(data: UserCreateParams) {
  if (import.meta.env.DEV) {
    return Promise.resolve({
      id: Date.now(),
      ...data,
      createTime: new Date().toISOString(),
      updateTime: new Date().toISOString()
    } as UserVO)
  }
  return post<UserVO>('/users', data)
}

/**
 * 删除用户
 */
export function deleteUserApi(id: number) {
  if (import.meta.env.DEV) {
    return Promise.resolve()
  }
  return post<void>(`/users/delete/${id}`)
}

/**
 * 批量删除用户
 */
export function batchDeleteUsersApi(ids: number[]) {
  if (import.meta.env.DEV) {
    return Promise.resolve()
  }
  return post<void>('/users/batchDelete', ids)
}

/**
 * 更新用户
 */
export function updateUserApi(data: UserUpdateParams) {
  if (import.meta.env.DEV) {
    return Promise.resolve({
      ...data,
      createTime: new Date().toISOString(),
      updateTime: new Date().toISOString()
    } as UserVO)
  }
  return post<UserVO>('/users/update', data)
}

/**
 * 查询用户详情
 */
export function getUserApi(id: number) {
  if (import.meta.env.DEV) {
    return Promise.resolve({
      id,
      username: `user${id}`,
      email: `user${id}@example.com`,
      phone: `138${String(id).padStart(8, '0')}`,
      status: 1,
      createTime: new Date().toISOString(),
      updateTime: new Date().toISOString()
    } as UserVO)
  }
  return get<UserVO>(`/users/${id}`)
}

/**
 * 分页查询用户列表
 */
export function listUsersApi(data: UserQueryParams) {
  if (import.meta.env.DEV) {
    const mockUsers = generateMockUsers()
    let filtered = mockUsers

    if (data.username) {
      filtered = filtered.filter(u => u.username.includes(data.username!))
    }
    if (data.status !== undefined) {
      filtered = filtered.filter(u => u.status === data.status)
    }

    const start = (data.current! - 1) * data.size!
    const end = start + data.size!

    return Promise.resolve({
      records: filtered.slice(start, end),
      total: filtered.length
    } as PageVO<UserVO>)
  }
  return post<PageVO<UserVO>>('/users/list', data)
}
