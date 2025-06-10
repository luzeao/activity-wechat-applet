<template>
  <view class="activity-container" :style="{ backgroundColor: activityModule.backgroundColor }">
    <navigationBar :background="''">
      <template v-if="activityModule.navigationBarEnabled">
        <Header :activityModule="activityModule" />
      </template>
      <template v-else>
        <view class="custom-navigation-bar">
          <image
            class="left_icon_back"
            mode="widthFix"
            :src="localImageUrl('images/back-icon-black.png')"
            @click="prevPage"
          ></image>
          <view class="title"> 活动详情 </view>
        </view>
      </template>
    </navigationBar>
    <!-- 自定义音频模块 -->
    <CostomVideo v-if="!activityModule.backgroundMusicUrl" :src="activityModule.backgroundMusicUrl" />
    <!-- 生成海报 -->
    <view class="poster-container fixed-item" @click="handlePoster">
      <image
        src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/icons/poster-icon.png"
      />
      <span>生成</span>
      <span>海报</span>
    </view>
    <!-- 联系商家 -->
    <view class="contact-container fixed-item" @click="handleContact">
      <image
        src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/icons/contact-icon.png"
      />
      <span>联系</span>
      <span>商家</span>
    </view>
    <!-- 弹幕区域 :已联调-->
    <!-- <DanmuBox v-if="activityModule.barrageEnabled" :activityModule="activityModule" /> -->
    <!-- 头图区域 :已联调-->
    <!-- <ImageSwiper v-if="activityModule.bannerEnabled" :activityModule="activityModule" /> -->
    <!-- 活动标题模块 :已联调-->
    <!-- <TitleModule v-if="activityModule.titleBarEnabled" :activityModule="activityModule" /> -->
    <!-- 倒计时区域 :已联调 -->
    <!-- <CountDown
      v-if="
        (activityModule.activityEndCountdownEnabled || activityModule.activityStartCountdownEnabled) &&
        !activityModule.titleBarEnabled
      "
      :activityModule="activityModule"
    /> -->
    <!-- 活动标题区域 :已联调 -->
    <!-- <ActivityTitle v-if="activityModule.activityTitleEnabled" :activityModule="activityModule" /> -->
    <!-- 围观区域  :接口数据过少 -->
    <!-- <ActivityWatching v-if="activityModule.onlookersEnabled" :activityModule="activityModule" /> -->
    <!-- 满团榜区域 -->
    <!-- <FullGroup :activityModule="activityModule" /> -->
    <!-- 商品区域 -->
    <!-- <GoodsList :activityModule="activityModule" /> -->
    <!-- 抽奖区域 -->
    <!-- <Prize :activityModule="activityModule" /> -->
    <!-- 活动详情图片区域 -->
    <!-- <ActivityDetail :activityModule="activityModule" /> -->
    <!-- 门店信息区域 -->
    <!-- <StoreInfo :activityModule="activityModule" /> -->
    <!-- 购买记录区域 -->
    <!-- <PurchaseRecord :activityModule="activityModule" /> -->
    <!-- 底部按钮 -->
    <!-- <ActivityButton :activityModule="activityModule" /> -->
  </view>
  <uni-popup ref="informationPopup" type="bottom" :safe-area="false" :is-mask-click="false">
    <Information :formValue="formValue" @closePopup="closeInformationPopup" @confirm="confirmInformation" />
  </uni-popup>
  <uni-popup ref="goodsPopup" type="bottom" :safe-area="false" :is-mask-click="false">
    <GoodsPopup :goodsList="goodsList" @closePopup="closeGoodsPopup" @confirm="confirmGoods" />
  </uni-popup>
</template>

