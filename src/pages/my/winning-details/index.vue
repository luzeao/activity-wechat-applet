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
        <!-- <image class="empty-image" src="@/static/empty.png" mode="aspectFit" /> -->
        <text class="empty-text">暂无中奖记录~</text>
      </view>
      <view v-else>
        <view
          v-for="(item, index) in groupList"
          :key="index"
          :class="['record-item', item.status]"
          @click="showPopup(item)"
        >
          <view class="venue-tag">
            <image :src="item.agencyLogo" mode="aspectFill" style="width: 24rpx; height: 24rpx; margin-right: 12rpx" />
            <text>{{ item.agencyName }}</text>
            <text class="status" :class="item.received != true ? 'not-started' : 'finished'">
              {{ item.received != true ? '未领取' : '已领取' }}
            </text>
          </view>

          <view class="main-content">
            <image :src="item.agencyLogo" class="activity-image"></image>
            <view class="content-right">
              <view class="title">{{ item.agencyName }}</view>
              <view class="location goods-inimg">
                <image :src="dizhi" mode="aspectFill" style="width: 20rpx; height: 20rpx" />
                {{ item.activityAddress }}
              </view>
              <!-- <view class="participant">参与人员：{{ item.studentName }}</view> -->
            </view>
            <!-- <view class="bottom-info">
                <view class="price">¥ {{ item.activityPrice }}</view>
                <view class="actual-price">实付：¥ {{ item.orderAmount }}</view>
              </view> -->
          </view>

          <view class="more-btn">
            <view class="activity-time">
              <view> 失效时间： </view>
              <view>
                {{ item.prizeExpireDate }}
              </view>
            </view>
            <view class="more-btns" @click.stop="goToActivity">
              查看更多活动
              <uni-icons type="right" size="8" color="#999"></uni-icons>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
    <uni-popup type="center" ref="popup">
      <view class="popup-content">
        <View class="title">奖品兑换码</View>
        <View class="code">{{ recordDetail.verificationCode }}</View>
        <canvas id="qrcode" canvas-id="qrcode" class="item-content-title item-content-title-image" />
        <View class="bottom-infos">
          {{ recordDetail.exchangeRemarks }}
        </View>
      </view>
    </uni-popup>
  </view>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick } from 'vue'
import { getCustomerWinningRecords, getCustomerWinningRecordDetail } from '@/api/group'
import dizhi from '@/static/index/dizhi.png'
import UQRCode from 'uqrcodejs'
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
  uni.navigateTo({
    url: `/pages/index/index`,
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
  height: calc(100vh - 88rpx); // 减去顶部tab的高度
  box-sizing: border-box;

  .record-item {
    background: #fff;
    border-radius: 16rpx;
    padding: 20rpx 16rpx;
    margin-bottom: 20rpx;

    &.finished {
      .venue-tag {
        .tag-block {
          background: #999;
        }

        .status {
          color: #999;
        }
      }

      .price {
        color: #999;
      }
    }
  }
}

.venue-tag {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
  padding-bottom: 20rpx;
  border-bottom: 1px solid #f6f3ff;

  .tag-block {
    width: 24rpx;
    height: 24rpx;
    background: #8b6ef9;
    margin-right: 12rpx;
    border-radius: 3rpx;
  }

  text {
    font-size: 28rpx;
    color: #333;

    &.not-started {
      color: #00b578;
    }

    &.finished {
      color: #999;
    }
  }

  .status {
    margin-left: auto;
    font-size: 20rpx;

    &.not-started {
      color: #00b578;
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
    width: 240rpx;
    height: 240rpx;
    margin-bottom: 20rpx;
  }

  .empty-text {
    font-size: 28rpx;
    color: #999;
  }
}

.popup-content {
  width: 584rpx;
  min-height: 660rpx;
  background: #ffffff;
  border-radius: 24rpx 24rpx 24rpx 24rpx;
  padding: 56rpx 40rpx 20rpx 40rpx;

  .title {
    font-weight: 600;
    font-size: 36rpx;
    color: #13111a;
    margin-bottom: 40rpx;
    text-align: center;
  }

  .code {
    font-size: 28rpx;
    color: #13111a;
    text-align: center;
  }

  .img-box {
    width: 504rpx;
    height: 504rpx;
    background: #e4e4e4;
    border-radius: 0rpx 0rpx 0rpx 0rpx;
  }

  .img-box {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .bottom-infos {
    margin-top: 20rpx;
    font-size: 20rpx;
    color: #5c5869;
  }
}

.item-content-title-image {
  width: 200px;
  height: 200px;
  margin: 10rpx auto;
}
</style>
