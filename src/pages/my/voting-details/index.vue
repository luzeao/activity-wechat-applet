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
      <view v-for="(item, index) in recordList" :key="index" :class="['record-item', item.status]">
        <view class="venue-tag">
          <view class="tag-block"></view>
          <text>{{ item.agencyName }}</text>
          <text class="status" :class="item.statusText === '未开始' ? 'not-started' : 'finished'">
            {{ item.statusText }}
          </text>
        </view>

        <view class="main-content">
          <image :src="item.activityCoverPictureUrl" class="activity-image"></image>
          <view class="content-right">
            <view class="title">{{ item.activityTitle }}</view>
            <view class="location goods-inimg">
              <image :src="dizhi" mode="aspectFill" style="width: 20rpx; height: 20rpx" />
              {{ item.activityAddress }}
            </view>
            <view class="participant">参与人员：{{ item.studentName }}</view>
          </view>
          <view class="bottom-info">
            <view class="price">¥ {{ item.activityPrice }}</view>
            <view class="actual-price">实付：¥ {{ item.orderAmount }}</view>
          </view>
        </view>

        <view class="more-btn">
          <view class="activity-time">
            <view> 活动时间： </view>
            <view>
              {{ item.activityTime }}
            </view>
          </view>
          <view class="more-btns"> 查看更多活动 </view>
        </view>
      </view>

      <!-- 加载状态 -->
      <view class="loading-status" v-if="recordList.length > 0">
        {{ hasMore ? '加载中...' : '没有更多数据了' }}
      </view>
      <view v-if="recordList.length === 0" class="empty-status"> 暂无数据 </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { getCustomerRegistrationRecords } from '@/api/group'
import { ref, onMounted } from 'vue'
import dizhi from '@/static/index/dizhi.png'

const currentTab = ref(0)
const tabs = ref(['全部', '未开始', '进行中', '已结束'])
const recordList = ref([])
const page = ref(1)
const pageSize = ref(10)
const hasMore = ref(true)
const isRefreshing = ref(false)

// 获取列表数据
const getList = async (isRefresh = false) => {
  try {
    // 这里替换成实际的API调用
    const res = await getCustomerRegistrationRecords({
      pageIndex: page.value,
      pageSize: pageSize.value,
      groupRecordState: currentTab.value,
    })
    console.log(res, '投票活动')

    const { data, total } = res.data.items

    if (isRefresh) {
      recordList.value = data
    } else {
      recordList.value = [...recordList.value, ...data]
    }

    hasMore.value = recordList.value.length < total
  } catch (error) {
    console.error('获取数据失败', error)
    uni.showToast({
      title: '获取数据失败',
      icon: 'none',
    })
  }
}

// 下拉刷新
const onRefresh = async () => {
  isRefreshing.value = true
  page.value = 1
  await getList(true)
  isRefreshing.value = false
}

// 加载更多
const loadMore = async () => {
  if (!hasMore.value) return
  page.value++
  await getList()
}

// 切换标签
const switchTab = async (index) => {
  currentTab.value = index
  page.value = 1
  hasMore.value = true
  await getList(true)
}

onMounted(() => {
  getList()
})
</script>

<style lang="scss" scoped>
.voting-details {
  min-height: 100vh;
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
  background: #fff;
  padding: 20rpx 0;

  .tab-item {
    flex: 1;
    text-align: center;
    font-size: 28rpx;
    color: #333;
    position: relative;

    &.active {
      color: #7256ff;

      &::after {
        content: '';
        position: absolute;
        bottom: -20rpx;
        left: 50%;
        transform: translateX(-50%);
        width: 40rpx;
        height: 4rpx;
        background: #7256ff;
      }
    }
  }
}

.record-list {
  padding: 20rpx;
  height: calc(100vh - 88rpx); // 减去顶部tab的高度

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
    background: #7256ff;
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
    color: #7256ff;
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
</style>
