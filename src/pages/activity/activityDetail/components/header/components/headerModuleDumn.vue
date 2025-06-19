<template>
  <view class="header-container" v-if="isNotEmpty(browse)">
    <button open-type="share" class="share">
      <image class="share-icon" src="@/assets/activity/icons/share-icon-red.png" />
    </button>
    <view class="content-box">
      <TextSwiper :list="browse" jc="space-between">
        <template #item="{ item }">
          <view class="content">
            <view class="img">
              <image :src="item.avatarUrl" mode="scaleToFill" />
            </view>

            <view class="custome">{{ item.customerName }}</view>
            <view class="purchased">{{ item.purchased ? '已购买' : '未购买' }}</view>
          </view>
        </template>
      </TextSwiper>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ActivityBarrageRecordVo } from '@/https/activity/index.d'
import { getActivityBarrageRecordAPI } from '@/https/activity'
import { onShareAppMessage } from '@dcloudio/uni-app'
import { ref, watch } from 'vue'
import { isNotEmpty } from '@/utils/common'
import { useActivityShare } from '@/core/hooks/useActivityShare'
import TextSwiper from '@/pages/activity/activityDetail/components/text-swiper/index.vue'

const props = defineProps({
  activityId: {
    type: String,
    required: true,
  },
})
const browse = ref<ActivityBarrageRecordVo[]>([] as ActivityBarrageRecordVo[])

/**
 * 获取导航栏数据
 */
const getBrowse = async () => {
  const { items } = await getActivityBarrageRecordAPI(props.activityId)
  browse.value = items
  console.log(browse.value)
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

/**
 * 分享好友
 */
onShareAppMessage(async () => {
  const { title, path, imageUrl } = await useActivityShare().generateShareAppMessage(props.activityId)

  return {
    title,
    path,
    imageUrl,
  }
})
</script>

<style lang="scss">
.header-container {
  width: 100%;
  height: 88rpx;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 30rpx;
  padding-left: 30rpx;
  .share {
    width: 64rpx;
    height: 64rpx;
    .share-icon {
      width: 64rpx;
      height: 64rpx;
    }
  }
  .content-box {
    width: 342rpx;
    height: 64rpx;

    .content {
      width: 342rpx;
      height: 56rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: rgba(0, 0, 0, 0.5);
      border: 1rpx solid #ffffff;
      border-radius: 32rpx;
      padding-right: 20rpx;
      .img {
        width: 64rpx;
        height: 64rpx;
        border-radius: 50%;
        overflow: hidden;
        margin-right: 16rpx;
        image {
          width: 100%;
          height: 100%;
        }
      }
      .custome {
        font-size: 24rpx;
        color: #ffffff;
        margin-right: 16rpx;
      }
      .purchased {
        font-size: 24rpx;
        color: #ffffff;
      }
    }
  }
}
</style>
