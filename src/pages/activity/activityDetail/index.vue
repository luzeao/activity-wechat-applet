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
          <view class="title"> {{ activityModule.activityTitle || '活动详情' }} </view>
        </view>
      </template>
    </navigationBar>
    <!-- 自定义音频模块 -->
    <CostomVideo ref="customVideo" v-if="activityModule.backgroundMusicUrl" :src="activityModule.backgroundMusicUrl" />
    <!-- 生成海报 -->
    <view class="poster-container fixed-item" @click="handlePoster">
      <image src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/poster-icon.png" />
      <span>生成</span>
      <span>海报</span>
    </view>
    <!-- 联系商家 -->
    <view class="contact-container fixed-item" @click="makePhoneCall" v-if="activityModule.contactPhoneNumber">
      <image src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/contact-icon.png" />
      <span>联系</span>
      <span>商家</span>
    </view>
    <!-- 弹幕区域 :已联调-->
    <DanmuBox v-if="activityModule.barrageEnabled" :activityModule="activityModule" />
    <!-- 头图区域 :已联调-->
    <ImageSwiper v-if="activityModule.bannerEnabled" :activityModule="activityModule" />
    <!-- 活动标题模块 :已联调-->
    <TitleModule v-if="activityModule.titleBarEnabled" :activityModule="activityModule" />
    <!-- 倒计时区域 :已联调 -->
    <CountDown
      v-if="
        (activityModule.activityEndCountdownEnabled || activityModule.activityStartCountdownEnabled) &&
        !activityModule.titleBarEnabled
      "
      :activityModule="activityModule"
    />
    <!-- 活动标题区域 :已联调 -->
    <ActivityTitle v-if="activityModule.activityTitleEnabled" :activityModule="activityModule" />
    <!-- 围观区域  :已联调 -->
    <ActivityWatching v-if="activityModule.onlookersEnabled" :activityModule="activityModule" />
    <!-- 满团榜区域 :已联调-->
    <FullGroup v-if="activityModule.groupRecordEnabled" :activityModule="activityModule" />
    <!-- 商品区域 :已联调 -->
    <GoodsList v-if="activityModule.productConfigEnabled" :activityModule="activityModule" />
    <!-- 抽奖区域 :已联调 -->
    <Prize v-if="activityModule.lotteryEnabled" :activityModule="activityModule" />
    <!-- 活动详情图片区域 :已联调 -->
    <ActivityDetail v-if="activityModule.contentEnabled" :activityModule="activityModule" />
    <!-- 门店信息区域 :已联调 -->
    <StoreInfo v-if="activityModule.merchantStoreEnabled" :activityModule="activityModule" />
    <!-- 购买记录区域 :已联调 -->
    <PurchaseRecord v-if="activityModule.purchaseRecordEnabled" :activityModule="activityModule" />
    <!-- 页面主按钮 -->
    <ActivityButton v-if="activityModule.mainButtonEnabled" :activityModule="activityModule" />
  </view>
  <uni-popup ref="informationPopup" type="bottom" :safe-area="false" :is-mask-click="false">
    <Information :formValue="formValue" @closePopup="closeInformationPopup" @confirm="confirmInformation" />
  </uni-popup>
  <uni-popup ref="goodsPopup" type="bottom" :safe-area="false" :is-mask-click="false">
    <GoodsPopup :goodsList="goodsList" @closePopup="closeGoodsPopup" @confirm="confirmGoods" />
  </uni-popup>
  <!-- 联系商家弹窗：暂时注释 -->
  <uni-popup ref="concatPopup" type="dialog" v-if="storeInfo">
    <view class="concatStore">
      <image :src="storeInfo.storeServiceQRCode" class="store-service-qr-code" />
      <view class="store-service-title">扫码联系客服</view>
      <view class="store-service-phone" @click="callPhone(storeInfo.storeServiceMobile)">
        手机号：{{ mobile(storeInfo.storeServiceMobile) }}
        <image
          v-if="storeInfo.storeServiceMobile"
          src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/store/phone-icon.png"
        />
      </view>
      <image
        @click="concatPopup.close()"
        src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/close-white.png"
        class="close-icon"
      />
    </view>
  </uni-popup>

  <!-- 分享拼团弹窗 -->
  <uni-popup ref="shareGroupPopup" type="center" :is-mask-click="false">
    <view class="GroupPopup" v-if="isNotEmpty(groupShareData)">
      <view class="title">
        <view class="avatar">
          <view v-if="groupShareData.avatarUrl" class="image">
            <Limage :src="groupShareData.avatarUrl" type="user" />
          </view>
          <view v-else class="image">
            {{ groupShareData.customerName[0] }}
          </view>
        </view>
        <view class="customerName">{{ groupShareData.customerName }}</view>
        <view class="text">给你分享了活动</view>
      </view>
      <view class="image">
        <Limage :src="groupShareData.shareCoverPictureUrl" v-if="groupShareData.shareCoverPictureUrl" />
      </view>
      <view class="name-price">
        <view class="name">{{ groupShareData.shareTitle }}</view>
        <view class="price">
          <view class="old" v-if="!groupShareData.originPriceVisible"> ￥{{ groupShareData.originalPrice }} </view>
          <view class="new"><span style="font-size: 24rpx">￥</span>{{ groupShareData.activityPrice }}</view>
        </view>
      </view>
      <view class="button" @click="buyHandler({ groupId: groupShareData.groupRecordId, type: 'joinGroup' })">
        直接拼团
      </view>
      <view class="close" @click="shareGroupPopup.close()">
        <view class="icon">×</view>
      </view>
    </view>
  </uni-popup>

  <CustomAuth
    ref="customAuthorizeRef"
    @on-authorized="handleOnAuthorized"
    @on-cancel-login="hanldeOnClosed"
    @on-cancel-authorize="hanldeOnClosed"
    @on-login-failed="hanldeOnClosed"
    @on-authorize-failed="hanldeOnClosed"
    @onClosed="hanldeOnClosed"
  />
