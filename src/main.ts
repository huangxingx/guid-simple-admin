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
