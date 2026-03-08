# Vue 3 简化管理后台实现计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 创建一个简化的 Vue 3 + Ant Design Vue 管理后台前端，替代复杂的 Vben Admin monorepo 架构。

**Architecture:** 单一 Vue 3 应用，使用 Vite 构建，按需引入 Ant Design Vue 组件，通过 Axios 连接 Java Spring Boot 后端 API。

**Tech Stack:** Vue 3.4 + TypeScript + Vite 5 + Ant Design Vue 5 + Vue Router 4 + Pinia 2 + Axios 1 + Vue I18n 9 + Vitest + Playwright

---

## 后端 API 接口梳理

### 认证相关 (`/api/auth`)
- `POST /api/auth/login` - 用户登录，请求：`{username, password}`，响应：`{accessToken, expiresIn}`
- `POST /api/auth/logout` - 用户登出
- `POST /api/auth/refresh` - 刷新令牌
- `POST /api/auth/codes` - 获取权限码
- `POST /api/auth/userInfo` - 获取用户信息

### 用户管理 (`/api/users`)
- `POST /api/users` - 创建用户
- `POST /api/users/delete/{id}` - 删除用户
- `POST /api/users/batchDelete` - 批量删除
- `POST /api/users/update` - 更新用户
- `GET /api/users/{id}` - 查询详情
- `POST /api/users/list` - 分页查询

### 国家码管理 (`/api/country-codes`)
- `POST /api/country-codes` - 创建国家码，请求：`{code, nameZh, nameEn, callingCode, currencyCode, continent, sort, status}`
- `POST /api/country-codes/delete/{id}` - 删除国家码
- `POST /api/country-codes/batchDelete` - 批量删除
- `POST /api/country-codes/update` - 更新国家码
- `GET /api/country-codes/{id}` - 查询详情
- `POST /api/country-codes/list` - 分页查询

### 通用响应格式
```typescript
interface Result<T> {
  code: number;      // 200 成功
  message: string;
  data: T;
}
```

---

## 任务清单

### Task 1: 创建项目骨架

**Files:**
- Create: `guid-simple-admin/package.json`
- Create: `guid-simple-admin/tsconfig.json`
- Create: `guid-simple-admin/vite.config.ts`
- Create: `guid-simple-admin/index.html`
- Create: `guid-simple-admin/.env.development`
- Create: `guid-simple-admin/.env.production`

**Step 1: 创建 package.json**

```json
{
  "name": "guid-simple-admin",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vue-tsc && vite build",
    "preview": "vite preview",
    "test:unit": "vitest run",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "vue": "^3.4.0",
    "vue-router": "^4.2.5",
    "pinia": "^2.1.7",
    "axios": "^1.6.0",
    "ant-design-vue": "^5.0.0",
    "vue-i18n": "^9.8.0",
    "dayjs": "^1.11.10"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0.0",
    "@vitejs/plugin-vue-jsx": "^3.1.0",
    "typescript": "^5.3.0",
    "vite": "^5.0.0",
    "vue-tsc": "^1.8.0",
    "@types/node": "^20.10.0",
    "vitest": "^1.0.0",
    "@vue/test-utils": "^2.4.0",
    "happy-dom": "^12.0.0",
    "@playwright/test": "^1.40.0",
    "less": "^4.2.0",
    "unplugin-vue-components": "^0.26.0",
    "ant-design-vue-theme-editor": "^1.0.0"
  }
}
```

**Step 2: 创建 tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "module": "ESNext",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "preserve",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src/**/*.ts", "src/**/*.tsx", "src/**/*.vue"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

**Step 3: 创建 vite.config.ts**

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue(), vueJsx()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  },
  test: {
    globals: true,
    environment: 'happy-dom'
  }
})
```

**Step 4: 创建 index.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>GUID 管理后台</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

**Step 5: 创建环境变量文件**

`.env.development`:
```
VITE_API_BASE_URL=/api
VITE_APP_TITLE=GUID 管理后台 - 开发
```

`.env.production`:
```
VITE_API_BASE_URL=/api
VITE_APP_TITLE=GUID 管理后台
```

**Step 6: 安装依赖**

```bash
cd guid-simple-admin
pnpm install
```

Expected: Dependencies installed successfully

**Step 7: Commit**

```bash
git add .
git commit -m "feat: initialize Vue 3 + Vite project structure"
```

---

### Task 2: 创建基础类型定义

**Files:**
- Create: `guid-simple-admin/src/types/api.d.ts`
- Create: `guid-simple-admin/src/types/user.d.ts`
- Create: `guid-simple-admin/src/types/global.d.ts`

**Step 1: 创建 API 响应类型 `src/types/api.d.ts`**

```typescript
export interface Result<T> {
  code: number;
  message: string;
  data: T;
}

export interface PageVO<T> {
  current: number;
  size: number;
  total: number;
  records: T[];
  pages: number;
}

export interface PageQuery {
  current?: number;
  size?: number;
}
```

**Step 2: 创建用户类型 `src/types/user.d.ts`**

```typescript
export interface UserVO {
  id: number;
  username: string;
  email: string | null;
  phone: string | null;
  status: number; // 0-禁用，1-正常
  statusDesc?: string;
  createTime: string;
  updateTime: string;
}

export interface UserInfo {
  id: string;
  userId: string;
  username: string;
  realName: string;
  email: string;
  avatar: string;
  homePath: string;
  roles: string[];
  introduction: string;
}

export interface LoginParams {
  username: string;
  password: string;
}

export interface LoginResult {
  accessToken: string;
  expiresIn: number;
}

export interface CountryCodeVO {
  id: number;
  code: string;
  nameZh: string;
  nameEn: string;
  callingCode: string | null;
  currencyCode: string | null;
  continent: string | null;
  sort: number;
  status: number;
  statusDesc?: string;
  createTime: string;
  updateTime: string;
}
```

**Step 3: 创建全局类型 `src/types/global.d.ts`**

```typescript
import type { Result } from './api'

declare global {
  interface Window {
    __APP_NAME__: string;
  }
}