</template>

<script setup lang="ts">
import { computed, onUnmounted, provide, reactive, ref } from 'vue'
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
import { onHide, onLoad, onShareAppMessage, onShareTimeline, onShow } from '@dcloudio/uni-app'
import {
  activityGroupCreateAPI,
  activityGroupJoinAPI,
  getActivityBasicInfoAPI,
  getActivityInformationFormAPI,
  originBuyAPI,
  getActivityGroupShareAPI,
} from '@/https/activity'
import { loginFunc } from '@/pages/account'
import { useAccountStore } from '@/stores'
import {
  ActivityBasicInfoVo,
  ActivityInformationFormRecordVo,
  ActivityProductRecordVo,
  ActivityGroupShareInfoVo,
} from '@/https/activity/index.d'
import { isEmpty, isNotEmpty, localImageUrl, navigateToPage, payment } from '@/utils/common'
import { useActivityShare } from '@/core/hooks/useActivityShare'
import { timeRangeBuryingPoint } from '@/utils/buryingPoint'
import { InformationTypeEnums } from '@/types/enums.d'

const { generateShareAppMessage, generateShareTimeLine, generateActivityPoster } = useActivityShare()

const payAPI = reactive({
  origin: originBuyAPI,
  opengroup: activityGroupCreateAPI,
  joinGroup: activityGroupJoinAPI,
})

// 授权组件
const customAuthorizeRef = ref<any>()
// 主配置数据
const activityModule = ref<ActivityBasicInfoVo>({} as ActivityBasicInfoVo)
// 分享弹窗
const shareGroupPopup = ref()
// 分享数据
const groupShareData = ref<ActivityGroupShareInfoVo>()
// 信息弹窗
const informationPopup = ref()
// 商品弹窗
const goodsPopup = ref()
// 联系商家弹窗
const concatPopup = ref()
// 音乐ref
const customVideo = ref()
// 选中的商品id
const selectGood = ref<ActivityProductRecordVo>({} as ActivityProductRecordVo)
// 提交的表单信息
const submitForm = ref<ActivityInformationFormRecordVo[]>([])
// 信息收集表单
const formValue = ref<ActivityInformationFormRecordVo[]>([])
// 可选商品列表
const goodsList = ref<ActivityProductRecordVo[]>([])
// 调用购买方法的参数
const buyParams = ref<any>({})
// 联系商家信息
const storeInfo = ref<any>()
// 分享信息
const shareData = ref<{ title: string; imageUrl: string; query: string }>(
  {} as { title: string; imageUrl: string; query: string },
)
// 点击购买类型
const buyType = ref<string>('')
const productObj = ref<{ goodsId: string; stageId?: string; groupId?: string }>({
  goodsId: '',
  stageId: '',
  groupId: '',
})

