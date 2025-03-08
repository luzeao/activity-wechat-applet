<template>
  <view class="voting-details">
    <!-- 状态标签页 -->
    <view class="tab-container">
      <view
        v-for="(tab, index) in tabs"
        :key="index"
        :class="['tab-item', currentTab === index ? 'active' : '']"
        @tap="switchTab(index)"
      >
        {{ tab }}
      </view>
    </view>

    <!-- 报名记录列表 -->
    <scroll-view
      class="record-list"
      scroll-y
      @scrolltolower="loadMore"
      :refresher-enabled="true"
      :refresher-triggered="isRefreshing"
      @refresherrefresh="onRefresh"
    >
      <view v-if="!loading && groupList.length === 0" class="empty-state">
        <image class="empty-image" :src="emptyImg" />
        <text class="empty-text">暂无中奖记录~</text>
      </view>
      <view v-else>
        <view
          v-for="(item, index) in groupList"
          :key="index"
          :class="['record-item', item.status]"
          @click="showPopup(item)"
        >
          <text :class="['status', { received }]">
            {{ item.received !== true ? '未领取' : '已领取' }}
          </text>
          <view class="venue-tag">
            <image :src="item.agencyLogo" mode="aspectFit" class="logo" v-if="item.agencyLogo" />
            <view class="empty" v-else-if="item.agencyName">
              {{ item.agencyName[0] }}
            </view>
            <text>{{ item.agencyName }}</text>
          </view>
          <view class="body">
            <view class="storeImg">
              <image
                class="img"
                :src="item.activityCoverPictureUrl ? item.activityCoverPictureUrl : hotquesheng"
                mode="aspectFill"
              />
            </view>
            <view class="goods-info">
              <view class="goods-title">{{ item.prizeName }}</view>
              <!-- <view class="price"> ¥ {{ item.activityPrice }} </view> -->
              <view class="location">
                <image src="@/assets/images/address_icon.svg" mode="widthFix" class="icon" />
                <view class="text"> {{ item.activityAddress }}</view>
              </view>
              <view class="time">失效时间：{{ item.prizeExpireDate }}</view>
            </view>
            <view class="action" @click.stop="goHome()">
              <view class="text"> 更多活动 </view>

              <view class="icon">
                <image class="img" src="@/assets/images/right_puple.svg" mode="widthFix"></image>
              </view>
            </view>
          </view>
          <!-- <view class="other">
            <view class="findMore" @click.stop="goHome()">
              <view class="icon">
                <image class="img" src="@/assets/images/findMore.svg" mode="widthFix" />
              </view>
              <view class="text">查看更多活动</view>
            </view>
          </view> -->
        </view>
      </view>
    </scroll-view>
    <uni-popup type="center" ref="popup">
      <view class="popup-content">
        <canvas id="qrcode" canvas-id="qrcode" class="item-content-title item-content-title-image"></canvas>
        <View class="title">奖品兑换码</View>
        <View class="code">{{ recordDetail.verificationCode }}</View>
        <View class="bottom-infos">
          {{ recordDetail.exchangeRemarks }}
        </View>
        <view class="close" @click="popup.close()"> 我知道了 </view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from 'vue'
import { getCustomerWinningRecords, getCustomerWinningRecordDetail } from '@/api/group'
import dizhi from '@/assets/images/pos.svg'
import UQRCode from 'uqrcodejs'
import hotquesheng from '@/assets/images/hotquesheng.svg'
import emptyImg from '../static/images/prize-empty.png'
// 状态定义
const currentTab = ref(0)
const tabs = ['全部', '未领取', '已领取']
const groupList = ref([
  // {
  //     agencyName: '江汉篮球馆',
  //     status: '拼单成功',
  //     image: dizhi,
  //     title: '标题名称标题名称标题名称标题名称标题名称标',
  //     location: '安徽淮北市濉溪县恒大名都西门江汉篮球馆',
  //     participant: '张三',
  //     totalPrice: '29.90',
  //     actualPrice: '9.90',
  // },
  // 可以添加更多数据
])
const goToActivity = () => {
  uni.switchTab({
    url: '/pages/index/index',
  })
}

