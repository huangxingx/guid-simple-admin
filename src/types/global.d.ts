import type { Result } from './api'

declare global {
  interface Window {
    __APP_NAME__: string;
  }
}

export {}