// 手机号脱敏
const mobile = (val: string) => {
  if (!val) return '--'
  return val.replace(/(\d{3})\d{4}(\d(4))/, '$1****$2')
}

/**
 * 处理授权弹窗关闭
 */
const hanldeOnClosed = () => {
  customAuthorizeRef.value.closePopup()
}

/**
 * 授权成功
 */
const handleOnAuthorized = async () => {
  hanldeOnClosed()
  const params = buyParams.value
  buyType.value = params.type
  goodsList.value = uni.getStorageSync('goodsList')
  // 如果没有多个商品，并且不是阶梯商品那么就直接选中当前商品id
  const multiGoods =
    goodsList.value.length > 1 || goodsList.value.some((item) => item.stagedGroupEnabled && item.groupBuyingEnabled)
  if (!multiGoods) {
    // 如果只有一个商品且没有阶梯，直接选中当前商品
    selectGood.value = goodsList.value[0]
  }
  if (activityModule.value.informationEnabled) {
    getInformation()
  }
  if (params.type === 'buy') {
    buyType.value = goodsList.value.some((item) => item.generalGroupEnabled && item.groupBuyingEnabled)
      ? 'opengroup'
      : 'origin'
    // 如果是点击最下面的直接购买
    if (multiGoods) {
      // 1. 如果有多选商品弹出选择商品的弹窗
      goodsPopup.value?.open()
      return
    }
    // 2. 如果没有多选商品并且有多选商家的情况下，跳转到多选商家的页面
    if (!multiGoods && activityModule.value.platformed) {
      // 跳转到多选商家页面
      navigateToPage('/pages/activity/activityDetail/components/selectStore/index', {
        productId: selectGood.value.productId,
        informationEnabled: activityModule.value.informationEnabled,
        activityId: activityModule.value.activityId,
        optionalMerchantQuantity: activityModule.value.optionalMerchantQuantity,
        type: buyType.value,
      })
      return
    }
    // 3. 如果没有多选商品并且也没有多选商家且有表单的情况下，弹出信息收集表单
    if (!multiGoods && !activityModule.value.platformed && activityModule.value.informationEnabled) {
      informationPopup.value?.open()
      return
    }
    // 4. 如果没有多选商品且没有多选商家且没有表单的情况下，直接走支付流程
    if (!multiGoods && !activityModule.value.platformed && !activityModule.value.informationEnabled) {
      payHandler({
        activityId: activityModule.value.activityId,
        productId: selectGood.value.productId,
        type: buyType.value,
      })
      return
    }
  } else {
    // 点击商品上的拼团，或者原价或者普通拼团
    // 1. 如果有多选商家，跳转到多选商家的页面
    if (activityModule.value.platformed) {
      navigateToPage('/pages/activity/activityDetail/components/selectStore/index', {
        productId: params.goodsId,
        type: buyType.value,
        groupId: params.groupId,
        informationEnabled: activityModule.value.informationEnabled,
        activityId: activityModule.value.activityId,
        optionalMerchantQuantity: activityModule.value.optionalMerchantQuantity,
        stageId: params.stageId,
      })
      return
    }
    // 2. 如果没有多选商家且有表单，弹出信息收集表单
    if (!activityModule.value.platformed && activityModule.value.informationEnabled) {
      goodsPopup.value?.close()
      productObj.value = {
        goodsId: params.goodsId,
        groupId: params.groupId,
        stageId: params.stageId,
      }
      informationPopup.value?.open()
      return
    }
    // 3. 如果没有多选商家且没有表单，直接走支付流程
    if (!activityModule.value.platformed && !activityModule.value.informationEnabled) {
      payHandler({
        activityId: activityModule.value.activityId,
        productId: params.goodsId,
        type: buyType.value,
        groupId: params.groupId,
        stageId: params.stageId,
      })
      return
    }
  }
}

/**
 * 购买回调
 * @param params type: buy:点击最下面的购买；original:点击原价购买；
 */
const buyHandler = async (params: any) => {
  buyParams.value = params
  const { bindMobile } = await useAccountStore().getAccountState()

  if (!bindMobile) {
    customAuthorizeRef.value.showAuthorizePopup()
    return Promise.resolve()
  }
  handleOnAuthorized()
}

/**
 * 获取信息收集表单
 */
