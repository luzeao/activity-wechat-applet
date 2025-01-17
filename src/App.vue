<script setup lang="ts">
import { onLaunch, onShow, onHide, onLoad } from '@dcloudio/uni-app'
import { wxLogin } from '@/core/sign/index'
// onLaunch(async () => {
//   console.log('App Launch')
//   let lohin = await wxLogin()
//   console.log(lohin, 'lohin')
// })
onShow(() => {
  console.log('App Show')
})
onHide(() => {
  console.log('App Hide')
})
</script>
<style lang="scss">
@use '@/uni_modules/uni-scss/variables.scss';
page {
  height: 100%;
}
</style>
