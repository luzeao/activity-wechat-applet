<template>
  <view class="group-records">
    <!-- 标签页 -->
    <view class="tabs">
      <view
        v-for="(tab, index) in tabs"
        :key="index"
        :class="['tab-item', currentTab === index ? 'active' : '']"
        @tap="switchTab(index)"
      >
        {{ tab }}
      </view>
    </view>
    <!-- 添加下拉刷新组件 -->
    <scroll-view
      scroll-y
      class="group-list-container"
      @scrolltolower="loadMore"
      @refresherrefresh="onRefresh"
      :refresher-enabled="true"
      :refresher-triggered="isRefreshing"
    >
      <!-- 添加空状态展示 -->
      <view v-if="!loading && groupList.length === 0" class="empty-state">
        <!-- <image class="empty-image" src="@/static/empty.png" mode="aspectFit" /> -->
        <text class="empty-text">暂无拼团记录~</text>
      </view>

      <!-- 拼团列表 -->
      <view v-else class="group-list">
        <view class="group-item" v-for="(item, index) in groupList" :key="index" @click="goDetail(item)">
          <view class="store-info">
            <image :src="item.agencyLogo" mode="aspectFill" style="width: 24rpx; height: 24rpx; margin-right: 12rpx" />
            <text>{{ item.agencyName }}</text>
            <text :class="['status', item.status === '拼单成功' ? 'success' : 'waiting']">
              {{ item.status }}
            </text>
          </view>

          <view class="group-content">
            <view class="goods-image-box">
              <image
                class="goods-image"
                :src="item.activityCoverPictureUrl ? item.activityCoverPictureUrl : hotquesheng"
                mode="aspectFill"
              />
              <view
                class="arans-image-box"
                style="display: flex; align-items: center; justify-content: center; transform: translateX(30rpx)"
              >
                <image
                  v-for="(item, index) in item.groupMemberAvatarUrls.length < 5
                    ? [...item.groupMemberAvatarUrls, ...Array(5 - item.groupMemberAvatarUrls.length).fill(arans)]
                    : item.groupMemberAvatarUrls.slice(0, 5)"
                  :key="index"
                  class="arans-image"
                  :style="{ transform: `translateX(${-17 * index}rpx)` }"
                  :src="item || arans"
                  mode="aspectFill"
                />
              </view>
            </view>
            <view class="goods-info">
              <view class="goods-title">{{ item.activityTitle }}</view>
              <view class="location goods-inimg">
                <image :src="dizhi" mode="aspectFill" style="width: 20rpx; height: 20rpx" />
                {{ item.activityAddress }}
              </view>
              <view class="participant"> 参与人员：{{ item.studentName }} </view>
            </view>
            <view class="price-info">
              <view class="total-price">¥ {{ item.activityPrice }}</view>
              <view class="actual-price">实付：¥ {{ item.orderAmount }}</view>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import hotquesheng from '@/assets/images/hotquesheng.svg'
import { ref, onMounted, reactive } from 'vue'
import { getGroupBuyActivityCustomerGroupRecords } from '@/api/group'
import arans from '@/assets/icons/avatar.svg'
import dizhi from '@/assets/images/pos.svg'
// 状态定义
const currentTab = ref(0)
const tabs = ['全部', '待成团', '已成团', '未成团']
const groupList = ref([
  // 可以添加更多数据
])
const goDetail = (item) => {
  uni.navigateTo({
    url: `/pages/activity/group/index?activityId=${item.activityId}`,
  })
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
    formModel.groupRecordState = ''
  } else {
    formModel.groupRecordState = index
  }
  // 这里可以根据tab切换加载不同的数据
  loadGroupList(index)
}

// 修改表单模型
const formModel = reactive({
  groupRecordState: '',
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
    const res = await getGroupBuyActivityCustomerGroupRecords(formModel)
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
.group-records {
  background: #f5f5f5;
  min-height: 100vh;

  .group-list-container {
    height: calc(100vh - var(--window-top));
    box-sizing: border-box;
  }

  .nav-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20rpx 30rpx;
    background: #fff;

    .page-title {
      font-size: 32rpx;
      font-weight: 500;
    }
  }

  .tabs {
    display: flex;
    background: #fff;
    padding: 20rpx 0;
    height: 88rpx;

    .tab-item {
      flex: 1;
      text-align: center;
      font-size: 28rpx;
      color: #333;

      &.active {
        color: #8b6ef9;
        position: relative;

        &::after {
          content: '';
          position: absolute;
          bottom: -10rpx;
          left: 50%;
          transform: translateX(-50%);
          width: 40rpx;
          height: 4rpx;
          background: #8b6ef9;
        }
      }
    }
  }

  .group-list {
    padding: 20rpx;
    height: 272rpx;

    .group-item {
      background: #fff;
      border-radius: 12rpx;
      padding: 20rpx 16rpx;
      margin-bottom: 20rpx;

      .store-info {
        display: flex;
        align-items: center;
        margin-bottom: 20rpx;
        border-bottom: 1px solid #f6f3ff;
        padding-bottom: 20rpx;

        .store-icon {
          width: 32rpx;
          height: 32rpx;
          background: #8b6ef9;
          border-radius: 6rpx;
          margin-right: 10rpx;
        }

        .status {
          margin-left: auto;
          font-size: 24rpx;

          &.success {
            color: #00b578;
          }

          &.waiting {
            color: #8b6ef9;
          }
        }
      }

      .group-content {
        display: flex;

        .goods-image {
          width: 132rpx;
          height: 84rpx;
          background: #f5f5f5;
          margin-right: 20rpx;
          margin-bottom: 12rpx;
        }

        .arans-image {
          width: 32rpx;
          height: 32rpx;
          margin-right: 10rpx;
          border-radius: 50%;
        }

        .goods-inimg {
          max-width: 340rpx;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .goods-info {
          flex: 1;
          max-width: 340rpx;

          .goods-title {
            font-size: 28rpx;
            line-height: 1.4;
            margin-bottom: 10rpx;
          }

          .location,
          .participant {
            color: #999;
            font-size: 24rpx;
            margin-top: 10rpx;
          }
        }

        .price-info {
          text-align: right;
          display: flex;
          flex-direction: column;
          justify-content: space-between;

          .total-price {
            color: #8b6ef9;
            font-size: 32rpx;
            font-weight: 600;
          }

          .actual-price {
            color: #999;
            font-size: 24rpx;
            margin-top: 10rpx;
          }
        }
      }
    }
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
}

.goods-image-box {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}
</style>
