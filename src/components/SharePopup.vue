<template>
  <uni-popup ref="popup" :safe-area="false" type="bottom" @change="onChange">
    <view class="share-popup">
      <view class="share-title">分享到</view>
      <view class="share-content">
        <!-- 分享给朋友按钮 -->
        <button class="share-item" open-type="share">
          <uni-icons type="weixin" size="50" color="#07c160"></uni-icons>
          <text class="share-text">微信好友</text>
        </button>

        <!-- 分享到朋友圈按钮 -->
        <button class="share-item" @click="handleShareTimeline">
          <uni-icons type="pyq" size="50" color="#07c160"></uni-icons>
          <text class="share-text">朋友圈</text>
        </button>
      </view>
      <view class="share-cancel" @click="handleClose">取消</view>
    </view>
  </uni-popup>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'

const props = defineProps({
  shareData: {
    type: Object,
    default: () => ({
      title: '',
      path: '',
      imageUrl: '',
    }),
  },
})

// // 分享给朋友
// onShareAppMessage(() => {
//   console.log(props.shareData, 333333333)
//   return {
//     title: props.shareData.title,
//     path: props.shareData.path,
//     imageUrl: props.shareData.imageUrl,
//   }
// })

// // 分享到朋友圈
// onShareTimeline(() => {
//   return {
//     title: props.shareData.title,
//     query: `path=${props.shareData.path}`,
//     imageUrl: props.shareData.imageUrl,
//   }
// })

const popup = ref()

const open = () => {
  popup.value.open()
}

const handleClose = () => {
  popup.value.close()
}

const initShare = () => {
  // #ifdef MP-WEIXIN
  uni.showShareMenu({
    withShareTicket: true,
    menus: ['shareAppMessage', 'shareTimeline'],
    success() {
      console.log('分享菜单启用成功')
    },
    fail(err) {
      console.error('分享菜单启用失败', err)
    },
  })
  // #endif
}

// 页面加载时初始化
onMounted(() => {
  // initShare()
})

const handleShareTimeline = () => {
  // #ifdef MP-WEIXIN
  uni.showModal({
    title: '提示',
    content: '请点击右上角菜单按钮，选择"分享到朋友圈"',
    showCancel: false,
  })
  // #endif
  handleClose()
}

const onChange = (e: { show: boolean }) => {
  if (!e.show) {
    // 弹窗关闭时的处理
  }
}

defineExpose({
  open,
  close: handleClose,
})
</script>

<style lang="scss" scoped>
.share-popup {
  background-color: #fff;
  border-radius: 24rpx 24rpx 0 0;
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);

  .share-title {
    height: 100rpx;
    line-height: 100rpx;
    text-align: center;
    font-size: 32rpx;
    color: #333;
    border-bottom: 1rpx solid #eee;
  }

  .share-content {
    display: flex;
    // padding: 40rpx 60rpx;
    justify-content: space-around;

    .share-item {
      background: none;
      border: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      align-items: center;

      &::after {
        border: none;
      }

      .share-icon {
        width: 100rpx;
        height: 100rpx;
        margin-bottom: 20rpx;
      }

      .share-text {
        font-size: 28rpx;
        color: #333;
      }
    }
  }

  .share-cancel {
    height: 100rpx;
    line-height: 100rpx;
    text-align: center;
    font-size: 32rpx;
    color: #333;
    border-top: 20rpx solid #f5f5f5;
  }
}
</style>
