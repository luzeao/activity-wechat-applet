<template>
  <view class="activity-container" style="background-color: pink">
    <navigationBar :background="''">
      <template>
        <Header :activityModule="activityModule" />
      </template>
    </navigationBar>
    <!-- 自定义音频模块 -->
    <CostomVideo src="123123" />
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
    <!-- 弹幕区域 -->
    <!-- <DanmuBox :activityModule="activityModule" /> -->
    <!-- 头图区域 -->
    <!-- <ImageSwiper :activityModule="activityModule" /> -->
    <!-- 活动标题模块 -->
    <!-- <TitleModule :activityModule="activityModule" /> -->
    <!-- 活动标题区域 -->
    <!-- <ActivityTitle :activityModule="activityModule" /> -->
    <!-- 倒计时区域 -->
    <!-- <CountDown :activityModule="activityModule" /> -->
    <!-- 围观区域 -->
    <!-- <ActivityWatching :activityModule="activityModule" /> -->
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
    <ActivityButton :activityModule="activityModule" />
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
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'
import { isEmpty } from '@/utils/common'

// 主配置数据
const activityModule = ref({
  activityId: '123', // 活动id
  showHeader: true, // 是否展示自定义头
  headerModule: 'headerModuleOne', // 自定义头模块ID
  showDanmu: true, // 是否展示弹幕
  danmuModule: 'danmuModuleOne', // 弹幕模块ID
  showImageSwiper: true, // 是否展示轮播图
  imageSwiperModule: 'imageSwiperModuleOne', // 轮播图模块ID
  showTitle: true, // 是否展示标题
  titleModule: 'titleModuleOne', // 标题模块ID
  backgroundId: 'titleBackgroundId', // 标题背景ID
  showActivityTitle: true, // 是否展示活动标题
  activityTitleModule: 'activityTitleModuleOne', // 活动标题模块ID
  showCountdown: true, // 是否展示倒计时
  countdownModule: 'countdownModuleOne', // 倒计时模块ID
  showWatch: true, // 是否展示围观
  watchModule: 'watchModuleOne', // 围观模块ID
  showFullGroup: true, // 是否展示满团榜
  fullGroupModule: 'fullGroupModuleOne', // 满团榜模块ID
  showGoods: true, // 是否展示商品
  goodsType: 'sign', // 商品类型
  goodsModule: 'goodsModuleOne', // 商品模块ID
  showPrize: true, // 是否展示抽奖
  prizeModule: 'BlindBox', // 抽奖模块ID
  showStoreInfo: true, // 是否展示门店信息
  storeInfoModule: 'storeInfoModuleOne', // 门店信息模块ID
  showImageList: true, // 是否展示活动详情图片
  imageListModule: 'imageListModuleOne', // 活动详情图片模块ID
  showPurchaseRecord: true, // 是否展示购买记录
  purchaseRecordModule: 'purchaseRecordModuleOne', // 购买记录模块ID
  showActivityButton: true, // 是否展示底部按钮
  activityButtonModule: 'activityButtonModuleOne', // 底部按钮模块ID
  showActivityDetail: true, // 是否展示活动详情
  activityDetailModule: 'activityDetailModuleOne', // 活动详情模块ID
  showMusic: true, // 是否展示音乐
  informationPopup: true, // 是否有自定义表单
  goodsPopup: true, // 是否有商品选择
})

// 信息弹窗
const informationPopup = ref()
// 商品弹窗
const goodsPopup = ref()
// 选中的商品id
const selectGoodsId = ref('')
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
])

/**
 * 购买回调
 * @param params type: 购买类型 buy:点击最下面的购买
 */
const buyHandler = (params: any) => {
  if (params.type === 'buy') {
    // 如果是点击最下面的直接购买并且多选商品
    if (activityModule.value.goodsPopup) {
      goodsPopup.value?.open()
      return
    }
    // 如果没有商品选择弹窗并且有自定义表单
    if (!activityModule.value.goodsPopup && activityModule.value.informationPopup) {
      // TODO: 调用接口查询活动信息
      informationPopup.value?.open()
      return
    }
  }
  // 如果不是点击直接购买并且有自定义表单
  if (params.type !== 'buy' && activityModule.value.informationPopup) {
    informationPopup.value?.open()
    return
  }
  // 如果不是点击的直接购买并且没有表单收集直接进入付款流程
}
provide('buyHandler', buyHandler)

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
  console.log(res)
  closeInformationPopup()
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
  if (activityModule.value.informationPopup) {
    // TODO: 选择完商品之后打开信息收集弹窗
    informationPopup.value?.open()
  }
}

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
