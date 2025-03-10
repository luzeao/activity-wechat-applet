<template>
  <view class="course-list">
    <!-- 顶部标签页 -->

    <view class="tabs">
      <view
        v-for="(tab, index) in tabs"
        :key="index"
        :class="['tab-item', currentTab === index ? 'active' : '']"
        @tap="switchTab(index)"
      >
        {{ tab.name }}
      </view>
    </view>

    <!-- 课程卡片列表 -->
    <view class="card-list" v-if="cardList.length > 0">
      <view
        v-for="(item, index) in cardList"
        :key="index"
        :style="
          item.coursePackageCoverPictureUrl ? { backgroundImage: `url(${item.coursePackageCoverPictureUrl})` } : ''
        "
        :class="['card', `type_${item.coursePackageTypeCode}`, { 'card-selected': selectedCard === index }]"
        @tap="selectCard(index)"
      >
        <view class="status">{{ item.coursePackageTypeDesc }}</view>
        <view class="card-header">
          <view class="title">{{ item.coursePackageName }}</view>
        </view>
        <view class="card-content">
          <view class="info">
            <view class="text" v-if="item.coursePackageTypeCode === 1">
              总课时：{{ item.coursePackageClassTimes }}课时 / {{ item.validDuration }} 天
            </view>
            <view class="text" v-if="item.coursePackageTypeCode === 2"> 总课时：{{ item.validDuration }} 天 </view>
            <view class="text">
              支持类目：
              <view class="tags">
                <view class="tag" v-for="e in item?.industryCategoryNames" :key="e">{{ e }}</view>
              </view>
            </view>
            <view class="text">支持门店：{{ item?.storeNames?.join(',') || '-' }}</view>
          </view>
          <view class="price">
            <text class="symbol">¥</text>
            <text class="amount">{{
              item.coursePackageClassifyDesc === '活动卡' ? item.coursePackageActivityPrice : item.coursePackagePrice
            }}</text>
            <!-- <view v-if="item.coursePackageTypeDesc != '储值卡'" class="validity">有效期：{{ item.validDuration }}天
            </view> -->
          </view>
        </view>
      </view>
    </view>
    <view v-else>
      <view class="loading-status">
        <view>
          <image
            class="img"
            mode="widthFit"
            src="https://oss.qieziyk.com/customer-applet/static/activity/ScanCodeRegistrationEmpty.svg"
          />
          <view class="text">暂无数据</view>
        </view>
      </view>
    </view>

    <!-- 底部确认按钮 -->
    <view class="footer">
      <!-- <label class="agreement-label" @click="toggleAgreed">
        <label style="transform: scale(0.7)" class="radio">
          <radio color="#8B6EF9;" value="" :checked="agreed" />
        </label>
        <text class="agreement-text">您已阅读并同意《在线购买课程协议》</text>
      </label> -->
      <!-- <button class="confirm-btn" @click.stop="confirmPurchase" :disabled="!agreed">确认购买</button> -->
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
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getCoursePackageRecords, getScanCodeRegisterAgencyData } from '@/api/group'
import { onLoad } from '@dcloudio/uni-app'
import { useActivityStore } from '@/stores/activity'
import { storeToRefs } from 'pinia'
import { checkAndGetUserInfo, checkUserState } from '@/utils/user'
import { useAccountStore } from '@/stores'
const { checkLoginState } = useAccountStore()
const customAuthorizeRef = ref()

onLoad((options: any) => {
  const scene = decodeURIComponent(options.scene)
  if (scene !== 'undefined') {
    storeId.value = scene
  } else {
    storeId.value = options.storeId
  }
  getstoreinfo(storeId.value)
})
const agencyId = ref('')
const storeId = ref('')
const storeInfo = ref()
const getstoreinfo = async (storeId: any) => {
  const res: any = await getScanCodeRegisterAgencyData(storeId)
  console.log(res, '获取商家信息')
  agencyId.value = res.data.agencyId
  storeInfo.value = res.data
  uni.setNavigationBarTitle({
    title: storeInfo.value.storeName,
  })
  getCoursePackage()
}
const coursePackageType = ref(0)
const switchTab = (index: any) => {
  currentTab.value = index
  coursePackageType.value = index
  getCoursePackage()
}

