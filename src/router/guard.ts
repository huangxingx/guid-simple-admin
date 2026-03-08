import type { Router } from 'vue-router'
import { getToken } from '@/utils/auth'

export function setupRouterGuard(router: Router) {
  const whiteList = ['/login']
  // 开发模式下跳过登录验证
  const isDev = import.meta.env.DEV

  router.beforeEach(async (to, from, next) => {
    const token = getToken()

    if (isDev) {
      // 开发模式：直接放行
      next()
      return
    }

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