const goHome = () => {
  uni.switchTab({
    url: '/pages/index/index',
  })
}
const popup = ref(null)
const recordDetail = reactive({
  verificationCode: '',
  exchangeRemarks: '',
})
const orderItemClick = (item) => {
  try {
    const qr = new UQRCode()
    qr.data = item.verificationCode
    qr.size = 200
    qr.make()
    const ctx = uni.createCanvasContext('qrcode', this)
    qr.canvasContext = ctx
    qr.drawCanvas()
    console.log(qr, '二维码')
  } catch (error) {
    console.error('生成二维码失败:', error)
  }
  console.log(item, '二维码')

  popup.value.open()
  // state.selectInfo = item;
  // poolPopup.value?.open('center');
}
const showPopup = async (item) => {
  const res = await getCustomerWinningRecordDetail(item.recordId)
  Object.assign(recordDetail, res.data)
  orderItemClick(recordDetail.verificationCode)
  nextTick(() => {})
}
const isRefreshing = ref(false)
const isLoading = ref(false)
const hasMore = ref(true)

// 添加loading状态
const loading = ref(false)
const switchTab = (index) => {
  formModel.pageIndex = 1
  formModel.pageSize = 10
  currentTab.value = index
  if (index === 0) {
    delete formModel.received
  } else if (index === 1) {
    formModel.received = false
  } else {
    formModel.received = true
  }
  loadGroupList(index)
}

// 修改表单模型
const formModel = reactive({
  pageIndex: 1,
  pageSize: 10,
})

// 刷新方法
const onRefresh = async () => {
  isRefreshing.value = true
  formModel.pageIndex = 1
  await loadGroupList(currentTab.value)
  isRefreshing.value = false
}

// 加载更多
const loadMore = async () => {
  if (isLoading.value || !hasMore.value) return
  isLoading.value = true
  formModel.pageIndex++
  await loadGroupList(currentTab.value, true)
  isLoading.value = false
}

// 修改加载列表方法
const loadGroupList = async (tabIndex, isLoadMore = false) => {
  try {
    loading.value = true
    console.log(formModel, '000')

    const res = await getCustomerWinningRecords(formModel)
    if (res.data) {
      if (!isLoadMore) {
        groupList.value = res.data.items || []
      } else {
        groupList.value = [...groupList.value, ...(res.data.items || [])]
      }
      hasMore.value = res.data.total
    }
  } catch (error) {
    uni.showToast({
      title: '加载失败',
      icon: 'none',
    })
  } finally {
    loading.value = false
  }
}

// 生命周期
onMounted(() => {
  loadGroupList(currentTab.value)
})
</script>

<style lang="scss" scoped>
.voting-details {
  background-repeat: no-repeat;
  min-height: 100vh;
  width: 750rpx;
  background: #f5f5f5;
}

.nav-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 30rpx;
  background: #fff;

  .title {
    font-size: 34rpx;
  }

  .more-icon {
    font-size: 32rpx;
  }
}

.tab-container {
  display: flex;
  height: 88rpx;
  background: #fff;
  padding: 20rpx 0;

  .tab-item {
    flex: 1;
    text-align: center;
    font-size: 28rpx;
    color: #333;
    position: relative;

    &.active {
      color: #8b6ef9;

      &::after {
        content: '';
        position: absolute;
        bottom: -20rpx;
        left: 50%;
        transform: translateX(-50%);
        width: 40rpx;
        height: 4rpx;
        background: #8b6ef9;
      }
    }
  }
}

