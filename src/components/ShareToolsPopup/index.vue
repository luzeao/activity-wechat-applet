<template>
  <div>
    <view v-if="shareToolsPopupFlag" class="mask" @click="emit('close')"></view>
    <view :class="['shareToolsPopup', { active: shareToolsPopupFlag }]">
      <view class="popupHeader"> 分享至 </view>
      <view class="popupBody">
        <view class="wayList">
          <view class="item" v-for="(item, index) in list" @click="share(item as ListItem)" :key="index">
            <view class="icon">
              <button open-type="share" class="shareBtn" v-if="item.name === '微信'"></button>
              <image :src="item.icon" class="img"></image>
            </view>
            <view class="name">{{ item.name }}</view>
          </view>
        </view>
        <button class="cancel">取消</button>
      </view>
    </view>
  </div>
</template>

<script setup lang="ts">
import { ref, defineProps, defineEmits } from 'vue'
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import pyqIcon from '@/assets/images/pyq.svg'
import wxIcon from '@/assets/images/wx.svg'
import qqIcon from '@/assets/images/qq.svg'
import qqZoneIcon from '@/assets/images/qqZone.svg'
import weiboIcon from '@/assets/images/weibo.svg'

interface ListItem {
  name: '微信' | '朋友圈' | 'QQ' | 'QQ空间' | '微博'
  icon: string
}

interface ShareData {
  title: string
  path: string
  imageUrl: string
}
const props = defineProps({
  shareToolsPopupFlag: {
    type: Boolean,
    default: false,
  },
  shareData: {
    type: Object,
    default: {} as ShareData,
  },
})
const emit = defineEmits(['close'])
const list = ref([
  {
    name: '微信',
    icon: pyqIcon,
  },
  {
    name: '朋友圈',
    icon: wxIcon,
  },
  {
    name: 'QQ',
    icon: qqIcon,
  },
  {
    name: 'QQ空间',
    icon: qqZoneIcon,
  },
  {
    name: '微博',
    icon: weiboIcon,
  },
])

const share = (item: ListItem) => {
  switch (item.name) {
    case '朋友圈':
      // #ifdef MP-WEIXIN
      uni.showModal({
        title: '提示',
        content: '请点击右上角菜单按钮，选择"分享到朋友圈"',
        showCancel: false,
      })
      // #endif

      emit('close')
      break

    case 'QQ':
      uni.showToast({ title: '分享到qq', icon: 'none' })
      break

    case 'QQ空间':
      uni.showToast({ title: '分享到QQ空间', icon: 'none' })
      break

    case '微博':
      uni.showToast({ title: '分享到微博', icon: 'none' })
      break

    default:
      break
  }
}
onShareAppMessage(() => {
  const params = {
    title: props.shareData.title,
    path:
      '/pages/activity/group/index?activityId=' +
      props.shareData.activityId +
      '&shareRecordId=' +
      props.shareData.shareRecordId,
    imageUrl: props.shareData.imageUrl,
  }

  return {
    ...params,
  }
})
onShareTimeline(() => {
  return {
    title: props.shareData.title,
    query: `shareRecordId=${props.shareData.shareRecordId}&activityId=${props.shareData.activityId}`,
    imageUrl: props.shareData.imageUrl,
  }
})
</script>

<style scoped lang="scss">
.mask {
  width: 100vw;
  height: 100vh;
  position: fixed;
  z-index: 98;
  background-color: transparent;
  top: 0;
  left: 0;
}

.shareToolsPopup {
  position: fixed;
  top: 100%;
  left: 0;
  z-index: 99;
  transition: all 0.3s ease;
  width: 100%;
  border-radius: 24rpx;
  overflow: hidden;
  background-color: #fff;

  &.active {
    transform: translateY(-100%);
  }

  .popupHeader {
    padding: 56rpx 0 34rpx;
    width: 108rpx;
    font-weight: 600;
    font-size: 36rpx;
    color: #13111a;
    text-align: center;
    width: 100%;
  }

  .popupBody {
    background-color: #fff;
    overflow: hidden;
    padding-bottom: calc(80rpx + env(safe-area-inset-bottom));

    .wayList {
      display: flex;
      width: 670rpx;
      margin: auto;
      justify-content: space-between;

      .item {
        display: flex;
        flex-direction: column;
        gap: 8rpx;
        align-items: center;

        .icon {
          padding: 2rpx;
          position: relative;

          .shareBtn {
            position: absolute;
            width: 100%;
            height: 100%;
            opacity: 0;
            top: 0;
            left: 0;
          }

          .img {
            width: 96rpx;
            height: 96rpx;
          }
        }

        .name {
          font-weight: 400;
          font-size: 24rpx;
          color: #13111a;
        }
      }
    }

    .cancel {
      width: 632rpx;
      height: 72rpx;
      background: #8b6ef9;
      border-radius: 36rpx;
      margin: auto;
      font-weight: 400;
      font-size: 24rpx;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 82rpx;

      &:active {
        background: rgba(139, 110, 249, 0.8);
      }
    }
  }
}
</style>
