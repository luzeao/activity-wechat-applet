<template>
  <view class="activity-container" style="background-color: rgb(250, 29, 0)">
    <view class="danmu-container">
      <DanmuBox :danmus="danmuList" :height="400" :speed="8" :rows="4" :maxVisible="20" />
    </view>

    <view class="content">
      <!-- 头图区域 -->
      <view class="header-image">
        <Limage
          src="https://oss-test.qieziyk.com/agency/activity/picture/75239015448577/1894378143500271616.png?x-oss-date=20250421T093654Z&x-oss-expires=1800&x-oss-signature-version=OSS4-HMAC-SHA256&x-oss-credential=LTAI5tHvo9vquroVe3nNZgsD%2F20250421%2Fcn-shanghai%2Foss%2Faliyun_v4_request&x-oss-signature=9f7d5d4ce3c6e93770edd196426a06b55ff1114e8ceefb7777d06036b763c3f5"
          mode="widthFix"
        ></Limage>
      </view>
      <!-- 活动标题区域 -->
      <view class="activity-title">
        <view class="activite-title-bgc">
          <Limage
            src="https://oss-test.qieziyk.com/agency/activity/picture/75239015448577/1894377991737769984.jpg?x-oss-date=20250421T093654Z&x-oss-expires=1800&x-oss-signature-version=OSS4-HMAC-SHA256&x-oss-credential=LTAI5tHvo9vquroVe3nNZgsD%2F20250421%2Fcn-shanghai%2Foss%2Faliyun_v4_request&x-oss-signature=d3615627dc006f2602a6bcf8757531ab4602c1050275bdffa18156a88a477125"
          >
          </Limage>
        </view>
        <view class="activite-title-text"> 活动标题 </view>
      </view>
      <!-- 倒计时区域 -->
      <view class="countdown-container" v-if="time.show">
        距活动结束仅剩: <span class="num-card">{{ time.day }}</span> 天 <span class="num-card">{{ time.hour }}</span> :
        <span class="num-card">{{ time.minute }}</span> : <span class="num-card">{{ time.second }}</span> :
        <span class="num-card">{{ time.millisecond }}</span>
      </view>
      <!-- 活动详情图片区域 -->
      <view class="image-list">
        <Limage
          src="https://oss-test.qieziyk.com/agency/activity/picture/75239015448577/1894378143500271616.png?x-oss-date=20250421T093654Z&x-oss-expires=1800&x-oss-signature-version=OSS4-HMAC-SHA256&x-oss-credential=LTAI5tHvo9vquroVe3nNZgsD%2F20250421%2Fcn-shanghai%2Foss%2Faliyun_v4_request&x-oss-signature=9f7d5d4ce3c6e93770edd196426a06b55ff1114e8ceefb7777d06036b763c3f5"
          mode="widthFix"
          v-for="item in 2"
          :key="item"
        ></Limage>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref, onUnmounted } from 'vue'
import DanmuBox from '@/components/DanmuBox/DanmuBox.vue'

const timeTimer = ref<any>(null) // 倒计时定时器
const avatarTimer = ref<any>(null) // 围观头像定时器
const time = ref<any>({ day: 0, hour: 0, minute: 0, second: 20, millisecond: 10, show: true }) // 时间
// 定义弹幕数据
const danmuList = ref([
  { text: '这个活动太棒了！', avatar: 'images/lack.svg' },
  { text: '已经报名参加了，超期待', avatar: 'images/lack.svg' },
  { text: '这个活动值得推荐给朋友', avatar: 'images/lack.svg' },
  { text: '价格很实惠，体验非常好', avatar: 'images/lack.svg' },
  { text: '组织得很专业，点赞', avatar: 'images/lack.svg' },
  { text: '老师讲得很好，收获满满', avatar: 'images/lack.svg' },
])

onMounted(() => {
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
  return () => {
    clearInterval(timeTimer.value)
  }
})
</script>

<style lang="scss">
.activity-container {
  width: 100%;
  height: 100%;
  overflow: auto;
  position: relative;
}

.danmu-container {
  width: 100%;
  height: 400rpx;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10;
}
.content {
  width: 100%;
  overflow: auto;
  .activity-title {
    width: 100%;
    height: 100rpx;
    position: relative;
    .activite-title-bgc {
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0;
      left: 0;
      z-index: 1;
    }
    .activite-title-text {
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0;
      left: 0;
      z-index: 2;
      font-size: 34rpx;
      color: #fff;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
  .countdown-container {
    font-size: 28rpx;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    .num-card {
      width: 40rpx;
      height: 40rpx;
      background-color: #66cbff;
      border-radius: 10rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 10rpx;
    }
  }
  .header-image {
    width: 100%;
  }
  .image-list {
    width: 100%;
    image {
      margin-top: -5rpx;
    }
  }
}
</style>
