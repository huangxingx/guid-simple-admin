import { post, get } from './request'
import type { CountryCodeVO, PageVO, PageQuery } from '@/types/user'

export interface CountryCodeCreateParams {
  code: string
  nameZh: string
  nameEn: string
  callingCode?: string
  currencyCode?: string
  continent?: string
  sort?: number
  status?: number
}

export interface CountryCodeUpdateParams extends CountryCodeCreateParams {
  id: number
}

export interface CountryCodeQueryParams extends PageQuery {
  code?: string
  nameZh?: string
  nameEn?: string
  continent?: string
  status?: number
}

// 生成模拟国家码数据
const generateMockCountryCodes = (): CountryCodeVO[] => {
  return [
    { id: 1, code: 'US', nameZh: '美国', nameEn: 'United States', callingCode: '+1', currencyCode: 'USD', continent: '美洲', sort: 1, status: 1, createTime: '2024-01-01T00:00:00Z', updateTime: '2024-01-01T00:00:00Z' },
    { id: 2, code: 'CN', nameZh: '中国', nameEn: 'China', callingCode: '+86', currencyCode: 'CNY', continent: '亚洲', sort: 2, status: 1, createTime: '2024-01-01T00:00:00Z', updateTime: '2024-01-01T00:00:00Z' },
    { id: 3, code: 'JP', nameZh: '日本', nameEn: 'Japan', callingCode: '+81', currencyCode: 'JPY', continent: '亚洲', sort: 3, status: 1, createTime: '2024-01-01T00:00:00Z', updateTime: '2024-01-01T00:00:00Z' },
    { id: 4, code: 'KR', nameZh: '韩国', nameEn: 'South Korea', callingCode: '+82', currencyCode: 'KRW', continent: '亚洲', sort: 4, status: 1, createTime: '2024-01-01T00:00:00Z', updateTime: '2024-01-01T00:00:00Z' },
    { id: 5, code: 'GB', nameZh: '英国', nameEn: 'United Kingdom', callingCode: '+44', currencyCode: 'GBP', continent: '欧洲', sort: 5, status: 1, createTime: '2024-01-01T00:00:00Z', updateTime: '2024-01-01T00:00:00Z' },
    { id: 6, code: 'DE', nameZh: '德国', nameEn: 'Germany', callingCode: '+49', currencyCode: 'EUR', continent: '欧洲', sort: 6, status: 1, createTime: '2024-01-01T00:00:00Z', updateTime: '2024-01-01T00:00:00Z' },
    { id: 7, code: 'FR', nameZh: '法国', nameEn: 'France', callingCode: '+33', currencyCode: 'EUR', continent: '欧洲', sort: 7, status: 1, createTime: '2024-01-01T00:00:00Z', updateTime: '2024-01-01T00:00:00Z' },
    { id: 8, code: 'AU', nameZh: '澳大利亚', nameEn: 'Australia', callingCode: '+61', currencyCode: 'AUD', continent: '大洋洲', sort: 8, status: 1, createTime: '2024-01-01T00:00:00Z', updateTime: '2024-01-01T00:00:00Z' },
    { id: 9, code: 'CA', nameZh: '加拿大', nameEn: 'Canada', callingCode: '+1', currencyCode: 'CAD', continent: '美洲', sort: 9, status: 1, createTime: '2024-01-01T00:00:00Z', updateTime: '2024-01-01T00:00:00Z' },
    { id: 10, code: 'SG', nameZh: '新加坡', nameEn: 'Singapore', callingCode: '+65', currencyCode: 'SGD', continent: '亚洲', sort: 10, status: 1, createTime: '2024-01-01T00:00:00Z', updateTime: '2024-01-01T00:00:00Z' },
  ]
}

/**
 * 创建国家码
 */
export function createCountryCodeApi(data: CountryCodeCreateParams) {
  if (import.meta.env.DEV) {
    return Promise.resolve({
      id: Date.now(),
      ...data,
      createTime: new Date().toISOString(),
      updateTime: new Date().toISOString()
    } as CountryCodeVO)
  }
  return post<CountryCodeVO>('/country-codes', data)
}

/**
 * 删除国家码
 */
export function deleteCountryCodeApi(id: number) {
  if (import.meta.env.DEV) {
    return Promise.resolve()
  }
  return post<void>(`/country-codes/delete/${id}`)
}

/**
 * 批量删除国家码
 */
export function batchDeleteCountryCodesApi(ids: number[]) {
  if (import.meta.env.DEV) {
    return Promise.resolve()
  }
  return post<void>('/country-codes/batchDelete', ids)
}

/**
 * 更新国家码
 */
export function updateCountryCodeApi(data: CountryCodeUpdateParams) {
  if (import.meta.env.DEV) {
    return Promise.resolve({
      ...data,
      createTime: new Date().toISOString(),
      updateTime: new Date().toISOString()
    } as CountryCodeVO)
  }
  return post<CountryCodeVO>('/country-codes/update', data)
}

/**
 * 查询国家码详情
 */
export function getCountryCodeApi(id: number) {
  if (import.meta.env.DEV) {
    const mockData = generateMockCountryCodes()
    const item = mockData.find(i => i.id === id)
    if (item) {
      return Promise.resolve(item)
    }
    return Promise.reject(new Error('国家码不存在'))
  }
  return get<CountryCodeVO>(`/country-codes/${id}`)
}

/**
 * 分页查询国家码列表
 */
export function listCountryCodesApi(data: CountryCodeQueryParams) {
  if (import.meta.env.DEV) {
    const mockData = generateMockCountryCodes()
    let filtered = mockData

    if (data.code) {
      filtered = filtered.filter(i => i.code.includes(data.code!))
    }
    if (data.nameZh) {
      filtered = filtered.filter(i => i.nameZh.includes(data.nameZh!))
    }
    if (data.continent) {
      filtered = filtered.filter(i => i.continent === data.continent!)
    }

    const start = (data.current! - 1) * data.size!
    const end = start + data.size!

    return Promise.resolve({
      records: filtered.slice(start, end),
      total: filtered.length
    } as PageVO<CountryCodeVO>)
  }
  return post<PageVO<CountryCodeVO>>('/country-codes/list', data)
}
