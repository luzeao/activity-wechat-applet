<template>
  <view class="activity-detail">
    <view class="activity-detail-item" v-for="(item, index) in content" :key="index">
      <view class="activity-detail-item-title" v-if="item.type === 'title'">
        <image :src="item.background" />
        <view class="activity-detail-item-title-text" :style="{ fontSize: item.fontSize + 'rpx' }">
          {{ item.content }}
        </view>
      </view>
      <view class="activity-detail-item-richText" v-if="item.type === 'richText'" v-html="item.content"></view>
      <view class="activity-detail-item-singleImage" v-if="item.type === 'singleImage'">
        <image :src="item.content" mode="widthFix" />
      </view>
      <view class="activity-detail-item-grilleImage" v-if="item.type === 'grilleImage'">
        <view class="activity-detail-item-grilleImage-item" v-for="(info, index) in item.content" :key="index">
          <image :src="info" mode="widthFix" />
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  activityId: string
}>()

const content = ref([
  {
    type: 'title',
    content: '活动内容标题文案',
    background: 'https://oss.qieziyk.com/project/customer-wechat-applet/my/expertInviteCard.png',
    fontSize: 32,
  },
  {
    type: 'singleImage',
    content: 'http://gips2.baidu.com/it/u=3093819921,829322739&fm=3028&app=3028&f=JPEG&fmt=auto?w=1024&h=1024',
  },
  {
    type: 'grilleImage',
    content: [
      'https://globalimg.sucai999.com/preimg/DBC456/1000/DBC456/98/651f62e0e58b64f99655f24b117c956e.png',
      'http://gips2.baidu.com/it/u=3093819921,829322739&fm=3028&app=3028&f=JPEG&fmt=auto?w=1024&h=1024',
    ],
  },
  {
    type: 'richText',
    content: '<ul>\n<li><em><strong>&nbsp; &nbsp; &nbsp; &nbsp; &nbsp;阿斯顿</strong></em></li>\n</ul>',
  },
])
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
        text-align: center;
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
      display: flex;
      align-items: flex-start;
      flex-wrap: nowrap;
      .activity-detail-item-grilleImage-item {
        width: 50%;
        image {
          width: 100%;
        }
      }
    }
  }
}
</style>
