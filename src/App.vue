<script setup lang="ts">
import { onShow, onHide, onPageNotFound } from '@dcloudio/uni-app'
import { checkVersion } from './utils/checkVersion'

onShow(() => {
  // 检测版本更新
  checkVersion()
})
onPageNotFound(() => {
  // console.log('onPageNotFound')
  // uni.switchTab({
  //   url: '/pages/index/index',
  // })
})
onHide(() => {})
</script>
<style lang="scss">
@use '@/uni_modules/uni-scss/variables.scss';
page {
  height: 100%;
}
</style>
