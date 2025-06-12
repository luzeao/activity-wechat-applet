<template>
  <view class="my-page">
    <navigationBar :background="'transparent'" :title="'我的'" fixed="fixed" />

    <view class="infoCard" :style="[{ paddingTop: navBarHeight }]">
      <view class="user-info" @click="toNextPage('/pages/my/personal-data/index')">
        <view class="avatar" v-if="accountInfo?.avatarUrl">
          <view style="width: 100%; height: 100%">
            <Limage :src="accountInfo?.avatarUrl" mode="aspectFill" type="user"></Limage>
          </view>
        </view>
        <view class="avatar-temp" v-else>
          <view class="text">{{ accountInfo?.customerName ? accountInfo?.customerName[0] : '' }}</view>
        </view>
        <view class="info">
          <template v-if="accountInfo?.openId">
            <view class="title">{{ accountInfo?.customerName }}</view>
            <view class="descs" v-if="accountInfo?.promoter">
              <image
                :src="localImageUrl('images/vip.png')"
                mode="aspectFill"
                style="width: 28rpx; height: 28rpx"
              ></image>
              <text>活动达人</text>
            </view>
          </template>
          <template v-else>
            <view class="title">未登录</view>
            <view class="desc">点击登录享受更多精彩瞬间</view>
          </template>
        </view>

        <uni-icons type="right" size="20" color="#999"></uni-icons>
      </view>

      <view class="shareActivity" v-if="accountInfo?.enableRecommendExpert">
        <view class="describe">分享活动，领红包</view>
        <view class="toShare" @click="navigateToPage('/pages/expert/register/index')">去参与</view>
      </view>
    </view>

    <view class="container">
      <view class="record-section" v-if="accountInfo?.promoter">
        <template>
          <view
            class="record-item"
            v-for="(item, index) in expertMenuItems"
            :key="index"
            @click="toNextPage(item.path)"
          >
            <image :src="item.icon" mode="aspectFill"></image>
            <text>{{ item.name }}</text>
          </view>
        </template>
      </view>
      <view class="record-section common-record">
        <view
          class="record-item"
          v-for="(item, index) in commonMenuItems"
          :key="index"
          @click="toNextPage(item.path, { currentTab: item.tab })"
        >
          <image :src="item.icon" mode="aspectFill"></image>
          <text>{{ item.name }}</text>

          <span class="num" v-if="Number(item.num) > 99 && item.showNum">{{ '99+' }}</span>
          <span class="num" v-else-if="item.showNum">{{ item.num }}</span>
        </view>
      </view>

      <!-- 功能列表 -->
      <view class="menu-list">
        <view class="menu-item" v-for="(item, index) in basicMenuItems" :key="index" @click="toNextPage(item.path)">
          <view class="menu-icon">
            <image :src="item.icon" mode="aspectFill"></image>
          </view>
          <text class="menu-name">{{ item.name }}</text>
          <view class="arrow">
            <uni-icons type="right" size="20" color="#999"></uni-icons>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { navigateToPage, localImageUrl } from '@/utils/common'
import { useAccountStore } from '@/stores/index'
import { loginFunc } from '@/pages/account'
import qbdd from '@/assets/index/qbdd.png'
import cjjl from '@/assets/index/cjjl.png'
import dfw from '@/assets/index/dfw.png'
import tksh from '@/assets/index/tksh.png'
import pthd from '@/assets/index/pthd.png'
import fxjl from '@/assets/index/fxjl.png'
import wdqb from '@/assets/index/wdqb.png'
import bzwd from '@/assets/index/bzwd.png'
import ptjl from '@/assets/index/ptjl.png'
import lxkf from '@/assets/index/lxkf.png'
import { getAccountSummaryInfoAPI } from '@/https/component'
import { AccountSummaryInfoVo } from '@/https/component/index.d'

const { accountInfo, getAccountInfo } = useAccountStore()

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
  readonly icon: string | null

  /**
   * 菜单路径
   */
  readonly path: string

  /**
   * 是否需要授权
   */
  readonly isAuth?: boolean

  /**
   * 数量
   */
  num?: string

  /**
   * 类型
   */
  readonly type?: string

  /**
   * 是否显示数量
   */
  showNum?: boolean

  /**
   * 当前tab
   */
  tab?: number
}

/**
 * 达人模块菜单
 */
