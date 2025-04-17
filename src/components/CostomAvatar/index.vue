<template>
  <view class="avatar">
    <view v-if="showAvatar" style="width: 100%; height: 100%">
      <Limage :src="src" type="user" />
    </view>
    <view v-else class="default-avatar" :style="{ fontSize: fontSize }">{{
      isNotEmpty(src) ? src[0].toUpperCase() : '用'
    }}</view>
  </view>
</template>

<script lang="ts" setup>
import { isNotEmpty } from '@/utils/common'
import Limage from '@/components/common/L-image.vue'
/**
 * @description: 自定义头像组件
 */
const props = defineProps({
  src: {
    type: String,
    default: '',
  },
  showAvatar: {
    type: Boolean,
    default: false,
  },
  fontSize: {
    type: String,
    default: '28rpx',
  },
})
</script>
<style lang="scss" scoped>
.avatar {
  width: 100%;
  height: 100%;

  .default-avatar {
    width: 100%;
    height: 100%;
    background-color: #8041e6;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
