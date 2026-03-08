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
