<template>
  <!-- <template>
  <navigationBar></navigationBar>
  <view></view>
  <view class="my">
    <view class="my-top">
      <image class="my-top-header" mode="widthFix"
        src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_help.png"></image>
      <view class="my-top-text">
        <view class="my-top-title">张三</view>
        <view class="my-top-tip">江汉篮球训练营</view>
      </view>
    </view>
    <view class="my-code" @click="openCodeClick">
      <image class="my-code-img" mode="widthFix" src="@/static/index/icon_qrcode.png"></image>
    </view>
    <view class="my-list">
      <view class="my-list-title">服务与帮助</view>
      <getPhone @PhoneFinsh="onListClick($event, item)" class="my-list-item" v-for="(item, index) in myList"
        :key="index">
        <view class="flex-center">
          <image class="my-list-item-icon" mode="widthFix" :src="item.iconName"></image>
          <view class="my-list-item-text">{{ item.text }}</view>
        </view>
        <image class="my-list-item-right" mode="widthFix"
          src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_more.png"></image>
      </getPhone>
    </view>
  </view>
  <tabber></tabber>
</template>
<script setup lang="ts">
import { useUserStore } from '@/stores'
import { getUserInfoAPI } from '@/api/user'
import { ref } from 'vue'
import { onLoad, onPageScroll, onShow } from '@dcloudio/uni-app'
const myList = ref([
  {
    text: '课程表',
    iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_kc.png',
    path: '/pages/class-table/index',
  },
  {
    text: '学员管理',
    iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_use.png',
    path: '/pages/merch/merch-in',
  },
  {
    text: '订单管理',
    iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_order.png',
    path: '/pages/my/order/index',
  },
  {
    text: '我的报名记录',
    iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_prize.png',
    path: '/pages/my/sign-record/index',
  },
  {
    text: '我的中奖记录',
    iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_prize.png',
    path: '/pages/my/prize/index',
  },
  {
    text: '帮助与反馈',
    iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_help.png',
    path: '/pages/my/help/index',
  },
])
const onListClick = (checkLogin: boolean, item: any) => {
  if (!checkLogin) return
  uni.navigateTo({ url: item.path })
}

const userStore = useUserStore()

const getUserInfo = async () => {
  const res = await getUserInfoAPI({ id: 'weizwz' })
  const { result } = res
  userStore.setUserInfo(result)
}

const openCodeClick = () => {
  uni.scanCode({
    success: function (res) {
      console.log('条码类型：' + res.scanType)
      console.log('条码内容：' + res.result)
    },
  })
}
onPageScroll((res) => {
  uni.$emit('onPageScroll', res.scrollTop)
})
</script> -->

  <view class="my-page">
    <!-- <image class="bgcimg" src="./assets/bgc.png" mode="aspectFill"></image> -->
    <!-- 顶部用户信息 -->
    <view class="user-info">
      <view class="avatar">
        <image src="./assets/bgc.png" mode="aspectFill"></image>
      </view>
      <view class="info">
        <view class="title" @click="login">未登录</view>
        <view class="desc">点击登录享受更多精彩瞬间</view>
      </view>
      <view class="scan-btn" @click="openCodeClick">
        <image style="width: 40rpx; height: 40rpx" src="./assets/scan.png" mode="aspectFit"></image>
      </view>
    </view>
    <!-- <getPhone @PhoneFinsh="onListClick($event, item)" class="my-list-item" v-for="(item, index) in myList"
        :key="index">
        <view class="flex-center">
          <image class="my-list-item-icon" mode="widthFix" :src="item.iconName"></image>
          <view class="my-list-item-text">{{ item.text }}</view>
        </view>
        <image class="my-list-item-right" mode="widthFix"
          src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_more.png"></image>
      </getPhone> -->
    <!-- 记录入口 -->
    <view class="record-section">
      <view class="record-item" v-for="(item, index) in records" :key="index" @click="toRecord(item)">
        <image :src="item.icon" mode="aspectFit"></image>
        <text>{{ item.name }}</text>
      </view>
    </view>

    <!-- 功能列表 -->
    <view class="menu-list">
      <view class="menu-item" v-for="(item, index) in menus" :key="index" @click="toMenu(item)">
        <view class="menu-icon">
          <image :src="item.icon" mode="aspectFit"></image>
        </view>
        <text class="menu-name">{{ item.name }}</text>
        <view class="arrow">
          <uni-icons type="right" size="20" color="#999"></uni-icons>
        </view>
      </view>
    </view>

    <!-- 底部导航 -->
    <!-- <view class="tab-bar">
      <view class="tab-item">
        <image src="/static/home.png" mode="aspectFit"></image>
        <text>首页</text>
      </view>
      <view class="tab-item active">
        <image src="/static/my-active.png" mode="aspectFit"></image>
        <text>我的</text>
      </view>
    </view> -->
    <!-- <tabber></tabber> -->
  </view>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores'
import { wxLogin } from '@/core/sign/index'
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getUserInfoAPI } from '@/api/user'
import img_pt from './assets/pt.png'
import img_bm from './assets/bm.png'
import img_zj from './assets/zj.png'
import img_dd from './assets/dd.png'
import img_menu1 from './assets/gr.png'
import img_menu2 from './assets/cy.png'
import img_menu3 from './assets/kcb.png'
import img_menu4 from './assets/xt.png'
const records = [
  { name: '拼团记录', icon: img_pt, url: '/pages/my/group-details/index' },
  { name: '报名记录', icon: img_bm, url: '/pages/my/voting-details/index' },
  { name: '中奖记录', icon: img_zj, url: '/pages/my/winning-details/index' },
  { name: '订单记录', icon: img_dd, url: '/pages/my/order-details/index' },
]

