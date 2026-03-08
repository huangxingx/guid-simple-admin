import { createPinia } from 'pinia'

export const pinia = createPinia()

export function setupStore(app: any) {
  app.use(pinia)
}

export * from './user'
export * from './app'