export {}
```

**Step 4: Commit**

```bash
git add src/types/
git commit -m "feat: add TypeScript type definitions"
```

---

### Task 3: 创建 Axios 请求封装

**Files:**
- Create: `guid-simple-admin/src/api/request.ts`
- Create: `guid-simple-admin/src/api/auth.ts`
- Create: `guid-simple-admin/src/api/user.ts`
- Create: `guid-simple-admin/src/api/country-code.ts`
- Create: `guid-simple-admin/src/utils/auth.ts`

**Step 1: 创建 Axios 实例 `src/api/request.ts`**

```typescript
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
```

**Step 2: 创建认证工具 `src/utils/auth.ts`**

```typescript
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
```

**Step 3: 创建认证 API `src/api/auth.ts`**

```typescript
import { post } from './request'
import type { Result, LoginResult, UserInfo } from '@/types/user'

/**
 * 用户登录
 */
export function loginApi(data: { username: string; password: string }) {
  return post<LoginResult>('/auth/login', data)
}

/**
 * 用户登出
 */
export function logoutApi() {
  return post<void>('/auth/logout')
}

/**
 * 获取用户信息
 */
export function getUserInfoApi() {
  return post<UserInfo>('/auth/userInfo')
}

/**
 * 获取权限码
 */
export function getAccessCodesApi() {
  return post<string[]>('/auth/codes')
}
```

**Step 4: 创建用户 API `src/api/user.ts`**

```typescript
import { post, get } from './request'
import type { UserVO, PageVO, PageQuery } from '@/types/api'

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

/**
 * 创建用户
 */
export function createUserApi(data: UserCreateParams) {
  return post<UserVO>('/users', data)
}

/**
 * 删除用户
 */
export function deleteUserApi(id: number) {
  return post<void>(`/users/delete/${id}`)
}

/**
 * 批量删除用户
 */
export function batchDeleteUsersApi(ids: number[]) {
  return post<void>('/users/batchDelete', ids)
}

/**
 * 更新用户
 */
export function updateUserApi(data: UserUpdateParams) {
  return post<UserVO>('/users/update', data)
}

/**
 * 查询用户详情
 */
export function getUserApi(id: number) {
  return get<UserVO>(`/users/${id}`)
}

/**
 * 分页查询用户列表
 */
export function listUsersApi(data: UserQueryParams) {
  return post<PageVO<UserVO>>('/users/list', data)
}
```

**Step 5: 创建国家码 API `src/api/country-code.ts`**

```typescript
import { post, get } from './request'
import type { CountryCodeVO, PageVO, PageQuery } from '@/types/api'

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

/**
 * 创建国家码
 */
export function createCountryCodeApi(data: CountryCodeCreateParams) {
  return post<CountryCodeVO>('/country-codes', data)
}

/**
 * 删除国家码
 */
export function deleteCountryCodeApi(id: number) {
  return post<void>(`/country-codes/delete/${id}`)
}

/**
 * 批量删除国家码
 */
export function batchDeleteCountryCodesApi(ids: number[]) {
  return post<void>('/country-codes/batchDelete', ids)
}

/**
 * 更新国家码
 */
export function updateCountryCodeApi(data: CountryCodeUpdateParams) {
  return post<CountryCodeVO>('/country-codes/update', data)
}

/**
 * 查询国家码详情
 */
export function getCountryCodeApi(id: number) {
  return get<CountryCodeVO>(`/country-codes/${id}`)
}

/**
 * 分页查询国家码列表
 */
export function listCountryCodesApi(data: CountryCodeQueryParams) {
  return post<PageVO<CountryCodeVO>>('/country-codes/list', data)
}
```

**Step 6: Commit**

```bash
git add src/api/ src/utils/auth.ts
git commit -m "feat: add Axios request wrapper and API modules"
```

---

### Task 4: 配置 Vue Router 和路由守卫

**Files:**
- Create: `guid-simple-admin/src/router/index.ts`
- Create: `guid-simple-admin/src/router/routes.ts`
- Create: `guid-simple-admin/src/router/guard.ts`

**Step 1: 创建路由配置 `src/router/index.ts`**

```typescript
import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export function setupRouter(app: any) {
  app.use(router)
}
```

**Step 2: 创建路由定义 `src/router/routes.ts`**

```typescript
import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('@/layouts/BasicLayout.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '首页' }
      },
      {
        path: 'users',
        name: 'UserManagement',
        component: () => import('@/views/user/index.vue'),
        meta: { title: '用户管理' }
      },
      {
        path: 'country-codes',
        name: 'CountryCodeManagement',
        component: () => import('@/views/country-code/index.vue'),
        meta: { title: '国家码管理' }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/login'
  }
]
```

**Step 3: 创建路由守卫 `src/router/guard.ts`**

```typescript
import type { Router } from 'vue-router'
import { getToken } from '@/utils/auth'

export function setupRouterGuard(router: Router) {
  const whiteList = ['/login']

  router.beforeEach(async (to, from, next) => {
    const token = getToken()

    if (token) {
      // 已登录
      if (to.path === '/login') {
        next({ path: '/' })
      } else {
        next()
      }
    } else {
      // 未登录
      if (whiteList.includes(to.path)) {
        next()
      } else {
        next(`/login?redirect=${to.path}`)
      }
    }
  })

  router.afterEach((to) => {
    document.title = `${to.meta.title || 'GUID'} - ${import.meta.env.VITE_APP_TITLE || '管理后台'}`
  })
}
```

**Step 4: 修改 main.ts 使用路由**

```typescript
import { createApp } from 'vue'
import App from './App.vue'
import { router, setupRouter } from './router'
import { setupRouterGuard } from './router/guard'

const app = createApp(App)
setupRouter(app)
setupRouterGuard(router)
app.mount('#app')
```

**Step 5: Commit**

```bash
git add src/router/
git commit -m "feat: add Vue Router with authentication guard"
```

---

### Task 5: 配置 Pinia Store

**Files:**
- Create: `guid-simple-admin/src/stores/index.ts`
- Create: `guid-simple-admin/src/stores/user.ts`
- Create: `guid-simple-admin/src/stores/app.ts`

**Step 1: 创建 Store 导出 `src/stores/index.ts`**

```typescript
import { createPinia } from 'pinia'

export const pinia = createPinia()

export function setupStore(app: any) {
  app.use(pinia)
}

