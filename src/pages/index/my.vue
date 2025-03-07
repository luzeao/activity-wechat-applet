<template>
  <view class="my-page">
    <navigationBar :background="'transparent'" :title="'我的'" fixed="fixed" />

    <view class="infoCard" :style="[{ paddingTop: navBarHeight }]">
      <view class="user-info">
        <view class="avatar" v-if="userInfo?.avatarUrl">
          <image :src="userInfo?.avatarUrl" mode="aspectFill"></image>
        </view>
        <view class="avatar" v-else>
          <image src="./assets/bgc.png" mode="aspectFill"></image>
          <view class="text">{{ userInfo?.nickName ? userInfo?.nickName[0] : '' }}</view>
        </view>
        <view class="info">
          <template v-if="userInfo?.nickName">
            <view class="title">{{ userInfo?.nickName }}</view>
            <view class="descs" v-if="userInfo?.promoter">
              <image src="@/assets/images/vip.png" mode="aspectFit" style="width: 28rpx; height: 28rpx"></image>
              <text>活动达人</text>
            </view>
          </template>
          <template v-else>
            <view class="title" @click="toNextPage('')">未登录</view>
            <view class="desc">点击登录享受更多精彩瞬间</view>
          </template>
        </view>

        <view class="scan-btn" @click="openCodeClick">
          <image style="width: 40rpx; height: 40rpx" src="./assets/scan.png" mode="aspectFit"></image>
        </view>
      </view>

      <view class="shareActivity" v-if="userInfo?.enableRecommendExpert">
        <view class="describe">分享活动，领红包</view>
        <view
          class="toShare"
          @click="nextPage(`/pages/my/platformEnter/index?channel=${userInfo?.recommendExpertChannel}`)"
          >去参与</view
        >
      </view>
    </view>

    <view class="container">
      <view class="record-section">
        <template v-if="userInfo?.promoter">
          <view class="record-item" v-for="(item, index) in expertMenus" :key="index" @click="toNextPage(item.url)">
            <image :src="item.icon" mode="aspectFit"></image>
            <text>{{ item.name }}</text>
          </view>
        </template>

        <view class="record-item" v-for="(item, index) in records" :key="index" @click="toNextPage(item.url)">
          <image :src="item.icon" mode="aspectFit"></image>
          <text>{{ item.name }}</text>
        </view>
      </view>

      <!-- 功能列表 -->
      <view class="menu-list">
        <view
          class="menu-item"
          v-for="(item, index) in menus"
          :key="index"
          @click="toNextPage(item.url, false, item.auth)"
        >
          <view class="menu-icon">
            <image :src="item.icon" mode="aspectFit"></image>
          </view>
          <text class="menu-name">{{ item.name }}</text>
          <view class="arrow">
            <uni-icons type="right" size="20" color="#999"></uni-icons>
          </view>
        </view>
      </view>
    </view>
  </view>
  <!-- <uni-popup ref="loginPopup" type="bottom" :safe-area="false" @change="popupChange">
    <view class="auth-popup">
      <view class="auth-header">
        <image src="@/assets/images/logo.png" mode="aspectFit" style="width: 50rpx; height: 50rpx; border-radius: 50%">
        </image>
        <text>茄子有课 申请</text>
      </view>
      <view class="auth-content"> 获取你的授权信息 </view>
      <view class="auth-desc"> 你的授权信息将用于小程序登录 </view>
      <view class="auth-btns">
        <button class="btn-refuse" @click="closePopup">拒绝</button>
        <button class="btn-allow" @click="handleWxLogin">允许</button>
      </view>
    </view>
  </uni-popup> -->
  <!-- <EChackLogin
    v-model:loginPopupFlag="loginPopupFlag"
    v-model:mobilePopupFlag="mobilePopupFlag"
    @popupChange="popupChange"
    @getUserInfo="getUser"
  ></EChackLogin> -->
  <!-- @on-login-failed="handleOnLoginFailed" -->
  <!-- @on-authorize-failed="handleOnAuthorizeFailed" -->
  <CustomAuth
    ref="customAuthorizeRef"
    @on-logged="handleOnLogged"
    @on-cancel-login="handleOnCancelLogin"
    @on-authorized="handleOnAuthorized"
    @on-cancel-authorize="handleOnCancelAuthorize"
    @onClosed="hanldeOnClosed"
  />
</template>

<script setup lang="ts">
import { useUserStore, useAccountStore, AccountConfig } from '@/stores'
import { wxLogin } from '@/core/sign/index'
import { computed, reactive, ref, watch } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { getUserInfoAPI } from '@/api/user'
import img_pt from './assets/pt.svg'
import img_bm from './assets/bm.svg'
import img_zj from './assets/zj.svg'
import img_dd from './assets/dd.svg'
import img_menu1 from './assets/gr.png'
import img_menu2 from './assets/cy.png'
import img_menu3 from './assets/kcb.png'
import img_menu4 from './assets/xt.png'
import pintai from '@/assets/icons/pintai.svg'
import bangzhu from '@/assets/icons/bangzhu.svg'
import fenxiang from '@/assets/icons/fenxiang.svg'
import wendang from '@/assets/icons/wendang.svg'

