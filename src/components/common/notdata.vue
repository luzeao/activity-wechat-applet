<template>
  <view class="not-data">
    <template v-if="type === 'college'">
      <image
        class="not-data-img"
        src="https://oss.qieziyk.com/customer-applet/static/default/not_college.png"
        mode="widthFix"
      ></image>
      <view class="not-data-text">暂无学员</view>
    </template>
    <template v-else-if="type === 'course'">
      <image
        class="not-data-img"
        src="https://oss.qieziyk.com/customer-applet/static/default/not_course.png"
        mode="widthFix"
      ></image>
      <view class="not-data-text">暂无课程</view>
    </template>
    <template v-else-if="type === 'event'">
      <image
        class="not-data-img"
        src="https://oss.qieziyk.com/customer-applet/static/default/not_event.png"
        mode="widthFix"
      ></image>
      <view class="not-data-text">暂无活动</view>
    </template>
    <template v-else-if="type === 'record'">
      <image
        class="not-data-img"
        src="https://oss.qieziyk.com/customer-applet/static/default/not_record.png"
        mode="widthFix"
      ></image>
      <view class="not-data-text">暂无记录</view>
    </template>
    <template v-else-if="type === 'network'">
      <image
        class="not-data-img"
        src="https://oss.qieziyk.com/customer-applet/static/default/network_error.png"
        mode="widthFix"
      ></image>
      <view class="not-data-text">网络错误</view>
    </template>
    <template v-else-if="type === '404'">
      <image
        class="not-data-img"
        src="https://oss.qieziyk.com/customer-applet/static/default/404.png"
        mode="widthFix"
      ></image>
      <view class="not-data-text">页面丢失不存在</view>
    </template>
    <template v-else-if="type === 'server'">
      <image
        class="not-data-img"
        src="https://oss.qieziyk.com/customer-applet/static/default/server_error.png"
        mode="widthFix"
      ></image>
      <view class="not-data-text">服务器错误</view>
    </template>
    <template v-else>
      <image
        class="not-data-img"
        src="https://oss.qieziyk.com/customer-applet/static/default/not_order.png"
        mode="widthFix"
      ></image>
      <view class="not-data-text">暂无订单</view>
    </template>
  </view>
</template>
<script lang="ts" setup>
import { ref, onMounted, useAttrs } from 'vue'
import { useUserStore } from '@/stores'
const props = defineProps(['type'])
// import { apiCustomerBindMobile } from '@/api/sign'
// import { wxLogin } from '@/core/sign/index'

// const userStore = useUserStore()
// const { className } = useAttrs()

// onMounted(() => {})
defineExpose()
</script>
<style lang="scss" scoped>
.not-data {
  &-img {
    display: block;
    width: 540rpx;
    height: 540rpx;
    margin: 224rpx auto 0;
  }
  &-text {
    margin-top: 40rpx;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 400;
    font-size: 30rpx;
    color: #222222;
    line-height: 42rpx;
    text-align: center;
  }
}
</style>
