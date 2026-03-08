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