const expertMenuItems: IPageMenu[] = [
  {
    name: '平台活动',
    icon: pthd,
    path: '/pages/expert/activity/index',
  },
  {
    name: '分享记录',
    icon: fxjl,
    path: '/pages/expert/activity/share/index',
  },
  {
    name: '我的钱包',
    icon: wdqb,
    path: '/pages/expert/wallet/index',
  },
  {
    name: '帮助文档',
    icon: bzwd,
    path: '/pages/expert/register/index',
  },
]

/**
 * 公共菜单
 */
const commonMenuItems = ref<IPageMenu[]>([
  {
    name: '拼团记录',
    icon: ptjl,
    path: '/pages/my/group-list/index',
    num: '0',
    type: 'unformedGroupQuantity',
    showNum: false,
  },
  {
    name: '全部订单',
    icon: qbdd,
    path: '/pages/my/order-details/index',
    num: '0',
    type: 'pendingPaymentQuantity',
    showNum: false,
  },
  {
    name: '待服务',
    icon: dfw,
    path: '/pages/my/order-details/index',
    num: '0',
    type: 'pendingVerifyQuantity',
    showNum: false,
    tab: 2,
  },
  {
    name: '抽奖记录',
    icon: cjjl,
    path: '/pages/my/winning-details/index',
    num: '0',
    type: 'pendingExchangeQuantity',
    showNum: false,
  },
  {
    name: '退款/售后',
    icon: tksh,
    path: '/pages/my/order-details/index',
    num: '0',
    type: 'refundingQuantity',
    showNum: false,
    tab: 6,
  },
])

/**
 * 基础菜单
 */
const basicMenuItems: IPageMenu[] = [
  {
    name: '个人资料',
    icon: localImageUrl('index/gr.png'),
    path: '/pages/my/personal-data/index',
  },
  {
    name: '联系客服',
    icon: lxkf,
    path: '/pages/my/server-list/index',
    isAuth: false,
  },
  {
    name: '系统设置',
    icon: localImageUrl('index/xt.png'),
    path: '/pages/my/systemsetting/index',
    isAuth: false,
  },
]

/**
 * 获取个人中心统计数据
 */
const getAccountSummaryInfo = async () => {
  const res = await getAccountSummaryInfoAPI()
  commonMenuItems.value.forEach((item) => {
    if (res && item.type) {
      item.num = res[item.type as keyof AccountSummaryInfoVo]?.toString() || '0'
      item.showNum = item.num !== '0'
    }
  })
}

/**
 * 跳转下级页面
 * @param path 页面地址
 */
const toNextPage = async (path: string, options?: any) => {
  if (options?.currentTab) {
    navigateToPage(path, options)
  } else {
    navigateToPage(path)
  }
}

onShow(async () => {
  const res = await loginFunc()
  if (res) {
    const page = getCurrentPages()
    uni.setStorageSync('pageInfo', page[page.length - 1].$page.fullPath)
    uni.navigateTo({ url: `/pages/webViewLogin/index` })
  } else {
    getAccountInfo()
    getAccountSummaryInfo()
  }
})
</script>

<style lang="scss">
.my-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #decaff 0%, #f8f7fa 37%, #f8f7fa 100%);

  .container {
    padding: 0 20rpx;
  }
}

.infoCard {
  display: flex;
  flex-direction: column;
  padding: 0 20rpx 28rpx;

  gap: 26rpx;

  .user-info {
    z-index: 9;
    display: flex;
    align-items: center;
    gap: 16rpx;
    .avatar-temp {
      background-color: #8041e6;
      border-radius: 50%;
      overflow: hidden;
      width: 108rpx;
      height: 108rpx;
      position: relative;

      .text {
        position: absolute;
        font-size: 52rpx;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #fff;
      }
    }

    .avatar {
      border-radius: 50%;
      overflow: hidden;
      width: 108rpx;
      height: 108rpx;
      position: relative;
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

  border-radius: 24rpx;
  gap: 20rpx 0;

  &.common-record {
    margin-top: 20rpx;
    .record-item {
      width: 20%;
    }
  }

  .record-item {
    width: 25%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8rpx;
    position: relative;
    .num {
      min-width: 32rpx;
      max-width: 54rpx;
      height: 32rpx;
      border-radius: 16rpx;
      background: #ff5858;
      font-weight: bold;
      font-size: 24rpx;
      color: #ffffff;
      padding: 0 13rpx;
      position: absolute;
      top: -16rpx;
      right: 10%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    image {
      width: 80rpx;
      height: 80rpx;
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
