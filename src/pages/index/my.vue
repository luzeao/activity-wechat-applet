<template>
  <view class="my-page">
    <navigationBar :background="'transparent'" :title="'我的'" fixed="fixed" />

    <view class="infoCard" :style="[{ paddingTop: navBarHeight }]">
      <view class="user-info">
        <view class="avatar" v-if="userInfo?.avatarUrl">
          <image :src="userInfo?.avatarUrl" mode="aspectFill"></image>
        </view>
        <view class="avatar" v-else>
          <image src="https://oss.qieziyk.com/project/customer-wechat-applet/index/bgc.png" mode="aspectFill"></image>
          <view class="text">{{ userInfo?.nickName ? userInfo?.nickName[0] : '' }}</view>
        </view>
        <view class="info">
          <template v-if="userInfo?.openId">
            <view class="title">{{ userInfo?.nickName }}</view>
            <view class="descs" v-if="userInfo?.promoter">
              <image
                src="https://oss.qieziyk.com/project/customer-wechat-applet/images/vip.png"
                mode="aspectFit"
                style="width: 28rpx; height: 28rpx"
              ></image>
              <text>活动达人</text>
            </view>
          </template>
          <template v-else>
            <view class="title" @click="toNextPage('', true)">未登录</view>
            <view class="desc">点击登录享受更多精彩瞬间</view>
          </template>
        </view>

        <view class="scan-btn" @click="handleWxScanCode">
          <image
            style="width: 40rpx; height: 40rpx"
            src="https://oss.qieziyk.com/project/customer-wechat-applet/index/scan.png"
            mode="aspectFit"
          ></image>
        </view>
      </view>

      <view class="shareActivity" v-if="userInfo?.enableRecommendExpert">
        <view class="describe">分享活动，领红包</view>
        <view
          class="toShare"
          @click="navigateToPage('/pages/expert/register/index', { channel: userInfo?.recommendExpertChannel })"
          >去参与</view
        >
      </view>
    </view>

    <view class="container">
      <view class="record-section">
        <template v-if="userInfo?.promoter">
          <view
            class="record-item"
            v-for="(item, index) in expertMenuItems"
            :key="index"
            @click="toNextPage(item.path)"
          >
            <image :src="item.icon" mode="aspectFit"></image>
            <text>{{ item.name }}</text>
          </view>
        </template>

        <view class="record-item" v-for="(item, index) in commonMenuItems" :key="index" @click="toNextPage(item.path)">
          <image :src="item.icon" mode="aspectFit"></image>
          <text>{{ item.name }}</text>
        </view>
      </view>

      <!-- 功能列表 -->
      <view class="menu-list">
        <view
          class="menu-item"
          v-for="(item, index) in basicMenuItems"
          :key="index"
          @click="toNextPage(item.path, false, item.isAuth)"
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

  <CustomAuth
    ref="customAuthorizeRef"
    @on-logged="handleOnLogged"
    @on-authorized="handleOnAuthorized"
    @on-cancel-login="handleOnCancelAuth"
    @on-cancel-authorize="handleOnCancelAuth"
    @on-login-failed="handleOnAuthFailed"
    @on-authorize-failed="handleOnAuthFailed"
    @onClosed="hanldeOnClosed"
  />
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onHide, onLoad, onShow, onUnload } from '@dcloudio/uni-app'
import { useAccountStore } from '@/stores'
import { isNotEmpty, navigateToPage } from '@/utils/common'

const accountStore = useAccountStore()

/**
 * 自定义授权组件
 */
const customAuthorizeRef = ref<InstanceType<typeof CustomAuth>>()

/**
 * 获取用户基本信息
 */
const userInfo = computed(() => {
  return accountStore.config
})

/**
 * 导航条高度
 */
const navBarHeight = computed(() => {
  return uni.getStorageSync('navBarHeight') + 30 + 'px'
})

/**
 * 页面菜单接口
 */
interface IPageMenu {
  /**
   * 菜单名称
   */
  readonly name: string

  /**
   * 菜单icon
   */
  readonly icon: string

  /**
   * 菜单路径
   */
  readonly path: string

  /**
   * 是否需要授权
   */
  readonly isAuth?: boolean
}

/**
 * 达人模块菜单
 */
const expertMenuItems: IPageMenu[] = [
  {
    name: '平台活动',
    icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/icons/pintai.svg',
    path: '/pages/expert/activity/index',
  },
  {
    name: '分享记录',
    icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/icons/fenxiang.svg',
    path: '/pages/expert/activity/share/index',
  },
  {
    name: '我的钱包',
    icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/icons/wendang.svg',
    path: '/pages/expert/wallet/index',
  },
  {
    name: '帮助文档',
    icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/icons/bangzhu.svg',
    path: '/pages/expert/register/index',
  },
]

