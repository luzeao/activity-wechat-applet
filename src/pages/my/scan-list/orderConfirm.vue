<template>
  <div>
    <navigationBar :background="'transparent'">
      <template>
        <view class="back">
          <image
            class="left_icon_back"
            mode="widthFix"
            src="https://oss.qieziyk.com/project/customer-wechat-applet/images/back.svg"
            @click="goBack"
          >
          </image>
          <view class="title">
            {{ navTitle }}
          </view>
        </view>
      </template>
    </navigationBar>
    <view class="backGround"></view>
    <view class="list">
      <view class="agencyCard">
        <view class="describe">
          <view class="name">{{ agencyData.agencyName }}</view>
          <view class="address">
            <view class="icon">
              <image
                class="img"
                src="https://oss.qieziyk.com/project/customer-wechat-applet/images/address_icon.svg"
                mode="widthFix"
              />
            </view>
            <view class="text">
              {{ agencyData.storeAddress }}
            </view>
          </view>
        </view>
      </view>

      <view
        :key="cardList"
        :style="
          cardList.coursePackageCoverPictureUrl
            ? { backgroundImage: `url(${cardList.coursePackageCoverPictureUrl})` }
            : ''
        "
        :class="['courseCard', `type_${cardList.coursePackageTypeCode}`]"
      >
        <view class="header"> 课程卡信息 </view>
        <view class="body">
          <view class="status">{{ cardList.coursePackageTypeDesc }}</view>
          <view class="card-header">
            <view class="title">{{ cardList.coursePackageName }}</view>
          </view>
          <view class="card-content">
            <view class="info">
              <view class="text" v-if="cardList.coursePackageTypeCode === 1">
                总课时：{{ cardList.coursePackageClassTimes }}课时 / {{ cardList.validDuration }} 天
              </view>
              <view class="text" v-if="cardList.coursePackageTypeCode === 2">
                总课时：{{ cardList.validDuration }} 天
              </view>
              <view class="text">
                支持类目：
                <view class="tags">
                  <view class="tag" v-for="e in cardList?.industryCategoryNames" :key="e">{{ e }} </view>
                </view>
              </view>
              <view class="text">支持门店：{{ cardList?.storeNames?.join(',') || '-' }}</view>
            </view>
            <view class="price">
              <text class="symbol">¥</text>
              <text class="amount">{{
                cardList.coursePackageClassifyDesc === '活动卡'
                  ? cardList.coursePackageActivityPrice
                  : cardList.coursePackagePrice
              }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <view class="footer">
      <view class="sum">
        <view class="label">合计：</view>
        <view class="num">
          {{ cardList.coursePackagePrice }}
        </view>
      </view>
      <button class="confirm-btn" @click.stop="confirmPurchase">确认购买</button>
    </view>
    <CustomAuth
      ref="customAuthorizeRef"
      @on-authorized="handleOnAuthorized"
      @on-cancel-login="hanldeOnClosed"
      @on-cancel-authorize="hanldeOnClosed"
      @on-login-failed="hanldeOnClosed"
      @on-authorize-failed="hanldeOnClosed"
      @onClosed="hanldeOnClosed"
    />
  </div>
</template>

<script setup lang="ts">
import { getScanCodeRegisterInfoAPI, submitPurchaseCoursePackageAPI } from '@/https/scan.code.register/indext'
import { useAccountStore } from '@/stores'
import { payment, navigateToPage } from '@/utils/common'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'

const { checkLoginState } = useAccountStore()
const customAuthorizeRef = ref()
const storeId = ref<any>(0)
const navTitle = ref('订单确认')
const agencyData = ref<any>({})
const cardList = ref<any>([])
const goBack = () => {
  uni.navigateBack()
}

const getScanCodeRegisterAgency = async () => {
  const result = await getScanCodeRegisterInfoAPI(storeId.value)
  agencyData.value = result
}

/**
 * 处理授权弹窗关闭
 */
const hanldeOnClosed = () => {
  customAuthorizeRef.value.closePopup()
}

/**
 * 授权成功回调
 */
const handleOnAuthorized = async () => {
  hanldeOnClosed()

  const data = await submitPurchaseCoursePackageAPI({
    storeId: storeId.value,
    coursePackageId: cardList.value.coursePackageId,
  })
  const { successful, message } = data
  if (!successful) {
    return uni.showToast({ title: message, icon: 'none' })
  }
  payment(data, '支付成功', '支付已取消', (isPaid) => {
    if (isPaid) {
      // 支付成功后的业务逻辑
      navigateToPage('/pages/my/scan-list/payStatus', { status: 1 })
    } else {
      // 支付失败后的业务逻辑
      uni.showToast({
        title: '支付未完成',
      })
      uni.reLaunch({
        url: '/pages/my/scan-list/payStatus?status=2',
      })
    }
  })
}

const confirmPurchase = async () => {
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

onLoad((options: any) => {
  storeId.value = options.storeId
  getScanCodeRegisterAgency()
  cardList.value = uni.getStorageSync('selectedCoursePackageId')
})
</script>

<style scoped lang="scss">
.back {
  width: 100%;
  display: flex;
  align-items: center;
  position: relative; // 确保 back 元素在 backGround 上方
  z-index: 2; // 确保 back 元素在 backGround 上方
  padding: 0 30rpx;
  box-sizing: border-box;

  .left_icon_back {
    width: 24rpx;
    display: block;
  }

  .title {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    height: 100%;
    font-size: 34rpx;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.backGround {
  width: 100%;
  height: 454rpx;
  background: linear-gradient(to bottom, #8041e6, #f8f7fa); // 使用标准的 linear-gradient
  position: fixed;
  top: 0;
  left: 0;
  z-index: -1;
}

.list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
  align-items: center;
  padding: 30rpx 20rpx 0;
}

.agencyCard {
  padding: 30rpx;
  width: 100%;
  display: flex;
  gap: 20rpx;
  background-color: #fff;
  box-sizing: border-box;
  border-radius: 16rpx;

  .logo {
    width: 72rpx;
    height: 72rpx;
    background-color: #eaeaea;
    border-radius: 8rpx;

    .img {
      width: 100%;
      height: 100%;
    }
  }

  .describe {
    display: flex;
    flex-direction: column;
    gap: 8rpx;

    .name {
      font-size: 28rpx;
      color: #13111a;
      width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .address {
      display: flex;
      gap: 8rpx;

      .icon {
        width: 20rpx;

        .img {
          width: 100%;
        }
      }

      .text {
        color: #999999;
        font-size: 24rpx;
      }
    }
  }
}

.courseCard {
  background: #fff;
  width: 100%;
  border-radius: 16rpx;
  transition: all 0.3s ease;

  .header {
    padding: 30rpx 30rpx 26rpx;
    color: #4d4b53;
    font-size: 28rpx;
    border-bottom: 2rpx solid #eeedf0;
  }

  .body {
    padding: 30rpx;
    position: relative;
  }

  .status {
    position: absolute;
    width: 112rpx;
    height: 50rpx;
    top: 2rpx;
    right: 30rpx;
    border-radius: 8rpx;
    background-color: #edf7ff;
    color: #4cabfe;
    font-size: 24rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .card-header {
    .title {
      font-size: 32rpx;
      line-height: 28rpx;
      font-weight: bold;
      color: #13111a;
    }
  }

  .card-content {
    display: flex;
    justify-content: space-between;
    gap: 12rpx;
    position: relative;
    padding-top: 30rpx;

    .info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 22rpx;

      .text {
        color: #4d4b53;
        font-size: 24rpx;
        line-height: 1;
        display: flex;
        gap: 6rpx;

        .tags {
          display: flex;
          align-items: center;

          .tag {
            gap: 8rpx;
            height: 28rpx;
            border-radius: 14rpx;
            background-color: rgba(77, 75, 83, 0.05);
            padding: 0 12rpx;
            color: #4d4b53;
            font-size: 20rpx;
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }
      }
    }

    .price {
      // position: absolute;
      // right: 0;
      // top: 20rpx;
      text-align: right;
      // margin-left: 20rpx;

      .symbol {
        font-size: 32rpx;
        color: rgb(76, 171, 254);
      }

      .amount {
        font-size: 32rpx;
        color: rgb(76, 171, 254);
      }

      .validity {
        font-size: 24rpx;
        color: #999;
        margin-top: 10rpx;
        white-space: nowrap;
      }
    }
  }

  &.type_2 {
    .status {
      background-color: #f2ecfd;
      color: #8041e6;
    }

    .card-content {
      .price {
        .symbol {
          color: #8041e6;
        }

        .amount {
          color: #8041e6;
        }
      }
    }
  }

  &.type_3 {
    .status {
      background-color: #eef9eb;
      color: #76cb5d;
    }

    .card-content {
      .price {
        .symbol {
          color: #76cb5d;
        }

        .amount {
          color: #76cb5d;
        }
      }
    }
  }
}

.footer {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  background: #fff;
  padding: 10rpx 20rpx 72rpx 40rpx;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .sum {
    display: flex;
    align-items: flex-end;

    .label {
      color: #13111a;
      font-size: 24rpx;
    }

    .num {
      color: #13111a;
      font-size: 36rpx;
    }
  }

  .confirm-btn {
    background: #8041e6;
    color: #fff;
    width: 368rpx;
    border-radius: 40rpx;
    font-size: 28rpx;
    height: 80rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0;

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