export * from './user'
export * from './app'
```

**Step 2: 创建用户 Store `src/stores/user.ts`**

```typescript
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { loginApi, logoutApi, getUserInfoApi } from '@/api/auth'
import { setToken, removeToken, setUserInfo, getUserInfo } from '@/utils/auth'

export interface UserInfo {
  id: string
  username: string
  realName: string
  roles: string[]
  avatar: string
}

export const useUserStore = defineStore('user', () => {
  const token = ref<string>('')
  const userInfo = ref<UserInfo | null>(null)

  // 初始化时从 localStorage 恢复
  const initUser = () => {
    const storedToken = localStorage.getItem('access_token')
    const storedInfo = localStorage.getItem('user_info')
    if (storedToken) token.value = storedToken
    if (storedInfo) userInfo.value = JSON.parse(storedInfo)
  }

  // 登录
  const login = async (params: { username: string; password: string }) => {
    const result = await loginApi(params)
    token.value = result.accessToken
    setToken(result.accessToken)
    return result
  }

  // 获取用户信息
  const getUserInfo = async () => {
    const result = await getUserInfoApi()
    userInfo.value = result as unknown as UserInfo
    setUserInfo(result)
    return result
  }

  // 登出
  const logout = async () => {
    await logoutApi()
    token.value = ''
    userInfo.value = null
    removeToken()
  }

  return {
    token,
    userInfo,
    initUser,
    login,
    getUserInfo,
    logout
  }
})
```

**Step 3: 创建应用 Store `src/stores/app.ts`**

```typescript
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const locale = ref('zh-CN')
  const collapsed = ref(false)
  const theme = ref('light')

  const setLocale = (val: string) => {
    locale.value = val
  }

  const setCollapsed = (val: boolean) => {
    collapsed.value = val
  }

  const setTheme = (val: 'light' | 'dark') => {
    theme.value = val
  }

  return {
    locale,
    collapsed,
    theme,
    setLocale,
    setCollapsed,
    setTheme
  }
})
```

**Step 4: Commit**

```bash
git add src/stores/
git commit -m "feat: add Pinia stores for user and app state"
```

---

### Task 6: 配置 Vue I18n 国际化

**Files:**
- Create: `guid-simple-admin/src/locales/index.ts`
- Create: `guid-simple-admin/src/locales/zh-CN.ts`
- Create: `guid-simple-admin/src/locales/en-US.ts`

**Step 1: 创建中文语言包 `src/locales/zh-CN.ts`**

```typescript
export default {
  common: {
    confirm: '确定',
    cancel: '取消',
    submit: '提交',
    back: '返回',
    search: '搜索',
    reset: '重置',
    create: '新增',
    edit: '编辑',
    delete: '删除',
    action: '操作',
    loading: '加载中...',
    success: '成功',
    failed: '失败'
  },
  login: {
    title: '用户登录',
    username: '用户名',
    password: '密码',
    remember: '记住我',
    forget: '忘记密码',
    submit: '登录',
    placeholder: {
      username: '请输入用户名',
      password: '请输入密码'
    }
  },
  layout: {
    dashboard: '首页',
    userManagement: '用户管理',
    logout: '退出登录',
    profile: '个人中心',
    settings: '系统设置'
  },
  user: {
    title: '用户管理',
    create: '新增用户',
    edit: '编辑用户',
    delete: '删除用户',
    batchDelete: '批量删除',
    username: '用户名',
    email: '邮箱',
    phone: '手机号',
    status: '状态',
    statusNormal: '正常',
    statusDisabled: '禁用',
    createTime: '创建时间',
    action: '操作',
    placeholder: {
      username: '请输入用户名',
      email: '请输入邮箱',
      phone: '请输入手机号'
    }
  },
  message: {
    loginSuccess: '登录成功',
    loginFailed: '登录失败',
    logoutSuccess: '退出成功',
    createSuccess: '创建成功',
    updateSuccess: '更新成功',
    deleteSuccess: '删除成功',
    confirmDelete: '确定要删除吗？'
  }
}
```

**Step 2: 创建英文语言包 `src/locales/en-US.ts`**

```typescript
export default {
  common: {
    confirm: 'Confirm',
    cancel: 'Cancel',
    submit: 'Submit',
    back: 'Back',
    search: 'Search',
    reset: 'Reset',
    create: 'Create',
    edit: 'Edit',
    delete: 'Delete',
    action: 'Action',
    loading: 'Loading...',
    success: 'Success',
    failed: 'Failed'
  },
  login: {
    title: 'User Login',
    username: 'Username',
    password: 'Password',
    remember: 'Remember Me',
    forget: 'Forget Password',
    submit: 'Login',
    placeholder: {
      username: 'Please enter username',
      password: 'Please enter password'
    }
  },
  layout: {
    dashboard: 'Dashboard',
    userManagement: 'User Management',
    logout: 'Logout',
    profile: 'Profile',
    settings: 'Settings'
  },
  user: {
    title: 'User Management',
    create: 'Create User',
    edit: 'Edit User',
    delete: 'Delete User',
    batchDelete: 'Batch Delete',
    username: 'Username',
    email: 'Email',
    phone: 'Phone',
    status: 'Status',
    statusNormal: 'Normal',
    statusDisabled: 'Disabled',
    createTime: 'Create Time',
    action: 'Action',
    placeholder: {
      username: 'Please enter username',
      email: 'Please enter email',
      phone: 'Please enter phone'
    }
  },
  message: {
    loginSuccess: 'Login successful',
    loginFailed: 'Login failed',
    logoutSuccess: 'Logout successful',
    createSuccess: 'Create successful',
    updateSuccess: 'Update successful',
    deleteSuccess: 'Delete successful',
    confirmDelete: 'Are you sure to delete?'
  }
}
```

**Step 3: 创建 i18n 配置 `src/locales/index.ts`**

```typescript
import { createI18n } from 'vue-i18n'
import zhCN from './zh-CN'
import enUS from './en-US'

const messages = {
  'zh-CN': zhCN,
  'en-US': enUS
}

export const i18n = createI18n({
  legacy: false,
  locale: 'zh-CN',
  fallbackLocale: 'zh-CN',
  messages
})

export function setupI18n(app: any) {
  app.use(i18n)
}