const getInformation = async () => {
  const { items } = await getActivityInformationFormAPI(activityModule.value.activityId)
  formValue.value = items
}

/**
 * 获取拼团分享数据
 * @param activityId 活动编号
 * @param groupId 拼团编号
 */
const getGroupActivityInfo = async (activityId: string, groupId: string) => {
  try {
    const res = await getActivityGroupShareAPI({ activityId, groupId })
    // 检查API返回的数据结构
    if (res) {
      groupShareData.value = res
      console.log('拼团分享数据:', groupShareData.value)
      shareGroupPopup.value.open()
    } else {
      console.error('API返回数据格式错误:', res)
    }
  } catch (error) {
    console.error('获取拼团分享数据失败:', error)
  }
}

/**
 * 支付回调
 */
const payHandler = async (params: any) => {
  let res
  if (params.type == 'opengroup') {
    delete params.type
    res = await payAPI.opengroup({ ...params })
  } else if (params.type == 'joinGroup') {
    delete params.type
    res = await payAPI.joinGroup({ ...params })
  } else {
    // 默认走原价购买
    delete params.type
    res = await payAPI.origin({ ...params })
  }

  if (res.successful) {
    if (res.data.freePay) {
      uni.showToast({
        title: '购买成功',
        icon: 'none',
        success() {
          uni.reLaunch({
            url: `/pages/my/order-details/index`,
          })
        },
      })
      return
    } else {
      payment(res.data, '支付成功', '支付已取消', (isPaid) => {
        if (isPaid) {
          // 订单记录页支付成功不需要跳转页面
          uni.reLaunch({
            url: `/pages/my/order-details/index`,
          })
        } else {
          // 支付失败只提示，不刷新页面
          uni.showToast({
            title: '支付未完成',
            icon: 'none',
          })
        }
      })
    }
  } else {
    uni.showToast({
      title: res.message || '支付失败',
      icon: 'none',
    })
  }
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
    if (
      item.formTypeCode === InformationTypeEnums.MultiChoice ||
      item.formTypeCode === InformationTypeEnums.SingleChoice
    ) {
      return {
        fieldId: item.fieldId,
        optionValues: Array.isArray(item.value) ? item.value : [item.value], // 确保是数组
      }
    }
    return {
      fieldId: item.fieldId,
      fieldValue: item.value,
    }
  })
  closeInformationPopup()
  // 填写完信息后走支付流程
  payHandler({
    activityId: activityModule.value.activityId,
    productId: productObj.value.goodsId,
    stageId: productObj.value.stageId,
    type: buyType.value,
    registerItems: submitForm.value,
  })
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
  selectGood.value = res
  goodsPopup.value.close()
  // 选择完商品后的逻辑
  if (activityModule.value.platformed) {
    // 如果有多选商家，跳转到多选商家页面
    navigateToPage('/pages/activity/activityDetail/components/selectStore/index', {
      productId: selectGood.value.productId,
      activityId: activityModule.value.activityId,
      optionalMerchantQuantity: activityModule.value.optionalMerchantQuantity,
      informationEnabled: activityModule.value.informationEnabled,
      type: buyType.value,
    })
  } else if (activityModule.value.informationEnabled) {
    // 如果有信息收集弹窗，打开信息收集弹窗
    informationPopup.value?.open()
  } else {
    // 如果没有多选商家也没有信息收集，直接走支付流程
    payHandler({
      activityId: activityModule.value.activityId,
      productId: selectGood.value.productId,
      type: buyType.value,
    })
  }
}

/**
 * 拨打电话
 */
const makePhoneCall = () => {
  if (!activityModule.value.contactPhoneNumber) {
    uni.showToast({
      title: '暂无联系电话',
      icon: 'none',
    })
    return
  }
  uni.makePhoneCall({
    phoneNumber: activityModule.value.contactPhoneNumber,
  })
}

/**
 * 联系弹窗
 */
const contactStore = (item: any) => {
  if (item) {
    storeInfo.value = item
  } else {
    storeInfo.value = uni.getStorageSync('storeInfo')
  }
  if (storeInfo.value) {
    concatPopup.value?.open()
  } else {
    uni.showToast({
      title: '暂无商家信息',
      icon: 'none',
    })
  }
}

/**
 * 打电话
 */
const callPhone = (phone: string) => {
  uni.makePhoneCall({
    phoneNumber: phone,
  })
}

/**
 * 提供购买回调
 */