/**
 * 公共菜单
 */
const commonMenuItems: IPageMenu[] = [
  {
    name: '拼团记录',
    icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    path: '/pages/my/group-details/index',
  },
  {
    name: '报名记录',
    icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/bm.svg',
    path: '/pages/my/voting-details/index',
  },
  {
    name: '中奖记录',
    icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/zj.svg',
    path: '/pages/my/winning-details/index',
  },
  {
    name: '订单记录',
    icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/dd.svg',
    path: '/pages/my/order-details/index',
  },
]

/**
 * 基础菜单
 */
const basicMenuItems: IPageMenu[] = [
  {
    name: '个人资料',
    icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/gr.png',
    path: '/pages/my/personal-data/index',
  },
  {
    name: '课程表',
    icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/kcb.png',
    path: '/pages/class-table/index',
  },
  {
    name: '系统设置',
    icon: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/xt.png',
    path: '/pages/my/systemsetting/index',
    isAuth: false,
  },
]

/**
 * 是否需要验证手机号
 */
const isNeedAuthMobile = ref<boolean>(false)

/**
 * 跳转页面路径
 */
const jumpPagePath = ref<string>('')

/**
 * 跳转下级页面
 * @param path 页面地址
 * @param isAuthMobile 是否需要验证手机号码
 * @param isAuth 是否需要登录
 */
const toNextPage = async (path: string, isAuthMobile: boolean = false, isAuth: boolean = true) => {
  if (!isAuth) {
    navigateToPage(path)
    return Promise.resolve()
  }
  const { isLogin, isMobile } = await accountStore.checkLoginState()
  if (isLogin) {
    navigateToPage(path)
    return Promise.resolve()
  }
  uni.hideTabBar()
  isNeedAuthMobile.value = isAuthMobile
  jumpPagePath.value = path
  customAuthorizeRef.value.showLoginPopup(isAuthMobile)
}

/**
 * 处理登录成功回调
 * @param param
 */
const handleOnLogged = ({ openId, isAuthMobile }) => {
  if (!isNeedAuthMobile.value || isAuthMobile) {
    customAuthorizeRef.value?.closePopup()
    navigateToPage(jumpPagePath.value)
  }
}

/**
 * 处理授权手机号成功回调
 */
const handleOnAuthorized = () => {
  customAuthorizeRef.value?.closePopup()
  uni.showTabBar()
  navigateToPage(jumpPagePath.value)
}

/**
 * 处理取消事件
 */
const handleOnCancelAuth = () => {
  customAuthorizeRef.value?.closePopup()
  // TODO 弹窗提示处理取消授权
}

/**
 * 处理授权失败
 */
const handleOnAuthFailed = () => {
  customAuthorizeRef.value?.closePopup()
  // TODO 弹窗提示处理授权失败
}

/**
 * 处理授权关闭事件
 */
const hanldeOnClosed = () => {
  uni.showTabBar()
}

/**
 * 处理微信扫码
 */
const handleWxScanCode = () => {
  uni.authorize({
    scope: 'scope.camera',
    success() {
      // 用户同意授权
      handleScanQRCode()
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

/**
 * 处理扫描二维码
 */
const handleScanQRCode = () => {
  uni.scanCode({
    onlyFromCamera: true,
    success(res) {
      const { path, result } = res
      if (isNotEmpty(path)) {
        const pagePath = path.startsWith('/') ? path : `/${path}`
        navigateToPage(pagePath)
      }
      if (result) {
        uni.showModal({
          title: '扫描结果',
          content: result,
          showCancel: false,
          success: ({ confirm, cancel }) => {
            if (confirm) {
              uni.setClipboardData({
                data: 'result',
                success: () => {
                  uni.showToast({ title: '复制成功', icon: 'none' })
                },
              })
            }
          },
        })
      }
    },
  })
}

/**
 * 刷新当前账户状态
 */
const refreshAccountState = async () => {
  const { isLogin } = await accountStore.checkLoginState()
  if (isLogin) {
    accountStore.getAccountConfig()
  } else {
    accountStore.clearConfig()
  }
}

onLoad(() => {
  // 回到个人中心刷新页面登录状态
  refreshAccountState()
})

onShow(() => {
  // 回到页面显示TabBar
  uni.showTabBar()
  // 回到个人中心刷新页面登录状态
  refreshAccountState()
})
</script>

<style lang="scss">
.my-page {
  min-height: 100vh;
  background: #f5f5f5;

  .container {
    padding: 0 20rpx;
  }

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