const menus = [
  { name: '个人资料', icon: img_menu1, url: '/pages/my/personal-data/index' },
  { name: '成员管理', icon: img_menu2, url: '/pages/my/member-manage/index' },
  { name: '课程表', icon: img_menu3 },
  { name: '系统设置', icon: img_menu4, url: '/pages/my/systemsetting/index' },
]
const openCodeClick = () => {
  uni.authorize({
    scope: 'scope.camera',
    success() {
      // 用户同意授权
      scanQRCode()
    },
    fail() {
      // 用户拒绝授权
      uni.showToast({
        title: '您拒绝了授权',
        icon: 'none',
      })
    },
  })
}
const scanQRCode = () => {
  console.log(111)
  uni.scanCode({
    success(res) {
      if (res.result) {
        // 扫描成功，处理二维码内容
        console.log('扫描结果：', res.result)
        // 这里可以进行后续操作，如跳转页面、显示信息等
      } else {
        // 扫描失败
        uni.showToast({
          title: '扫描失败',
          icon: 'none',
        })
      }
    },
    fail() {
      // 调用相机失败
      uni.showToast({
        title: '调用相机失败',
        icon: 'none',
      })
    },
  })
}
const login = () => {
  console.log(111)
  wxLogin()
  getUserInfo()
}
const toMenu = (item: any) => {
  console.log(item, 'item')
  uni.navigateTo({
    url: item.url,
  })
}

onLoad(() => {
  getUserInfo()
})
const userStore = useUserStore()
const getUserInfo = async () => {
  const res = await getUserInfoAPI()
  console.log(res, '获取用户信息')

  const { result } = res
  userStore.setUserInfo(result)
}
const toRecord = (item: any) => {
  console.log(item, 'item')
  uni.navigateTo({
    url: item.url,
  })
}
// const myList = ref([
//   {
//     text: '课程表',
//     iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_kc.png',
//     path: '/pages/class-table/index',
//   },
//   {
//     text: '学员管理',
//     iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_use.png',
//     path: '/pages/merch/merch-in',
//   },
//   {
//     text: '订单管理',
//     iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_order.png',
//     path: '/pages/my/order/index',
//   },
//   {
//     text: '我的报名记录',
//     iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_prize.png',
//     path: '/pages/my/sign-record/index',
//   },
//   {
//     text: '我的中奖记录',
//     iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_prize.png',
//     path: '/pages/my/prize/index',
//   },
//   {
//     text: '帮助与反馈',
//     iconName: 'https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/my/icon_help.png',
//     path: '/pages/my/help/index',
//   },
// ])
</script>

<style lang="scss">
.my-page {
  min-height: 100vh;
  background: #f5f5f5;

  // padding-bottom: 212rpx;

  .bgcimg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 0;
  }
}

.user-info {
  height: 352rpx;
  background: linear-gradient(
    354deg,
    rgba(215, 204, 253, 0) 0%,
    rgba(213, 202, 253, 0.01) 2%,
    rgba(139, 110, 249, 0.39) 100%
  );
  z-index: 9;
  // margin-top: 212rpx;
  display: flex;

  align-items: flex-end;
  padding: 0rpx 20rpx;
  padding-bottom: 40rpx;

  background-size: 100% 100%;

  .avatar {
    border-radius: 50%;
    overflow: hidden;
    width: 104rpx;
    height: 104rpx;
    background: #8b6ef9;

    image {
      width: 100%;
      height: 100%;
    }
  }

  .info {
    z-index: 9;
    flex: 1;
    padding-left: 20rpx;

    .title {
      font-size: 32rpx;
      font-weight: 500;
      color: #13111a;
    }

    .desc {
      font-size: 24rpx;
      color: #999;
      margin-top: 10rpx;
    }
  }

  .scan-btn {
    width: 60rpx;
    height: 60rpx;

    image {
      width: 100%;
      height: 100%;
    }
  }
}

.record-section {
  display: flex;
  padding: 40rpx 20rpx;
  background: #fff;
  // margin-top: 20rpx;

  .record-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;

    image {
      width: 80rpx;
      height: 80rpx;
      margin-bottom: 16rpx;
    }

    text {
      font-size: 26rpx;
      color: #333;
    }
  }
}

.menu-list {
  margin-top: 20rpx;
  background: #fff;

  .menu-item {
    display: flex;
    align-items: center;
    padding: 30rpx;
    border-bottom: 1rpx solid #f5f5f5;

    .menu-icon {
      width: 40rpx;
      height: 40rpx;
      margin-right: 20rpx;

      image {
        width: 100%;
        height: 100%;
      }
    }

    .menu-name {
      flex: 1;
      font-size: 28rpx;
      color: #333;
    }

    .arrow {
      width: 32rpx;
      height: 32rpx;

      image {
        width: 100%;
        height: 100%;
      }
    }
  }
}

.tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100rpx;
  background: #fff;
  display: flex;
  border-top: 1rpx solid #f5f5f5;

  .tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    image {
      width: 48rpx;
      height: 48rpx;
      margin-bottom: 6rpx;
    }

    text {
      font-size: 20rpx;
      color: #999;
    }

    &.active {
      text {
        color: #8749f5;
      }
    }
  }
}
</style>
