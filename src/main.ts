import { createSSRApp } from 'vue'
import pinia from './stores'
import tabber from '@/components/custom-tab-bar/index.vue'
import getPhone from '@/components/common/getPhone.vue'
import notdata from '@/components/common/notdata.vue'
import navigationBar from '@/components/common/navigation-bar.vue'
import EChackLogin from '@/components/Etalya/login.vue'
import CustomAuth from '@/components/CustomAuthorize/index.vue'
import '@/assets/scss/main.scss'

import App from './App.vue'
export function createApp() {
  const app = createSSRApp(App)
  app.use(pinia)
  app.component('tabber', tabber)
  app.component('getPhone', getPhone)
  app.component('notdata', notdata)
  app.component('navigationBar', navigationBar)
  app.component('EChackLogin', EChackLogin)
  app.component('CustomAuth', CustomAuth)
  return {
    app,
  }
}