import { checkAndGetUserInfo, checkUserState } from '@/utils/user'

const loginPopupFlag = ref(false)
const mobilePopupFlag = ref(false)
const customAuthorizeRef = ref()

const userInfo = computed(() => {
  const accountStore = useAccountStore()
  console.log('userInfo>>>computed>>>', accountStore)
  return accountStore.config
})
/**
 * const userInfo = ref({
  customerName: '',
  avatarUrl: '',
  promoter: false,
  enableRecommendExpert: false,
  recommendExpertChannel: null,
})
 */

const navBarHeight = ref()
const expertMenus = [
  { name: '平台活动', icon: pintai, url: '/pages/my/group-activity/index' },
  { name: '分享记录', icon: fenxiang, url: '/pages/my/group-share/index' },
  { name: '我的钱包', icon: wendang, url: '/pages/my/expert/wallet' },
  // { name: '帮助文档', icon: bangzhu, url: '/pages/my/group-word/index' },
  { name: '帮助文档', icon: bangzhu, url: '/pages/my/platformEnter/index' },
]

const records = [
  { name: '拼团记录', icon: img_pt, url: '/pages/my/group-details/index' },
  { name: '报名记录', icon: img_bm, url: '/pages/my/voting-details/index' },
  { name: '中奖记录', icon: img_zj, url: '/pages/my/winning-details/index' },
  { name: '订单记录', icon: img_dd, url: '/pages/my/order-details/index' },
]

const menus = [
  { name: '个人资料', icon: img_menu1, url: '/pages/my/personal-data/index', auth: true },
  // { name: '成员管理', icon: img_menu2, url: '/pages/my/member-manage/index' },
  { name: '课程表', icon: img_menu3, url: '/pages/class-table/index', auth: true },
  { name: '系统设置', icon: img_menu4, url: '/pages/my/systemsetting/index', auth: false },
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
        uni.navigateTo({
          url: '/pages/my/scan-list/index?storeId=' + res.result,
        })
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
const popupChange = ({ showTabbar }) => {
  console.log(showTabbar, 'popupChange=>>>showTabbar')

  if (showTabbar) {
    //展示
    uni.showTabBar()
    return
  }
}

const getUser = () => {
  console.log('执行了')

  // getUserInfo()
}
const isNeedMobile = ref<boolean>(false)
const pageRouterPath = ref<string>('')
const toNextPage = async (url: string, isMobile: boolean = false, isAuth: boolean = true) => {
  if (!isAuth) {
    uni.navigateTo({
      url,
    })
    return false
  }

  // const { isLogin, isBindMobile, isPromoter } = await customAuthorizeRef.value?.checkLoginState()
  // console.log('isLogin, isBindMobile, isPromoter>>>', isLogin, isBindMobile, isPromoter)
  // if (isLogin) {
  //   uni.navigateTo({
  //     url,
  //   })
  //   return false
  // } else {
  //   uni.hideTabBar()
  // }

  // isNeedMobile.value = isMobile
  // pageRouterPath.value = url

  // customAuthorizeRef.value?.showLoginPopup(isMobile)
}

const handleOnLogged = ({ openId, isBindMobile }) => {
  if (!isNeedMobile.value) {
    customAuthorizeRef.value?.closePopup()
    if (pageRouterPath.value) {
      uni.navigateTo({
        url: pageRouterPath.value,
      })
    }
  }

  console.log('handleOnLogged>>>', openId, isBindMobile)
}

const handleOnCancelLogin = () => {
  console.log('handleOnCancelLogin>>>用户取消了授权登录')
  customAuthorizeRef.value?.closePopup()
}

const handleOnAuthorized = () => {
  console.log('handleOnAuthorized>>>用户授权绑定手机号成功')
  customAuthorizeRef.value?.closePopup()
  if (pageRouterPath.value) {
    uni.navigateTo({
      url: pageRouterPath.value,
    })
  }
}

const handleOnCancelAuthorize = () => {
  console.log('handleOnCancelAuthorize>>>用户取消了授权手机号码')
  customAuthorizeRef.value?.closePopup()
}

const hanldeOnClosed = () => {
  uni.showTabBar()
}

const login = async () => {
  const { isLogin } = await checkUserState()

  if (!isLogin) {
    uni.hideTabBar()
    loginPopupFlag.value = true
    return false
  }
  return true
}

const toMenu = async (item: any) => {
  if (item.name !== '系统设置') {
    const flag = await login()

    if (!flag) return
    uni.navigateTo({
      url: item.url,
    })
  }

  uni.navigateTo({
    url: item.url,
  })
}

onShow(() => {
  // const token = uni.getStorageSync('token')
  /**
   * console.log('执行了')
  console.log(token, 'onShow=>>>token')
  if (token && token !== '' && token.length > 0) {
    // getUserInfo()
  }
   */
})

const userStore = useUserStore()
const { config } = useAccountStore()
const getUserInfo = async () => {
  try {
    const res: any = await getUserInfoAPI()
    console.log(res, '获取用户信息')
    const { data } = res
    if (data) {
      userStore.setUserInfo({ ...data, ...userStore.userInfo })
      userInfo.value = data
      console.log(userStore.userInfo, '1111111111111111111111')
    }
  } catch (error) {
    console.error('获取用户信息失败:', error)
  }
}
const toRecord = async (item: any) => {
  const flag = await login()
  if (!flag) return
  uni.navigateTo({
    url: item.url,
  })
}
const nextPage = (url: string) => {
  uni.navigateTo({
    url,
  })
}
onLoad(() => {
  navBarHeight.value = uni.getStorageSync('navBarHeight') + 30 + 'px'
})
</script>

<style lang="scss">
.my-page {
  min-height: 100vh;
  background: #f5f5f5;

  .container {
    padding: 0 20rpx;
  }

  // padding-bottom: 212rpx;

  .bgcimg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 0;
  }
}

