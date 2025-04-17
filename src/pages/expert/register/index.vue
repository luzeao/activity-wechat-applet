<template>
  <view class="page-container">
    <div class="image-box">
      <view class="bg-image">
        <Limage :src="pageBackgroudImage" mode="widthFix" />
      </view>
    </div>
    <view class="operate-box" v-if="isShowRegisterBtn">
      <view class="operate-btn" @click="handleExpertRegister">立即入驻</view>
    </view>
  </view>

  <uni-popup ref="successPopupRef" type="dialog" :safe-area="false">
    <view class="popuo-content">
      <view class="btn" @click="handleConfirm">知道了</view>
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
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useAccountStore } from '@/stores'
import { isNotEmpty, navigateToPage } from '@/utils/common'
import { ExpertJoinChannelEnums } from '@/types/enums.d'
import { getExpertApplyJoinBackgroundAPI, applyJoinMpExpertAPI } from '@/https/expert'

const { checkLoginState } = useAccountStore()
const successPopupRef = ref(null)
const pageBackgroudImage = ref<string>('')

/**
 * 加载页面背景图
 */
const loadPageBackgound = async () => {
  const { data } = await getExpertApplyJoinBackgroundAPI()
  pageBackgroudImage.value = data
}
/**
 * 入驻渠道 默认为自然入驻
 */
const registerChannel = ref<number>(ExpertJoinChannelEnums.Natural)

/**
 * 是否显示入驻按钮
 * 达人入驻成功后不显示
 */
const isShowRegisterBtn = ref<boolean>(false)

onLoad(async (options: any) => {
  wx.showLoading({ title: '加载中' })
  const { scene, channel } = options
  // 获取外部进入的场景值(扫描/短连接)
  const sceneChannel = decodeURIComponent(scene)
  if (isNotEmpty(sceneChannel)) {
    registerChannel.value = sceneChannel
  }
  if (isNotEmpty(channel)) {
    registerChannel.value = channel
  }
  loadPageBackgound()
  const { isPromoter } = await checkLoginState()
  isShowRegisterBtn.value = !isPromoter
  wx.hideLoading()
})

/**
 * 处理入驻流程
 */
const handleExpertRegister = async () => {
  const { isLogin, isMobile } = await checkLoginState()
  if (!isLogin) {
    customAuthorizeRef.value.showLoginPopup(true)
    return Promise.resolve()
  }
  if (!isMobile) {
    customAuthorizeRef.value.showAuthorizePopup()
    return Promise.resolve()
  }
  handleOnAuthorized()
}

/**
 * 自定义授权组件
 */
const customAuthorizeRef = ref<InstanceType<typeof CustomAuth>>()

/**
 * 授权认证成功
 */
const handleOnAuthorized = async () => {
  hanldeOnClosed()
  try {
    uni.showLoading({ title: '入驻信息提交中....' })
    const {
      msg,
      data: { state },
    } = await applyJoinMpExpertAPI({ channel: registerChannel.value })
    uni.hideLoading()
    isShowRegisterBtn.value = !state
    if (state) {
      successPopupRef.value?.open()
    } else {
      uni.showToast({ title: msg, icon: 'none' })
    }
  } catch (e) {
    uni.hideLoading()
  }
}

const handleConfirm = () => {
  successPopupRef.value?.close()
  uni.switchTab({
    url: '/pages/index/index',
  })
}

/**
 * 处理授权弹窗关闭
 */
const hanldeOnClosed = () => {
  customAuthorizeRef.value.closePopup()
}
</script>

<style scoped lang="scss">
.page-container {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100vh;
  // TODO 设置默认背景颜色 当无背景图或背景图加载失败时进行渲染
  background-image: linear-gradient(to top, #1a0ca6, #11077a, #2a0d7a);
}
.image-box {
  flex: 1;
  font-size: 0rpx;
  overflow-y: auto;
  &::-webkit-scrollbar {
    display: none;
  }
  .bg-image {
    width: 100vw;
  }
}
.operate-box {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;

  width: 100vw;
  height: 83 * 2rpx;

  background-color: #ffffff;
  z-index: 9;

  .operate-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 324 * 2rpx;
    height: 41 * 2rpx;
    margin-top: 8 * 2rpx;
    border-radius: 20 * 2rpx;
    background: linear-gradient(180deg, rgb(255, 237, 61), rgb(253, 183, 69) 100%);
    color: #130031;
    font-size: 18 * 2rpx;
    font-weight: 500;
    letter-spacing: 0px;
  }
}
.popuo-content {
  width: 640rpx;
  height: 442rpx;
  border-radius: 40rpx;
  background-image: url('https://oss.qieziyk.com/customer-applet/static/expert/successful-entry-prompt.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  padding-bottom: 64rpx;
  box-sizing: border-box;
  .btn {
    width: 320rpx;
    height: 80rpx;
    border-radius: 80rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 34rpx;
    background-color: #8041e6;
  }
}
</style>