export { zhCN, enUS }
```

**Step 4: Commit**

```bash
git add src/locales/
git commit -m "feat: add Vue I18n internationalization"
```

---

### Task 7: 创建基础布局组件

**Files:**
- Create: `guid-simple-admin/src/layouts/BasicLayout.vue`
- Create: `guid-simple-admin/src/layouts/UserLayout.vue`
- Create: `guid-simple-admin/src/App.vue`
- Create: `guid-simple-admin/src/main.ts`

**Step 1: 创建主布局 `src/layouts/BasicLayout.vue`**

```vue
<template>
  <a-layout class="basic-layout">
    <a-layout-sider v-model:collapsed="collapsed" collapsible>
      <div class="logo">GUID Admin</div>
      <a-menu v-model:selectedKeys="selectedKeys" theme="dark" mode="inline">
        <a-menu-item key="dashboard" @click="$router.push('/')">
          <HomeOutlined />
          <span>{{ t('layout.dashboard') }}</span>
        </a-menu-item>
        <a-menu-item key="users" @click="$router.push('/users')">
          <UserOutlined />
          <span>{{ t('layout.userManagement') }}</span>
        </a-menu-item>
        <a-menu-item key="country-codes" @click="$router.push('/country-codes')">
          <GlobeOutlined />
          <span>国家码管理</span>
        </a-menu-item>
      </a-menu>
    </a-layout-sider>
    <a-layout>
      <a-layout-header class="header">
        <div class="header-left">
          <MenuFoldOutlined v-if="collapsed" @click="collapsed = !collapsed" />
          <MenuUnfoldOutlined v-else @click="collapsed = !collapsed" />
        </div>
        <div class="header-right">
          <a-dropdown>
            <span class="user-info">
              <a-avatar :size="32">{{ userStore.userInfo?.username?.[0]?.toUpperCase() }}</a-avatar>
              <span class="username">{{ userStore.userInfo?.realName }}</span>
            </span>
            <template #overlay>
              <a-menu>
                <a-menu-item key="logout" @click="handleLogout">
                  {{ t('layout.logout') }}
                </a-menu-item>
              </a-menu>
            </template>
          </a-dropdown>
        </div>
      </a-layout-header>
      <a-layout-content class="content">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import {
  HomeOutlined,
  UserOutlined,
  GlobeOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined
} from '@ant-design/icons-vue'
import { useUserStore } from '@/stores/user'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const { t } = useI18n()
const userStore = useUserStore()
const appStore = useAppStore()

const collapsed = ref(false)
const selectedKeys = ref(['dashboard'])

const handleLogout = async () => {
  await userStore.logout()
  router.push('/login')
}
</script>

<style scoped lang="less">
.basic-layout {
  min-height: 100vh;
}

.logo {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 18px;
  font-weight: bold;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  padding: 0 24px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
}