<script setup lang="ts">
import { provide, ref } from 'vue'
import CostomVideo from './components/CustomVideo/index.vue' // 自定义音频模块
import DanmuBox from './components/DanmuBox/index.vue' // 弹幕模块
import Header from './components/header/index.vue' // 头部模块
import ImageSwiper from './components/ImageSwiper/index.vue' // 轮播图模块
import TitleModule from './components/titleModule/index.vue' // 标题模块
import ActivityTitle from './components/activityTitle/index.vue' // 活动标题模块
import CountDown from './components/countDown/index.vue' // 倒计时模块
import ActivityWatching from './components/ActivityWatching/index.vue' // 围观模块
import FullGroup from './components/fullGroup/index.vue' // 满团榜模块
import GoodsList from './components/goodsList/index.vue' // 商品模块
import Prize from './components/prizeBox/index.vue' // 抽奖模块
import StoreInfo from './components/storeInfo/index.vue' // 门店信息模块
import ActivityDetail from './components/activityDetail/index.vue' // 活动详情图片模块
import PurchaseRecord from './components/purchaseRecord/index.vue' // 购买记录模块
import ActivityButton from './components/activityButton/index.vue' // 底部按钮模块
import Information from './components/information/index.vue' // 信息模块
import GoodsPopup from './components/goodsPopup/index.vue' // 商品选择模块
import { onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import { getActivityBasicInfoAPI } from '@/https/activity'
import { loginFunc } from '@/pages/account'
import { useAccountStore } from '@/stores'
import { ActivityBasicInfoVo } from '@/https/activity/index.d'
import { localImageUrl } from '@/utils/common'

// 主配置数据
const activityModule = ref<ActivityBasicInfoVo>({} as ActivityBasicInfoVo)

// 信息弹窗
const informationPopup = ref()
// 商品弹窗
const goodsPopup = ref()
// 选中的商品id
const selectGoodsId = ref('')
// 提交的表单信息
const submitForm = ref([])
// 信息收集表单
const formValue = ref([
  {
    label: '姓名',
    type: 'text',
    value: null,
    id: '1',
    required: true,
  },
  {
    label: '手机号',
    type: 'number',
    value: null,
    id: '2',
    required: true,
  },
  {
    label: '报名日期',
    type: 'time',
    value: null,
    id: '3',
    required: true,
    placeholder: '请选择报名日期',
  },
  {
    label: '您本次参加活动是为了?',
    type: 'radio',
    value: null,
    id: '4',
    required: true,
    options: [
      {
        label: '孩子喜欢',
        value: '186',
      },
      {
        label: '有钱没地方花',
        value: '187',
      },
    ],
  },
  {
    label: '您希望孩子通过本次活动获得什么?',
    type: 'checkbox',
    value: [],
    id: '5',
    required: true,
    options: [
      {
        label: '得到老婆',
        value: '188',
      },
      {
        label: '得到二胎',
        value: '189',
      },
      {
        label: '得到钱',
        value: '190',
      },
    ],
  },
])
// 可选商品列表
const goodsList = ref([
  {
    id: '1',
    name: '商品1',
    price: 100,
    originPrice: 100,
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  },
  {
    id: '2',
    name: '商品2',
    price: 200,
    originPrice: 200,
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  },
  {
    id: '3',
    name: '商品3',
    price: 200,
    originPrice: 200,
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  },
])

/**
 * 购买回调
 * @param params type: buy:点击最下面的购买；original:点击原价购买；group:点击拼团购买；sign:点击商品立即报名
 */
const buyHandler = (params: any) => {
  if (params.type === 'buy') {
    // 如果是点击最下面的直接购买
    if (activityModule.value.goodsPopup) {
      // 1. 如果有多选商品弹出选择商品的弹窗
      goodsPopup.value?.open()
      return
    }
    // 2. 如果没有多选商品并且有多选商家的情况下，跳转到多选商家的页面
    if (!activityModule.value.goodsPopup && activityModule.value.multiMerchant) {
      // 跳转到多选商家页面
      uni.navigateTo({
        url: '/pages/activity/activityDetail/components/selectStore/index',
      })
      return
    }
    // 3. 如果没有多选商品并且也没有多选商家且有表单的情况下，弹出信息收集表单
    if (
      !activityModule.value.goodsPopup &&
      !activityModule.value.multiMerchant &&
      activityModule.value.informationPopup
    ) {
      informationPopup.value?.open()
      return
    }
    // 4. 如果没有多选商品且没有多选商家且没有表单的情况下，直接走支付流程
    if (
      !activityModule.value.goodsPopup &&
      !activityModule.value.multiMerchant &&
      !activityModule.value.informationPopup
    ) {
      payHandler({})
      return
    }
  } else {
    // 点击商品上的拼团，或者原价或者报名购买
    // 1. 如果有多选商家，跳转到多选商家的页面
    if (activityModule.value.multiMerchant) {
      uni.navigateTo({
        url: '/pages/activity/activityDetail/components/selectStore/index',
      })
      return
    }
    // 2. 如果没有多选商家且有表单，弹出信息收集表单
    if (!activityModule.value.multiMerchant && activityModule.value.informationPopup) {
      informationPopup.value?.open()
      return
    }
    // 3. 如果没有多选商家且没有表单，直接走支付流程
    if (!activityModule.value.multiMerchant && !activityModule.value.informationPopup) {
      payHandler({})
      return
    }
  }
}

/**
 * 支付回调
 */
const payHandler = (params: any) => {
  // TODO:支付流程
}

/**
 * 关闭信息弹窗
 */
const closeInformationPopup = () => {
  informationPopup.value.close()
}

/**
 * 确认提交信息表单
 */
const confirmInformation = (res: any) => {
  submitForm.value = res.map((item: any) => {
    return {
      id: item.id,
      value: item.value,
    }
  })
  closeInformationPopup()
  // 填写完信息后走支付流程
  payHandler({})
}

/**
 * 关闭商品弹窗
 */
const closeGoodsPopup = () => {
  goodsPopup.value.close()
}

/**
 * 确认提交商品表单
 */
const confirmGoods = (res: any) => {
  selectGoodsId.value = res

  goodsPopup.value.close()

  // 选择完商品后的逻辑
  if (activityModule.value.multiMerchant) {
    // 如果有多选商家，跳转到多选商家页面
    uni.navigateTo({
      url: '/pages/activity/activityDetail/components/selectStore/index',
    })
  } else if (activityModule.value.informationPopup) {
    // 如果有信息收集弹窗，打开信息收集弹窗
    informationPopup.value?.open()
  } else {
    // 如果没有多选商家也没有信息收集，直接走支付流程
    payHandler({})
  }
}

/**
 * 提供购买回调
 */
provide('buyHandler', buyHandler)

/**
 * 点击生成海报
 */
const handlePoster = () => {
  console.log('生成海报')
}

/**
 * 点击联系商家
 */
const handleContact = () => {
  console.log('联系商家')
  // TODO：拨打电话，后续替换成真实的电话
  uni.makePhoneCall({
    phoneNumber: '18600000000',
  })
}

/**
 * 获取活动基本配置
 */
const getBaseConfig = async () => {
  try {
    const res = await getActivityBasicInfoAPI(activityModule.value.activityId)
    activityModule.value = res
  } catch (err) {
    uni.switchTab({
      url: '/pages/index/index',
      success: () => {
        uni.showToast({
          title: '当前活动不存在',
          icon: 'none',
        })
      },
    })
  }
}

/**
 * 返回上一页
 */
const prevPage = () => {
  uni.switchTab({ url: '/pages/index/index' })
}

/**
 * 分享好友
 */
onShareAppMessage(() => {
  return {
    title: '分享',
    path: '/pages/activity/activityDetail/index',
    imageUrl: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  }
})

/**
 * 分享到朋友圈
 */
onShareTimeline(() => {
  return {
    title: '分享',
    path: '/pages/activity/activityDetail/index',
    imageUrl: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  }
})
const { getAccountInfo } = useAccountStore()
onLoad(async (options: any) => {
  const res = await loginFunc()
  if (res) {
    const page = getCurrentPages()
    uni.setStorageSync('pageInfo', page[page.length - 1].$page.fullPath)
    uni.navigateTo({ url: `/pages/webViewLogin/index` })
  } else {
    getAccountInfo()
  }
  activityModule.value.activityId = options.activityId
  getBaseConfig()
})
</script>

<style lang="scss">
.activity-container {
  width: 100%;
  height: 100%;
  overflow: auto;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 166rpx;
}
.custom-navigation-bar {
  width: 100%;
  display: flex;
  padding: 15 * 2rpx;
  .left_icon_back {
    width: 12 * 2rpx;
    height: 24 * 2rpx;
  }

  .title {
    // 12 * 2rpx + 17 * 2rpx;
    margin-left: calc(50% - 90rpx);
    font-size: 17 * 2rpx;
    color: #000;
  }
}

.fixed-item {
  width: 90rpx;
  height: 159rpx;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: fixed;
  right: 0;
  z-index: 11;
  border-radius: 12rpx 0rpx 0rpx 12rpx;
  color: #fff;
  font-weight: normal;
  font-size: 24rpx;

  image {
    width: 50rpx;
    height: 50rpx;
    margin-bottom: 12rpx;
  }

  &.poster-container {
    top: calc(264rpx + 88rpx);
  }

  &.contact-container {
    top: calc(443rpx + 88rpx);
  }
}
</style>