const getCoursePackage = async () => {
  const params = {
    storeId: storeId.value,
    agencyId: agencyId.value,
    coursePackageType: coursePackageType.value,
  }
  const res: any = await getCoursePackageRecords(params)
  cardList.value = res.data.items
  console.log(res, '获取课程包')
}
// 状态定义
const tabs = ref([
  { name: '全部', type: '' },
  { name: '课时卡', type: '1' },
  { name: '期限卡', type: '2' },
  { name: '储值卡', type: '3' },
])
const currentTab = ref(0)
const cardList = ref<any>([])
const agreed = ref(false)
const selectedCard = ref(0)
const activityStore = useActivityStore()
const { selectedMembers } = storeToRefs(activityStore)
/**
 * 弹窗关闭回调
 */
const hanldeOnClosed = () => {
  customAuthorizeRef.value.closePopup()
}
/**
 * 全部授权后执行
 */
const handleOnAuthorized = () => {
  hanldeOnClosed()
  if (!cardList.value[selectedCard.value]) {
    uni.showToast({
      title: '请选择课程包',
      icon: 'none',
    })
    return
  }

  // 所有验证通过后，再存储信息并跳转
  uni.setStorageSync('selectedCoursePackage', storeInfo.value)
  uni.setStorageSync('selectedCoursePackageId', cardList.value[selectedCard.value])
  selectedMembers.value = []

  uni.navigateTo({
    url: `/pages/my/scan-list/orderConfirm?storeId=${storeId.value}`,
  })
}
// 确认购买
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

// 添加切换函数
const toggleAgreed = () => {
  agreed.value = !agreed.value
}
// const selecteditem
const selectCard = (index: number) => {
  selectedCard.value = index
}
</script>

<style lang="scss">
.course-list {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 120rpx;
  // padding: 20rpx;
}

.tabs {
  display: flex;
  background: #fff;
  height: 88rpx;
  // padding: 20rpx 0;
  gap: 22rpx;

  .tab-item {
    width: 171rpx;
    height: 100%;
    text-align: center;
    font-size: 28rpx;
    color: #333;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    transition: all 0.3s ease;

    &::after {
      content: '';
      position: absolute;
      height: 8rpx;
      border-radius: 4rpx;
      left: 50%;
      transform: translateX(-50%);
      bottom: 0;
      width: 0;
      transition: all 0.3s ease;
      background-color: #8041e6;
    }

    &.active {
      color: #8041e6;

      &::after {
        width: 48rpx;
      }
    }
  }
}

.card-list {
  box-sizing: border-box;
  height: calc(100vh - 275rpx);
  padding: 20rpx;
  overflow: auto;

  .card {
    background: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
    position: relative;
    background-size: 100% 100%;
    border: 2rpx solid transparent;
    transition: all 0.3s ease;

    &.card-selected {
      border-color: #8041e6;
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
}

.loading-status {
  padding-top: 110rpx;
  display: flex;
  flex-direction: column;
  gap: 38rpx;
  align-items: center;

  .img {
    width: 400rpx;
  }

  .text {
    font-size: 32rpx;
    color: #0d0919;
    text-align: center;
  }
}

.footer {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  background: #fff;
  padding: 20rpx 30rpx 72rpx 30rpx;
  box-sizing: border-box;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);

  .agreement-label {
    display: flex;
    align-items: center;

    .agreement-text {
      font-size: 20rpx;
      color: #666;
      // margin-left: 8rpx;
    }
  }

  .confirm-btn {
    margin-top: 20rpx;
    background: #8041e6;
    color: #fff;
    border-radius: 40rpx;
    font-size: 32rpx;
    height: 72rpx;
    line-height: 72rpx;

    &:disabled,
    &[disabled] {
      opacity: 0.6;
      background: #ccc !important;
    }

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