.record-list {
  padding: 20rpx;
  height: 93vh; // 减去顶部tab的高度
  box-sizing: border-box;

  .record-item {
    background: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    position: relative;

    .status {
      top: 0;
      right: 20rpx;
      font-size: 24rpx;
      position: absolute;
      height: 52rpx;
      min-width: 112rpx;
      padding: 0 16rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 0 0 8rpx 8rpx;
      color: #8041e6;
      background-color: #f2ecfd;

      &.received {
        color: #58bf39;
        background-color: #eef8eb;
      }
    }

    .venue-tag {
      display: flex;
      align-items: center;
      padding: 20rpx 20rpx 16rpx;
      gap: 8rpx;

      .empty {
        width: 36rpx;
        height: 36rpx;
        border-radius: 50%;
        background-color: #8b6ef9;
        color: #fff;
        font-size: 24rpx;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .logo {
        width: 36rpx;
        height: 36rpx;
        border-radius: 50%;
      }

      .text {
        font-size: 24rpx;
        color: #4d4b53;
      }
    }

    .body {
      display: flex;
      padding: 20rpx 20rpx 24rpx;
      gap: 16rpx;
      border-bottom: 2rpx solid #f5f5f5;
      align-items: center;

      .storeImg {
        width: 180rpx;
        height: 134rpx;
        background-color: #f4f3f4;

        .img {
          width: 100%;
          height: 100%;
        }
      }

      .goods-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 16rpx;
        height: 100%;

        .goods-title {
          font-size: 28rpx;
          color: #0d0919;
        }

        .price {
          color: #8041e6;
          font-size: 36rpx;
        }

        .location {
          display: flex;
          gap: 6rpx;
          align-items: center;

          .icon {
            width: 16rpx;
          }

          .text {
            color: #999999;
            font-size: 20rpx;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }

        .time {
          font-size: 20rpx;
          color: #999999;
        }
      }

      .action {
        display: flex;
        align-items: center;
        gap: 4rpx;

        .icon {
          width: 8rpx;

          .img {
            width: 100%;
          }
        }

        .text {
          font-size: 20rpx;
          color: #8041e6;
        }
      }
    }

    .other {
      padding: 24rpx 20rpx;
      display: flex;
      align-items: center;
      justify-content: flex-end;

      .time {
        font-size: 20rpx;
        color: #999999;
      }

      .findMore {
        display: flex;
        align-items: center;
        gap: 4rpx;

        .icon {
          width: 24rpx;

          .img {
            width: 100%;
            display: block;
          }
        }

        .text {
          color: rgb(128, 65, 230);
          font-size: 24rpx;
        }
      }
    }
  }
}

.main-content {
  display: flex;
  margin-bottom: 20rpx;

  .activity-image {
    margin-top: 20rpx;
    width: 132rpx;
    height: 84rpx;
    background: #f5f5f5;
    border-radius: 8rpx;
    margin-right: 20rpx;
  }

  .content-right {
    flex: 1;

    .title {
      font-size: 28rpx;
      color: #333;
      margin-bottom: 12rpx;
      line-height: 1.4;
    }

    .location {
      color: #999;
      font-size: 24rpx;
      margin-top: 10rpx;
    }

    .address {
      font-size: 24rpx;
      color: #999;
      margin-bottom: 12rpx;

      .icon-location {
        margin-right: 4rpx;
      }
    }

    .participant {
      font-size: 24rpx;
      color: #999;
    }
  }
}

.bottom-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12rpx;

  .price {
    font-size: 32rpx;
    color: #8b6ef9;
    font-weight: 600;
  }

  .actual-price {
    font-size: 24rpx;
    color: #999;
  }
}

.activity-time {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 20rpx;
}

.more-btn {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #999;
  font-size: 24rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid #f5f5f5;
}

.goods-inimg {
  max-width: 340rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.loading-status {
  text-align: center;
  padding: 20rpx 0;
  color: #999;
  font-size: 24rpx;
}

.empty-status {
  text-align: center;
  padding: 40rpx 0;
  color: #999;
  font-size: 28rpx;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 200rpx 0;

  .empty-image {
    width: 230rpx;
    height: 186rpx;
    margin-bottom: 40rpx;
  }

  .empty-text {
    font-size: 28rpx;
    color: #0d0919;
  }
}

.popup-content {
  width: 640rpx;
  background: #ffffff;
  border-radius: 40rpx;
  padding: 120rpx 160rpx 60rpx;

  .img-box {
    width: 272rpx;
    background: #eaeaea;
    border-radius: 16rpx;

    .img {
      width: 100%;
    }
  }

  .item-content-title-image {
    width: 272rpx;
    height: 272rpx;
    margin: auto;
  }

  .title {
    padding-top: 48rpx;
    font-size: 34rpx;
    color: #13111a;
    text-align: center;
  }

  .code {
    font-size: 26rpx;
    color: #4d4b53;
    text-align: center;
    padding-top: 8rpx;
  }

  .img-box {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .bottom-infos {
    padding: 48rpx 0;
    font-size: 24rpx;
    color: #4d4b53;
    max-width: 320rpx;
    margin: auto;
  }

  .close {
    width: 320rpx;
    height: 72rpx;
    border-radius: 36rpx;
    background-color: #8041e6;
    color: #fff;
    font-size: 34rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: auto;
  }
}
</style>
