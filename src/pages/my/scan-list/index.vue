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
        class="card"
        v-for="(item, index) in cardList"
        :key="index"
        :style="
          item.coursePackageCoverPictureUrl ? { backgroundImage: `url(${item.coursePackageCoverPictureUrl})` } : ''
        "
        :class="{ 'card-selected': selectedCard === index }"
        @tap="selectCard(index)"
      >
        <view class="card-header">
          <view class="title">{{ item.coursePackageName }}</view>
          <view class="status">{{ item.coursePackageTypeDesc }}</view>
        </view>
        <view class="card-content">
          <view class="info">
            <view v-if="item.coursePackageTypeDesc === '课时卡'">总课时：{{ item.coursePackageClassTimes }}课时 </view>
            <view>支持类目：{{ item?.industryCategoryNames?.join(',') || '-' }}</view>
            <view>支持门店：{{ item?.storeNames?.join(',') || '-' }}</view>
          </view>
          <view class="price">
            <text class="symbol">¥</text>
            <text class="amount">{{
              item.coursePackageClassifyDesc === '活动卡' ? item.coursePackageActivityPrice : item.coursePackagePrice
            }}</text>
            <view v-if="item.coursePackageTypeDesc != '储值卡'" class="validity"
              >有效期：{{ item.validDuration }}天
            </view>
          </view>
        </view>
      </view>
    </view>
    <view v-else>
      <view class="loading-status">
        <view>没有课程包~</view>
      </view>
    </view>

    <!-- 底部确认按钮 -->
    <view class="footer">
      <label class="agreement-label" @click="toggleAgreed">
        <label style="transform: scale(0.7)" class="radio">
          <radio color="#8B6EF9;" value="" :checked="agreed" />
        </label>
        <text class="agreement-text">您已阅读并同意《在线购买课程协议》</text>
      </label>
      <button class="confirm-btn" @click.stop="confirmPurchase" :disabled="!agreed">确认购买</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getCoursePackageRecords } from '@/api/group'
import { getScanCodeRegisterAgencyData } from '@/api/group'
import { onLoad } from '@dcloudio/uni-app'
import { useActivityStore } from '@/stores/activity'
import { storeToRefs } from 'pinia'
import { checkAndGetUserInfo } from '@/utils/user'
onLoad((options: any) => {
  const scene = decodeURIComponent(options.scene)
  console.log(options, 'options')
  storeId.value = scene || options.storeId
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
const cardList = ref([])
const agreed = ref(false)
const selectedCard = ref(0)
const activityStore = useActivityStore()
const { selectedMembers } = storeToRefs(activityStore)
// 确认购买
const confirmPurchase = async () => {
  // 使用 await 等待用户信息检查完成
  const userInfo = await checkAndGetUserInfo()

  // 如果没有用户信息，函数会在这里返回，不会继续执行
  if (!userInfo) {
    return
  } else {
    if (!agreed.value) {
      uni.showToast({
        title: '请先同意购买协议',
        icon: 'none',
      })
      return
    }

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
      url: `/pages/my/scan-list/scan-details`,
    })
  }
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
  padding: 20rpx 0;

  .tab-item {
    flex: 1;
    text-align: center;
    font-size: 28rpx;
    color: #333;

    &.active {
      color: #7367f0;
      position: relative;

      &::after {
        content: '';
        position: absolute;
        bottom: -10rpx;
        left: 50%;
        transform: translateX(-50%);
        width: 40rpx;
        height: 4rpx;
        background: #7367f0;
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
    height: 344rpx;
    background: #fff;
    border-radius: 12rpx;
    padding: 40rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
    position: relative;
    background-size: 100% 100%;
    border: 10rpx solid transparent;

    &.card-selected {
      border: 10rpx solid #7367f0;
    }

    .card-header {
      display: flex;
      align-items: baseline;
      margin-bottom: 20rpx;
      padding-bottom: 20rpx;

      .title {
        font-size: 32rpx;
        font-weight: 500;
        color: #333;
      }

      .status {
        font-size: 24rpx;
        align-items: flex-end;
        margin-left: 20rpx;
      }
    }

    .card-content {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;

      .info {
        flex: 1;
        height: 200rpx;
        font-size: 26rpx;
        color: #666;
        line-height: 1.8;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;

        view {
          margin-bottom: 8rpx;
        }
      }

      .price {
        text-align: right;
        margin-left: 20rpx;

        .symbol {
          font-size: 40rpx;
          color: #ffdf09;
        }

        .amount {
          font-size: 40rpx;
          font-weight: bold;
          color: #ffdf09;
        }

        .validity {
          font-size: 24rpx;
          color: #999;
          margin-top: 10rpx;
          white-space: nowrap;
        }
      }
    }
  }
}

.loading-status {
  text-align: center;
  padding: 40rpx 0;
  color: #999;
  font-size: 26rpx;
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
    background: #7367f0;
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
