<template>
  <view class="header-container" v-if="isNotEmpty(browse)">
    <button open-type="share" class="share">
      <image
        class="share-icon"
        src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/share-icon.png"
      />
      分享给好友
    </button>
    <view class="browse">
      <view class="avatar-container">
        <image
          v-for="(item, index) in browse.browseCustomerAvatarUrls.slice(0, 3)"
          :key="index"
          :src="item"
          class="avatar"
          :style="{ transform: `translateX(${index * -30}rpx)` }"
        />
      </view>
      <view class="browse-num">
        已浏览<span style="color: #ff5858; margin-left: 10rpx">{{ browse.browseQuantity }}</span>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ActivityNavigationBarInfoVo } from '@/https/activity/index.d'
import { getActivityNavigationBarInfoAPI } from '@/https/activity'
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import { ref, watch } from 'vue'
import { isNotEmpty } from '@/utils/common'

const props = defineProps({
  activityId: {
    type: String,
    required: true,
  },
})
const browse = ref<ActivityNavigationBarInfoVo>({} as ActivityNavigationBarInfoVo)

/**
 * 获取导航栏数据
 */
const getBrowse = async () => {
  const res = await getActivityNavigationBarInfoAPI(props.activityId)
  browse.value = res
}

watch(
  () => props.activityId,
  (newVal) => {
    if (newVal) {
      getBrowse()
    }
  },
  {
    immediate: true,
    deep: true,
  },
)

// onShareAppMessage(() => {
//   return {
//     title: '分享',
//     path: '/pages/activity/activityDetail/index?activityId=' + props.activityId,
//     imageUrl: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
//   }
// })
// onShareTimeline(() => {
//   return {
//     title: '分享',
//     path: '/pages/activity/activityDetail/index?activityId=' + props.activityId,
//     imageUrl: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
//   }
// })
</script>

<style lang="scss">
.header-container {
  width: 100%;
  height: 88rpx;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8rpx;
  padding-left: 30rpx;
  .share {
    display: flex;
    align-items: center;
    height: 64rpx;
    gap: 8rpx;
    font-weight: 400;
    font-size: 24rpx;
    color: #ffffff;
    padding: 0 20rpx;
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 32rpx;

    .share-icon {
      width: 32rpx;
      height: 32rpx;
    }
  }
  .browse {
    width: 270rpx;
    height: 64rpx;
    display: flex;
    align-items: center;
    background-color: rgba(0, 0, 0, 0.5);
    border-radius: 32rpx;
    position: relative;
    .avatar-container {
      display: flex;
      align-items: center;
      position: absolute;
      left: 4rpx;
      top: 4rpx;
      .avatar {
        width: 56rpx;
        height: 56rpx;
        border-radius: 50%;
      }
    }
    .browse-num {
      color: #fff;
      font-size: 24rpx;
      margin-left: 10rpx;
      position: absolute;
      right: 20rpx;
      top: 50%;
      transform: translateY(-50%);
    }
  }
}
</style>