.header-left, .header-right {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.username {
  margin-left: 8px;
}

.content {
  margin: 24px;
  padding: 24px;
  background: #fff;
  min-height: 280px;
}
</style>
```

**Step 2: 创建登录布局 `src/layouts/UserLayout.vue`**

```vue
<template>
  <div class="user-layout">
    <router-view />
  </div>
</template>

<style scoped lang="less">
.user-layout {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
```

**Step 3: 创建根组件 `src/App.vue`**

```vue
<template>
  <a-config-provider :locale="antdLocale">
    <router-view />
  </a-config-provider>
</template>

<script setup lang="ts">
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import enUS from 'ant-design-vue/es/locale/en_US'
import { computed } from 'vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()

const antdLocale = computed(() => {
  return appStore.locale === 'zh-CN' ? zhCN : enUS
})
</script>
```

**Step 4: 创建入口文件 `src/main.ts`**

```typescript
import { createApp } from 'vue'
import App from './App.vue'
import { router, setupRouter } from './router'
import { setupRouterGuard } from './router/guard'
import { setupStore } from './stores'
import { setupI18n } from './locales'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'

const app = createApp(App)

// 安装插件
setupStore(app)
setupRouter(app)
setupRouterGuard(router)
setupI18n(app)
app.use(Antd)

app.mount('#app')
```

**Step 5: Commit**

```bash
git add src/layouts/ src/App.vue src/main.ts
git commit -m "feat: add basic layout components"
```

---

### Task 8: 创建登录页面

**Files:**
- Create: `guid-simple-admin/src/views/login/index.vue`

**Step 1: 创建登录页面**

```vue
<template>
  <a-card class="login-card" :bordered="false">
    <div class="login-header">
      <h2>{{ t('login.title') }}</h2>
    </div>
    <a-form
      ref="formRef"
      :model="formState"
      :rules="rules"
      @finish="handleLogin"
      layout="vertical"
    >
      <a-form-item name="username" :label="t('login.username')">
        <a-input
          v-model:value="formState.username"
          :placeholder="t('login.placeholder.username')"
          size="large"
        >
          <template #prefix>
            <UserOutlined />
          </template>
        </a-input>
      </a-form-item>
      <a-form-item name="password" :label="t('login.password')">
        <a-input-password
          v-model:value="formState.password"
          :placeholder="t('login.placeholder.password')"
          size="large"
        >
          <template #prefix>
            <LockOutlined />
          </template>
        </a-input-password>
      </a-form-item>
      <a-form-item>
        <a-button
          type="primary"
          htmlType="submit"
          :loading="loading"
          block
          size="large"
        >
          {{ t('login.submit') }}
        </a-button>
      </a-form-item>
    </a-form>
  </a-card>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { message } from 'ant-design-vue'
import { UserOutlined, LockOutlined } from '@ant-design/icons-vue'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const route = useRoute()
const { t } = useI18n()
const userStore = useUserStore()

const formRef = ref()
const loading = ref(false)

const formState = reactive({
  username: 'admin',
  password: 'admin123'
})

const rules = {
  username: [
    { required: true, message: t('login.placeholder.username'), trigger: 'blur' }
  ],
  password: [
    { required: true, message: t('login.placeholder.password'), trigger: 'blur' },
    { min: 6, message: '密码至少 6 位', trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  loading.value = true
  try {
    await userStore.login(formState)
    await userStore.getUserInfo()
    message.success(t('message.loginSuccess'))

    // 跳转
    const redirect = route.query.redirect as string
    router.push(redirect || '/')
  } catch (error: any) {
    message.error(error.message || t('message.loginFailed'))
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="less">
.login-card {
  width: 400px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.login-header {
  text-align: center;
  margin-bottom: 32px;

  h2 {
    margin: 0;
    color: #333;
  }
}
</style>
```

**Step 2: Commit**

```bash
git add src/views/login/
git commit -m "feat: add login page"
```

---

### Task 9: 创建用户管理页面

**Files:**
- Create: `guid-simple-admin/src/views/user/index.vue`

**Step 1: 创建用户管理页面（包含列表、搜索、创建、编辑、删除）**

```vue
<template>
  <div class="user-management">
    <!-- 搜索栏 -->
    <a-card :bordered="false" class="search-card">
      <a-form layout="inline" :model="searchForm">
        <a-form-item label="用户名">
          <a-input
            v-model:value="searchForm.username"
            placeholder="请输入用户名"
            allow-clear
          />
        </a-form-item>
        <a-form-item label="状态">
          <a-select
            v-model:value="searchForm.status"
            placeholder="请选择状态"
            allow-clear
            style="width: 120px"
          >
            <a-select-option :value="1">正常</a-select-option>
            <a-select-option :value="0">禁用</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item>
          <a-space>
            <a-button type="primary" @click="handleSearch">
              <SearchOutlined /> 搜索
            </a-button>
            <a-button @click="handleReset">
              <ReloadOutlined /> 重置
            </a-button>
          </a-space>
        </a-form-item>
      </a-form>
    </a-card>

    <!-- 数据表格 -->
    <a-card :bordered="false" class="table-card">
      <template #title>
        <a-space>
          <a-button type="primary" @click="handleCreate">
            <PlusOutlined /> 新增用户
          </a-button>
          <a-button danger :disabled="!selectedRowKeys.length" @click="handleBatchDelete">
            <DeleteOutlined /> 批量删除
          </a-button>
        </a-space>
      </template>

      <a-table
        :columns="columns"
        :data-source="tableData"
        :loading="loading"
        :pagination="pagination"
        :row-selection="{ selectedRowKeys, onChange: onSelectChange }"
        :row-key="'id'"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-tag :color="record.status === 1 ? 'green' : 'red'">
              {{ record.status === 1 ? '正常' : '禁用' }}
            </a-tag>
          </template>
          <template v-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="handleEdit(record)">编辑</a-button>
              <a-popconfirm
                title="确定删除此用户吗？"
                @confirm="handleDelete(record.id)"
              >
                <a-button type="link" size="small" danger>删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 创建/编辑对话框 -->
    <a-modal
      v-model:open="modalVisible"
      :title="modalTitle"
      :confirm-loading="modalLoading"
      @ok="handleModalOk"
      @cancel="handleModalCancel"
    >
      <a-form
        ref="modalFormRef"
        :model="modalForm"
        :label-col="{ span: 6 }"
        :wrapper-col="{ span: 16 }"
      >
        <a-form-item
          label="用户名"
          name="username"
          :rules="[{ required: true, message: '用户名不能为空' }]"
        >
          <a-input v-model:value="modalForm.username" placeholder="请输入用户名" />
        </a-form-item>
        <a-form-item label="邮箱" name="email" :rules="[{ type: 'email' }]">
          <a-input v-model:value="modalForm.email" placeholder="请输入邮箱" />
        </a-form-item>
        <a-form-item label="手机号" name="phone" :rules="[{ pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确' }]">
          <a-input v-model:value="modalForm.phone" placeholder="请输入手机号" />
        </a-form-item>
        <a-form-item label="状态" name="status">
          <a-radio-group v-model:value="modalForm.status">
            <a-radio :value="1">正常</a-radio>
            <a-radio :value="0">禁用</a-radio>
          </a-radio-group>
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { message, type FormInstance } from 'ant-design-vue'
import {
  SearchOutlined,
  ReloadOutlined,
  PlusOutlined,
  DeleteOutlined
} from '@ant-design/icons-vue'
import {
  listUsersApi,
  createUserApi,
  updateUserApi,
  deleteUserApi,
  batchDeleteUsersApi,
  type UserVO,
  type UserCreateParams,
  type UserUpdateParams
} from '@/api/user'

interface TableItem extends UserVO {}

const loading = ref(false)
const tableData = ref<TableItem[]>([])
const selectedRowKeys = ref<React.Key[]>([])
const modalVisible = ref(false)
const modalLoading = ref(false)
const modalTitle = ref('新增用户')
const modalFormRef = ref<FormInstance>()

const searchForm = reactive({
  username: '',
  status: undefined as number | undefined
})

const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number) => `共 ${total} 条`
})

const columns = [
  { title: 'ID', dataIndex: 'id', key: 'id', width: 180 },
  { title: '用户名', dataIndex: 'username', key: 'username' },
  { title: '邮箱', dataIndex: 'email', key: 'email' },
  { title: '手机号', dataIndex: 'phone', key: 'phone' },
  { title: '状态', dataIndex: 'status', key: 'status', width: 80 },
  { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 180 },
  { title: '操作', key: 'action', width: 150, fixed: 'right' }
]

const modalForm = reactive<UserCreateParams & { id?: number }>({
  username: '',
  email: '',
  phone: '',
  status: 1
})

const fetchData = async () => {
  loading.value = true
  try {
    const res = await listUsersApi({
      current: pagination.current,
      size: pagination.pageSize,
      username: searchForm.username,
      status: searchForm.status
    })
    tableData.value = res.records
    pagination.total = res.total
  } catch (error: any) {
    message.error(error.message || '加载失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.current = 1
  fetchData()
}

const handleReset = () => {
  searchForm.username = ''
  searchForm.status = undefined
  handleSearch()
}

const handleTableChange = (pag: any) => {
  pagination.current = pag.current
  pagination.pageSize = pag.pageSize
  fetchData()
}

const onSelectChange = (keys: React.Key[]) => {
  selectedRowKeys.value = keys
}

const handleCreate = () => {
  modalTitle.value = '新增用户'
  Object.assign(modalForm, { username: '', email: '', phone: '', status: 1 })
  modalVisible.value = true
}

const handleEdit = (record: TableItem) => {
  modalTitle.value = '编辑用户'
  Object.assign(modalForm, {
    id: record.id,
    username: record.username,
    email: record.email || '',
    phone: record.phone || '',
    status: record.status
  })
  modalVisible.value = true
}

const handleDelete = async (id: number) => {
  try {
    await deleteUserApi(id)
    message.success('删除成功')
    fetchData()
  } catch (error: any) {
    message.error(error.message || '删除失败')
  }
}

const handleBatchDelete = async () => {
  try {
    await batchDeleteUsersApi(selectedRowKeys.value as number[])
    message.success('批量删除成功')
    selectedRowKeys.value = []
    fetchData()
  } catch (error: any) {
    message.error(error.message || '批量删除失败')
  }
}

const handleModalOk = async () => {
  try {
    await modalFormRef.value?.validate()
    modalLoading.value = true

    if (modalForm.id) {
      await updateUserApi(modalForm as UserUpdateParams)
      message.success('更新成功')
    } else {
      await createUserApi(modalForm)
      message.success('创建成功')
    }

    modalVisible.value = false
    fetchData()
  } catch (error: any) {
    if (error?.message && !error.message.includes('validate')) {
      message.error(error.message || '操作失败')
    }
  } finally {
    modalLoading.value = false
  }
}

const handleModalCancel = () => {
  modalVisible.value = false
  modalFormRef.value?.resetFields()
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped lang="less">
.user-management {
  .search-card {
    margin-bottom: 16px;
  }

  .table-card {
    :deep(.ant-card-body) {
      padding: 16px;
    }
  }
}
</style>
```

**Step 2: Commit**

```bash
git add src/views/user/
git commit -m "feat: add user management page"
```

---

### Task 10: 创建首页仪表盘

**Files:**
- Create: `guid-simple-admin/src/views/dashboard/index.vue`

**Step 1: 创建首页组件**

```vue
<template>
  <div class="dashboard">
    <a-row :gutter="16">
      <a-col :span="6">
        <a-card :bordered="false">
          <a-statistic title="用户总数" :value="userTotal">
            <template #prefix>
              <UserOutlined />
            </template>
          </a-statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card :bordered="false">
          <a-statistic title="在线用户" :value="onlineUsers">
            <template #prefix>
              <ThunderboltOutlined />
            </template>
          </a-statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card :bordered="false">
          <a-statistic title="今日新增" :value="todayNew">
            <template #prefix>
              <ArrowUpOutlined />
            </template>
          </a-statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card :bordered="false">
          <a-statistic title="系统状态" :value="99.9" suffix="%">
            <template #prefix>
              <SafetyOutlined />
            </template>
          </a-statistic>
        </a-card>
      </a-col>
    </a-row>

    <a-card :bordered="false" style="margin-top: 16px">
      <template #title>欢迎使用 GUID 管理后台</template>
      <p>这是一个基于 Vue 3 + TypeScript + Ant Design Vue 5 的简化管理后台。</p>
      <p>主要功能包括：</p>
      <ul>
        <li>用户认证（登录/登出/刷新令牌）</li>
        <li>用户管理（增删改查/批量操作）</li>
        <li>国际化支持（中文/英文）</li>
        <li>响应式布局</li>
      </ul>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  UserOutlined,
  ThunderboltOutlined,
  ArrowUpOutlined,
  SafetyOutlined
} from '@ant-design/icons-vue'

const userTotal = ref(1024)
const onlineUsers = ref(89)
const todayNew = ref(12)
</script>

<style scoped lang="less">
.dashboard {
  ul {
    list-style: disc;
    margin-left: 20px;
  }
}
</style>
```

**Step 2: Commit**

```bash
git add src/views/dashboard/
git commit -m "feat: add dashboard page"
```

---

### Task 11: 创建国家码管理页面

**Files:**
- Create: `guid-simple-admin/src/views/country-code/index.vue`

**Step 1: 创建国家码管理页面（包含列表、搜索、创建、编辑、删除）**

```vue
<template>
  <div class="country-code-management">
    <!-- 搜索栏 -->
    <a-card :bordered="false" class="search-card">
      <a-form layout="inline" :model="searchForm">
        <a-form-item label="国家码">
          <a-input
            v-model:value="searchForm.code"
            placeholder="请输入国家码"
            style="width: 100px"
            allow-clear
          />
        </a-form-item>
        <a-form-item label="国家名称">
          <a-input
            v-model:value="searchForm.nameZh"
            placeholder="请输入国家名称"
            allow-clear
          />
        </a-form-item>
        <a-form-item label="洲别">
          <a-select
            v-model:value="searchForm.continent"
            placeholder="请选择洲别"
            allow-clear
            style="width: 120px"
          >
            <a-select-option value="亚洲">亚洲</a-select-option>
            <a-select-option value="欧洲">欧洲</a-select-option>
            <a-select-option value="美洲">美洲</a-select-option>
            <a-select-option value="非洲">非洲</a-select-option>
            <a-select-option value="大洋洲">大洋洲</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item>
          <a-space>
            <a-button type="primary" @click="handleSearch">
              <SearchOutlined /> 搜索
            </a-button>
            <a-button @click="handleReset">
              <ReloadOutlined /> 重置
            </a-button>
          </a-space>
        </a-form-item>
      </a-form>
    </a-card>

    <!-- 数据表格 -->
    <a-card :bordered="false" class="table-card">
      <template #title>
        <a-space>
          <a-button type="primary" @click="handleCreate">
            <PlusOutlined /> 新增国家码
          </a-button>
          <a-button danger :disabled="!selectedRowKeys.length" @click="handleBatchDelete">
            <DeleteOutlined /> 批量删除
          </a-button>
        </a-space>
      </template>

      <a-table
        :columns="columns"
        :data-source="tableData"
        :loading="loading"
        :pagination="pagination"
        :row-selection="{ selectedRowKeys, onChange: onSelectChange }"
        :row-key="'id'"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-tag :color="record.status === 1 ? 'green' : 'red'">
              {{ record.status === 1 ? '正常' : '禁用' }}
            </a-tag>
          </template>
          <template v-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="handleEdit(record)">编辑</a-button>
              <a-popconfirm
                title="确定删除此国家码吗？"
                @confirm="handleDelete(record.id)"
              >
                <a-button type="link" size="small" danger>删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 创建/编辑对话框 -->
    <a-modal
      v-model:open="modalVisible"
      :title="modalTitle"
      :confirm-loading="modalLoading"
      @ok="handleModalOk"
      @cancel="handleModalCancel"
    >
      <a-form
        ref="modalFormRef"
        :model="modalForm"
        :label-col="{ span: 6 }"
        :wrapper-col="{ span: 16 }"
      >
        <a-form-item
          label="国家码"
          name="code"
          :rules="[
            { required: true, message: '国家码不能为空' },
            { pattern: /^[A-Z]{2}$/, message: '国家码应为 2 位大写字母' }
          ]"
        >
          <a-input v-model:value="modalForm.code" placeholder="如：US" maxlength="2" />
        </a-form-item>
        <a-form-item
          label="国家名称 (中)"
          name="nameZh"
          :rules="[{ required: true, message: '国家名称（中文）不能为空' }]"
        >
          <a-input v-model:value="modalForm.nameZh" placeholder="如：美国" />
        </a-form-item>
        <a-form-item
          label="国家名称 (英)"
          name="nameEn"
          :rules="[{ required: true, message: '国家名称（英文）不能为空' }]"
        >
          <a-input v-model:value="modalForm.nameEn" placeholder="如：United States" />
        </a-form-item>
        <a-form-item label="国际区号" name="callingCode">
          <a-input v-model:value="modalForm.callingCode" placeholder="如：+1" />
        </a-form-item>
        <a-form-item
          label="货币代码"
          name="currencyCode"
          :rules="[{ pattern: /^[A-Z]{3}$/, message: '货币代码应为 3 位大写字母' }]"
        >
          <a-input v-model:value="modalForm.currencyCode" placeholder="如：USD" maxlength="3" />
        </a-form-item>
        <a-form-item label="洲别" name="continent">
          <a-select v-model:value="modalForm.continent" placeholder="请选择洲别">
            <a-select-option value="亚洲">亚洲</a-select-option>
            <a-select-option value="欧洲">欧洲</a-select-option>
            <a-select-option value="美洲">美洲</a-select-option>
            <a-select-option value="非洲">非洲</a-select-option>
            <a-select-option value="大洋洲">大洋洲</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="排序" name="sort">
          <a-input-number v-model:value="modalForm.sort" :min="0" style="width: 100%" />
        </a-form-item>
        <a-form-item label="状态" name="status">
          <a-radio-group v-model:value="modalForm.status">
            <a-radio :value="1">正常</a-radio>
            <a-radio :value="0">禁用</a-radio>
          </a-radio-group>
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { message, type FormInstance } from 'ant-design-vue'
import {
  SearchOutlined,
  ReloadOutlined,
  PlusOutlined,
  DeleteOutlined
} from '@ant-design/icons-vue'
import {
  listCountryCodesApi,
  createCountryCodeApi,
  updateCountryCodeApi,
  deleteCountryCodeApi,
  batchDeleteCountryCodesApi,
  type CountryCodeVO,
  type CountryCodeCreateParams,
  type CountryCodeUpdateParams
} from '@/api/country-code'

interface TableItem extends CountryCodeVO {}

const loading = ref(false)
const tableData = ref<TableItem[]>([])
const selectedRowKeys = ref<React.Key[]>([])
const modalVisible = ref(false)
const modalLoading = ref(false)
const modalTitle = ref('新增国家码')
const modalFormRef = ref<FormInstance>()

const searchForm = reactive({
  code: '',
  nameZh: '',
  continent: undefined as string | undefined
})

const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number) => `共 ${total} 条`
})

const columns = [
  { title: '国家码', dataIndex: 'code', key: 'code', width: 100 },
  { title: '国家名称', dataIndex: 'nameZh', key: 'nameZh' },
  { title: '英文名', dataIndex: 'nameEn', key: 'nameEn', width: 150 },
  { title: '国际区号', dataIndex: 'callingCode', key: 'callingCode', width: 100 },
  { title: '货币', dataIndex: 'currencyCode', key: 'currencyCode', width: 80 },
  { title: '洲别', dataIndex: 'continent', key: 'continent', width: 80 },
  { title: '排序', dataIndex: 'sort', key: 'sort', width: 60 },
  { title: '状态', dataIndex: 'status', key: 'status', width: 80 },
  { title: '操作', key: 'action', width: 150, fixed: 'right' }
]

const modalForm = reactive<CountryCodeCreateParams & { id?: number }>({
  code: '',
  nameZh: '',
  nameEn: '',
  callingCode: '',
  currencyCode: '',
  continent: '',
  sort: 0,
  status: 1
})

const fetchData = async () => {
  loading.value = true
  try {
    const res = await listCountryCodesApi({
      current: pagination.current,
      size: pagination.pageSize,
      code: searchForm.code,
      nameZh: searchForm.nameZh,
      continent: searchForm.continent
    })
    tableData.value = res.records
    pagination.total = res.total
  } catch (error: any) {
    message.error(error.message || '加载失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.current = 1
  fetchData()
}

const handleReset = () => {
  searchForm.code = ''
  searchForm.nameZh = ''
  searchForm.continent = undefined
  handleSearch()
}

const handleTableChange = (pag: any) => {
  pagination.current = pag.current
  pagination.pageSize = pag.pageSize
  fetchData()
}

const onSelectChange = (keys: React.Key[]) => {
  selectedRowKeys.value = keys
}

const handleCreate = () => {
  modalTitle.value = '新增国家码'
  Object.assign(modalForm, {
    code: '',
    nameZh: '',
    nameEn: '',
    callingCode: '',
    currencyCode: '',
    continent: '',
    sort: 0,
    status: 1
  })
  modalVisible.value = true
}

const handleEdit = (record: TableItem) => {
  modalTitle.value = '编辑国家码'
  Object.assign(modalForm, {
    id: record.id,
    code: record.code,
    nameZh: record.nameZh,
    nameEn: record.nameEn,
    callingCode: record.callingCode || '',
    currencyCode: record.currencyCode || '',
    continent: record.continent || '',
    sort: record.sort,
    status: record.status
  })
  modalVisible.value = true
}

const handleDelete = async (id: number) => {
  try {
    await deleteCountryCodeApi(id)
    message.success('删除成功')
    fetchData()
  } catch (error: any) {
    message.error(error.message || '删除失败')
  }
}

const handleBatchDelete = async () => {
  try {
    await batchDeleteCountryCodesApi(selectedRowKeys.value as number[])
    message.success('批量删除成功')
    selectedRowKeys.value = []
    fetchData()
  } catch (error: any) {
    message.error(error.message || '批量删除失败')
  }
}

const handleModalOk = async () => {
  try {
    await modalFormRef.value?.validate()
    modalLoading.value = true

    if (modalForm.id) {
      await updateCountryCodeApi(modalForm as CountryCodeUpdateParams)
      message.success('更新成功')
    } else {
      await createCountryCodeApi(modalForm)
      message.success('创建成功')
    }

    modalVisible.value = false
    fetchData()
  } catch (error: any) {
    if (error?.message && !error.message.includes('validate')) {
      message.error(error.message || '操作失败')
    }
  } finally {
    modalLoading.value = false
  }
}

const handleModalCancel = () => {
  modalVisible.value = false
  modalFormRef.value?.resetFields()
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped lang="less">
.country-code-management {
  .search-card {
    margin-bottom: 16px;
  }

  .table-card {
    :deep(.ant-card-body) {
      padding: 16px;
    }
  }
}
</style>
```

**Step 2: Commit**

```bash
git add src/views/country-code/
git commit -m "feat: add country code management page"
```

---

### Task 12: 配置单元测试

**Files:**
- Create: `guid-simple-admin/vitest.config.ts`
- Create: `guid-simple-admin/tests/unit/utils/auth.test.ts`
- Create: `guid-simple-admin/tests/unit/api/auth.test.ts`

**Step 1: 创建 Vitest 配置 `vitest.config.ts`**

```typescript
import { defineConfig } from 'vitest/config'
import { resolve } from 'path'

export default defineConfig({
  test: {
    globals: true,
    environment: 'happy-dom',
    include: ['tests/unit/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html']
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
})
```

**Step 2: 创建认证工具测试 `tests/unit/utils/auth.test.ts`**

```typescript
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
```

**Step 3: 运行测试**

```bash
pnpm test:unit
```

Expected: All tests pass

**Step 4: Commit**

```bash
git add vitest.config.ts tests/
git commit -m "test: add unit tests with Vitest"
```

---

### Task 13: 配置 E2E 测试

**Files:**
- Create: `guid-simple-admin/playwright.config.ts`
- Create: `guid-simple-admin/tests/e2e/login.spec.ts`

**Step 1: 创建 Playwright 配置 `playwright.config.ts`**

```typescript
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  use: {
    baseURL: 'http://localhost:3000',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  webServer: {
    command: 'pnpm dev',
    port: 3000,
    timeout: 120000
  }
})
```

**Step 2: 创建登录测试 `tests/e2e/login.spec.ts`**

```typescript
import { test, expect } from '@playwright/test'

test.describe('Login Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
  })

  test('should display login form', async ({ page }) => {
    await expect(page.locator('h2')).toContainText('用户登录')
    await expect(page.locator('input[type="text"]')).toBeVisible()
    await expect(page.locator('input[type="password"]')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toContainText('登录')
  })

  test('should login successfully', async ({ page }) => {
    await page.fill('input[type="text"]', 'admin')
    await page.fill('input[type="password"]', 'admin123')
    await page.click('button[type="submit"]')

    await expect(page).toHaveURL('/')
    await expect(page.locator('.username')).toContainText('开发用户')
  })

  test('should show error for empty username', async ({ page }) => {
    await page.fill('input[type="password"]', 'admin123')
    await page.click('button[type="submit"]')

    await expect(page.locator('.ant-form-item-explain-error')).toContainText('请输入用户名')
  })
})
```

**Step 3: 运行 E2E 测试**

```bash
pnpm test:e2e
```

Expected: Tests run successfully (requires dev server)

**Step 4: Commit**

```bash
git add playwright.config.ts tests/e2e/
git commit -m "test: add E2E tests with Playwright"
```

---

### Task 14: 添加 README 文档

**Files:**
- Create: `guid-simple-admin/README.md`

**Step 1: 创建 README**

```markdown
# GUID Simple Admin

基于 Vue 3 + TypeScript + Ant Design Vue 5 的简化管理后台。

## 技术栈

- **框架**: Vue 3.4 + TypeScript
- **构建工具**: Vite 5
- **UI 框架**: Ant Design Vue 5
- **路由**: Vue Router 4
- **状态管理**: Pinia 2
- **HTTP**: Axios 1
- **国际化**: Vue I18n 9
- **单元测试**: Vitest + @vue/test-utils
- **E2E 测试**: Playwright

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 开发

```bash
pnpm dev
```

访问 http://localhost:3000

### 构建

```bash
pnpm build
```

### 测试

```bash
# 单元测试
pnpm test:unit

# E2E 测试
pnpm test:e2e
```

## 默认账号

- 用户名：`admin`
- 密码：`admin123`

## 项目结构

```
src/
├── api/           # API 接口
├── assets/        # 静态资源
├── layouts/       # 布局组件
├── locales/       # 国际化
├── router/        # 路由配置
├── stores/        # Pinia 状态
├── types/         # TS 类型
├── utils/         # 工具函数
├── views/         # 页面组件
├── App.vue        # 根组件
└── main.ts        # 入口文件
```

## 功能列表

- [x] 用户认证（登录/登出/刷新令牌）
- [x] 路由守卫
- [x] 用户管理（增删改查/批量操作）
- [x] 国家码管理（增删改查/批量操作）
- [x] 国际化（中文/英文）
- [x] 响应式布局
- [x] 单元测试
- [x] E2E 测试

## License

MIT
```

**Step 2: Commit**

```bash
git add README.md
git commit -m "docs: add README"
```

---

## 计划完成

计划已完整创建。Two execution options:

**1. Subagent-Driven (this session)** - 在此会话中，为每个任务调度新的 subagent，任务之间进行审查，快速迭代

**2. Parallel Session (separate)** - 打开新会话，使用 `superpowers:executing-plans` 技能批量执行

**Which approach?**