provide('buyHandler', buyHandler)
provide('contactStore', contactStore)

/**
 * 点击生成海报
 */
const handlePoster = () => {
  generateActivityPoster(activityModule.value.activityId)
}

/**
 * 获取活动基本配置
 */
const getBaseConfig = async () => {
  try {
    const res = await getActivityBasicInfoAPI(activityModule.value.activityId)
    activityModule.value = res
    const result = await generateShareTimeLine(activityModule.value.activityId)
    shareData.value = result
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
onShareAppMessage(async () => {
  const { title, path, imageUrl } = await generateShareAppMessage(activityModule.value.activityId)

  return {
    title,
    path,
    imageUrl,
  }
})

/**
 * 分享到朋友圈
 */
onShareTimeline(() => {
  return {
    title: shareData.value.title,
    query: shareData.value.query,
    imageUrl: shareData.value.imageUrl,
  }
})

const { getAccountInfo } = useAccountStore()
onLoad(async (options: any) => {
  if (!options.activityId) {
    uni.switchTab({
      url: '/pages/index/index',
    })
  }
  activityModule.value.activityId = options.activityId
  uni.removeStorageSync('storeInfo')
  uni.removeStorageSync('goodsList')
  const res = await loginFunc()
  if (res) {
    const page = getCurrentPages()
    uni.setStorageSync('pageInfo', page[page.length - 1].$page.fullPath)
    uni.navigateTo({ url: `/pages/webViewLogin/index` })
  } else {
    await getAccountInfo()
  }
  await getBaseConfig()
  if (options.groupId) {
    getGroupActivityInfo(options.activityId, options.groupId)
  }
})

onShow(() => {
  customVideo.value?.changeStateMusic()
})

onUnmounted(() => {
  uni.removeStorageSync('storeInfo')
  uni.removeStorageSync('goodsList')
  timeRangeBuryingPoint(activityModule.value.activityBrowseId)
})

onHide(() => {
  timeRangeBuryingPoint(activityModule.value.activityBrowseId)
  customVideo.value.pause()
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

.concatStore {
  width: 640rpx;
  height: 780rpx;
  background: #ffffff;
  border-radius: 24rpx 24rpx 24rpx 24rpx;
  border: 1rpx solid #707070;
  padding: 40rpx;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;

  .store-service-qr-code {
    width: 560rpx;
    height: 560rpx;
  }

  .store-service-title {
    font-weight: normal;
    font-size: 32rpx;
    color: #8041e6;
  }

  .store-service-phone {
    display: flex;
    align-items: center;
    font-weight: normal;
    font-size: 32rpx;
    color: #0d0919;

    image {
      width: 30rpx;
      height: 30rpx;
    }
  }

  .close-icon {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: -120rpx;
    width: 60rpx;
    height: 60rpx;
  }
}

.GroupPopup {
  width: 640rpx;
  background-color: #fff;
  padding: 30rpx;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-radius: 24rpx;
  position: relative;
  .title {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    .avatar {
      flex-shrink: 0;
      width: 48rpx;
      height: 48rpx;
      display: block;
      border-radius: 50%;
      background-color: rgba(128, 65, 230, 1);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      margin-right: 20rpx;
      .image {
        width: 100%;
        height: 100%;
        display: block;
      }
    }
    .customerName {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .text {
      flex-shrink: 0;
      color: rgba(77, 73, 83, 1);
    }
  }
  .image {
    width: 100%;
    height: 435rpx;
    border-radius: 16rpx;
    margin-top: 10rpx;
    overflow: hidden;
  }
  .name-price {
    margin: 10rpx 0 26rpx 0;
    .name {
      font-size: 32rpx;
      color: #13111a;
      font-weight: bold;
    }
    .price {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 10rpx;
      .old {
        text-decoration-line: line-through;
        color: #ff5858;
      }
      .new {
        color: #8041e6;
      }
    }
  }
  .button {
    width: 100%;
    height: 96rpx;
    background-color: #8041e6;
    color: #fff;
    font-size: 36rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 48rpx;
  }
  .close {
    width: 60rpx;
    height: 60rpx;
    position: absolute;
    bottom: -120rpx;
    left: 50%;
    transform: translateX(-50%);
    .icon {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      border: 5rpx solid #fff;
      font-size: 50rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      padding-bottom: 10rpx;
      box-sizing: border-box;
    }
  }
}
</style>
