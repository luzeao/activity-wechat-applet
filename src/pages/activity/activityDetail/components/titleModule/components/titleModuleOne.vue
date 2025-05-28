<template>
  <view class="title-module">
    <image class="title-module-bg" :src="titleModule.background" />
    <view class="left">
      <view class="title">{{ titleModule.title }}</view>
      <view class="price">
        <view class="price-text">￥{{ titleModule.price }}</view>
        <view class="origin-price">￥{{ titleModule.originalPrice }}</view>
      </view>
    </view>
    <view class="right" v-if="titleModule.time.show">
      {{ titleModule.isEnd ? '距离活动结束' : '距离活动开始' }}
      <view class="title-module-count">
        <span class="num-card">{{ time.day }}</span> 天 <span class="num-card">{{ time.hour }}</span> :
        <span class="num-card">{{ time.minute }}</span> : <span class="num-card">{{ time.second }}</span> :
        <span class="num-card">{{ time.millisecond }}</span>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import { ref, watch } from 'vue'

const props = defineProps({
  activityId: {
    type: String,
    required: true,
  },
})

// 活动标题模板数据
const titleModule = ref({
  time: { day: 1, hour: 2, minute: 30, second: 20, millisecond: 10, show: false },
  show: true,
  isEnd: false,
  price: 1000,
  originalPrice: 888,
  background: '',
  title: '123',
})

const timeTimer = ref<any>(null)
const time = ref<any>(null)

watch(
  () => titleModule.value,
  (newVal) => {
    if (newVal.time.show) {
      time.value = newVal.time
      timeTimer.value = setInterval(() => {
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
    }
  },
  {
    immediate: true,
    deep: true,
  },
)

onMounted(() => {
  timeTimer.value = null
  clearInterval(timeTimer.value)
})
</script>

<style lang="scss" scoped>
.title-module {
  width: 100vw;
  height: 128rpx;
  display: flex;
  align-items: flex-start;
  padding: 20rpx 20rpx;
  position: relative;
  margin-bottom: 20rpx;
  .title-module-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
  }
  .left {
    height: 100%;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    .title {
      font-weight: 400;
      font-size: 24rpx;
      color: #ffffff;
    }
    .price {
      display: flex;
      align-items: center;
      .price-text {
        font-weight: bold;
        font-size: 40rpx;
        color: #ffffff;
      }
      .origin-price {
        font-weight: 400;
        font-size: 28rpx;
        color: #ffffff;
        text-decoration: line-through;
        margin-left: 5rpx;
      }
    }
  }
  .right {
    height: 100%;
    color: #fff;
    font-weight: 400;
    font-size: 24rpx;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    .title-module-count {
      display: flex;
      align-items: center;
      color: #fff;
      .num-card {
        width: 50rpx;
        height: 50rpx;
        background-color: #66cbff;
        border-radius: 10rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 10rpx;
        &:first-child {
          margin-left: 0;
        }
      }
    }
  }
}
</style>