.infoCard {
  display: flex;
  flex-direction: column;
  padding: 0 20rpx 28rpx;
  background-image: linear-gradient(to right, #f0f6f2 60%, #f3f2f9 100%);
  gap: 26rpx;

  .user-info {
    z-index: 9;
    display: flex;
    align-items: flex-end;
    gap: 16rpx;

    .avatar {
      border-radius: 50%;
      overflow: hidden;
      width: 108rpx;
      height: 108rpx;
      background: #8b6ef9;
      position: relative;

      .text {
        position: absolute;
        font-size: 52rpx;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #fff;
      }

      image {
        width: 100%;
        height: 100%;
      }
    }

    .info {
      height: 104rpx;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 13rpx;

      .title {
        font-size: 32rpx;
        font-weight: 500;
        color: #13111a;
      }

      .desc {
        font-size: 24rpx;
        color: #999;
      }

      .descs {
        display: flex;
        align-items: center;
        font-size: 24rpx;
        color: #999;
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

  .shareActivity {
    padding: 20rpx 30rpx;
    border-radius: 16rpx;
    background-image: linear-gradient(to right, #a071ec, #8041e6);
    display: flex;
    align-items: center;
    justify-content: space-between;

    .describe {
      font-size: 28rpx;
      color: #fff;
    }

    .toShare {
      width: 124rpx;
      height: 48rpx;
      border-radius: 24rpx;
      background-color: #fff;
      color: rgb(128, 65, 230);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20rpx;

      &:active {
        opacity: 0.8;
      }
    }
  }
}

.record-section {
  display: flex;
  flex-wrap: wrap;
  padding: 40rpx 30rpx;
  background: #fff;
  // margin-top: 20rpx;
  border-radius: 24rpx;
  gap: 20rpx 0;

  .record-item {
    width: 25%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8rpx;

    image {
      width: 96rpx;
      height: 96rpx;
    }

    text {
      font-size: 24rpx;
      color: #0d0919;
    }
  }
}

.menu-list {
  margin-top: 20rpx;
  background: #fff;
  border-radius: 24rpx;
  padding: 0 42rpx;

  .menu-item {
    display: flex;
    align-items: center;
    padding: 40rpx 0;
    position: relative;
    gap: 24rpx;

    &::after {
      content: '';
      position: absolute;
      width: 81.97%;
      bottom: 0;
      background-color: rgb(248, 247, 250);
      height: 2rpx;
      left: 50%;
      transform: translateX(-50%);
    }

    .menu-icon {
      width: 36rpx;
      height: 36rpx;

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

.auth-popup {
  // width: 600rpx;
  background: #fff;
  border-radius: 24rpx;
  padding: 40rpx 30rpx;

  .auth-header {
    display: flex;
    align-items: center;
    // justify-content: center;
    margin-bottom: 30rpx;

    image {
      width: 40rpx;
      height: 40rpx;
      margin-right: 10rpx;
    }

    text {
      font-size: 32rpx;
      color: #333;
    }
  }

  .auth-content {
    // text-align: center;
    font-size: 32rpx;
    color: #333;
    margin-bottom: 20rpx;
    font-weight: 600;
  }

  .auth-desc {
    // text-align: center;
    font-size: 26rpx;
    color: #999;
    margin-bottom: 40rpx;
  }

  .auth-btns {
    display: flex;
    justify-content: space-between;

    button {
      width: 240rpx;
      height: 80rpx;
      line-height: 80rpx;
      text-align: center;
      border-radius: 8rpx;
      font-size: 28rpx;
    }

    .btn-refuse {
      background: #f5f5f5;
      color: #07c160;
    }

    .btn-allow {
      background: #07c160;
      color: #fff;
    }
  }
}
</style>
