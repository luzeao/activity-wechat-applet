import { createSSRApp } from 'vue'
import pinia from './stores'
import navigationBar from '@/components/common/navigation-bar.vue'
import CustomAuth from '@/components/CustomAuthorize/index.vue'
import CustomLoading from '@/components/CustomLoading/index.vue'
import DaDropdown from '@/components/da-dropdown/index.vue'
import CostomVideo from '@/components/CostomVideo/index.vue'
import CostomSharePopup from '@/components/CustomSharePopup/index.vue'
import CostomAvatar from '@/components/CostomAvatar/index.vue'
import Limage from '@/components/common/L-image.vue'
import '@/assets/scss/main.scss'
import App from './App.vue'

export function createApp() {
  const app = createSSRApp(App)
  app.use(pinia)
  app.component('navigationBar', navigationBar)
  app.component('CustomAuth', CustomAuth)
  app.component('Loading', CustomLoading)
  app.component('DaDropdown', DaDropdown)
  app.component('CostomVideo', CostomVideo)
  app.component('CostomSharePopup', CostomSharePopup)
  app.component('CostomAvatar', CostomAvatar)
  app.component('Limage', Limage)
  return {
    app,
  }
}
