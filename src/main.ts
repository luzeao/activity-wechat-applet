import { createSSRApp } from 'vue'
import pinia from './stores'
import navigationBar from '@/components/common/navigation-bar.vue'
import EChackLogin from '@/components/Etalya/login.vue'
import CustomAuth from '@/components/CustomAuthorize/index.vue'
import CustomLoading from '@/components/CustomLoading/index.vue'
import '@/assets/scss/main.scss'

import App from './App.vue'
export function createApp() {
  const app = createSSRApp(App)
  app.use(pinia)
  app.component('navigationBar', navigationBar)
  app.component('EChackLogin', EChackLogin)
  app.component('CustomAuth', CustomAuth)
  app.component('Loading', CustomLoading)
  return {
    app,
  }
}
