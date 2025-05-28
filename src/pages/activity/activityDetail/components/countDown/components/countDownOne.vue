<template>
  <view class="countdown-container">
    距活动结束仅剩: <span class="num-card">{{ time.day }}</span> 天 <span class="num-card">{{ time.hour }}</span> :
    <span class="num-card">{{ time.minute }}</span> : <span class="num-card">{{ time.second }}</span> :
    <span class="num-card">{{ time.millisecond }}</span>
  </view>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  activityId: {
    type: String,
    required: true,
  },
})

const time = ref({ day: 1, hour: 2, minute: 30, second: 20, millisecond: 10, show: false })
const timer = ref<any>(null)

onMounted(() => {
  timer.value = setInterval(() => {
    time.value.millisecond--
    if (time.value.millisecond < 0) {
      time.value.second--
      time.value.millisecond = 9
    }
    if (time.value.second < 0) {
      time.value.minute--
      time.value.second = 59
    }
    if (time.value.minute < 0) {
      time.value.hour--
      time.value.minute = 59
    }
    if (time.value.hour < 0) {
      time.value.day--
      time.value.hour = 23
    }
    if (
      time.value.day <= 0 &&
      time.value.hour <= 0 &&
      time.value.minute <= 0 &&
      time.value.second <= 0 &&
      time.value.millisecond <= 0
    ) {
      time.value.show = false
    }
  }, 100)
})

onUnmounted(() => {
  clearInterval(timer.value)
  timer.value = null
})
</script>

<style lang="scss" scoped>
.countdown-container {
  width: 100vw;
  height: 100rpx;
  font-size: 28rpx;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20rpx;
  .num-card {
    width: 50rpx;
    height: 50rpx;
    background-color: #66cbff;
    border-radius: 10rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 10rpx;
  }
}
</style>
