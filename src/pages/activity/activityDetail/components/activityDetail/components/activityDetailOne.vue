<template>
  <view class="activity-detail">
    <view class="activity-detail-item" v-for="(item, index) in content" :key="index">
      <view class="activity-detail-item-title" v-if="item.contentTypeCode === ActivityContentTypeEnums.Title">
        <image :src="item.titleModulePictureUrl" />
        <view class="activity-detail-item-title-text" :style="{ fontSize: item.titleFontSize * 2 + 'rpx' }">
          {{ item.titleContent }}
        </view>
      </view>
      <view style="padding: 0 20rpx">
        <div
          class="activity-detail-item-richText"
          v-if="item.contentTypeCode === ActivityContentTypeEnums.RichText"
          v-html="item.content"
        ></div>
      </view>
      <view
        class="activity-detail-item-singleImage"
        v-if="item.contentTypeCode === ActivityContentTypeEnums.SingleImage"
      >
        <image :src="item.mainPictureUrl" mode="widthFix" />
      </view>
      <view
        class="activity-detail-item-grilleImage"
        v-if="item.contentTypeCode === ActivityContentTypeEnums.MultiImage"
      >
        <view class="activity-detail-item-grilleImage-item">
          <image :src="item.mainPictureUrl" mode="widthFix" />
          <image :src="item.secondaryPictureUrl" mode="widthFix" />
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ActivityContentRecordVo } from '@/https/activity/index.d'
import { getActivityContentRecordAPI } from '@/https/activity'
import { ref, watch } from 'vue'
import { ActivityContentTypeEnums } from '@/types/enums.d'

const props = defineProps<{
  activityId: string
}>()

const content = ref<ActivityContentRecordVo[]>()

const getActivityDetail = async () => {
  const { items } = await getActivityContentRecordAPI(props.activityId)
  content.value = items
}

watch(
  () => props.activityId,
  (newVal) => {
    if (newVal) {
      getActivityDetail()
    }
  },
  {
    immediate: true,
    deep: true,
  },
)
</script>

<style lang="scss" scoped>
.activity-detail {
  width: 100vw;
  margin-bottom: 47rpx;
  .activity-detail-item {
    width: 100%;
    display: flex;
    flex-direction: column;
    .activity-detail-item-title {
      width: 100%;
      height: 160rpx;
      padding: 24rpx 30rpx;
      position: relative;
      image {
        width: 100%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
        z-index: 0;
      }
      .activity-detail-item-title-text {
        width: 100%;
        height: 100%;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        word-break: break-all;
      }
    }
    .activity-detail-item-richText {
      width: 100%;
    }
    .activity-detail-item-singleImage {
      width: 100%;
      image {
        width: 100%;
      }
    }
    .activity-detail-item-grilleImage {
      width: 100%;

      .activity-detail-item-grilleImage-item {
        width: 100%;
        display: flex;
        align-items: flex-start;
        flex-wrap: nowrap;
        image {
          width: 50%;
        }
      }
    }
  }
}
</style>
