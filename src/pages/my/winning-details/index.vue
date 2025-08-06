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
      <view v-if="!loading && list.length === 0" class="empty-state">
        <image class="empty-image" :src="localImageUrl('my/prize-empty.png')" />
        <text class="empty-text">暂无抽奖记录~</text>
      </view>
      <view v-else class="list-content">
        <view v-for="(item, index) in list" :key="index" class="record-item">
          <view class="time-status">
            <view class="time"><span class="label">中奖时间：</span>2024-12-15 10:12:28</view>
            <view :class="`status_${item.orderState} status`">已核销</view>
          </view>
          <view class="title">
            <!-- <span class="tag" :style="{ background: item.platformed ? '#8041E6' : '#008EFF' }">{{
              item.platformed ? '平台活动' : '商家活动'
            }}</span> -->
            {{ item.activityTitle }}
          </view>
          <view class="prize-content">
            <view class="prize-image">
              <image :src="item.prizePictureUrl" mode="scaleToFill" />
            </view>
            <view class="prize-name-num">
              <view class="prize-name">{{ item.prizeName }}</view>
              <view class="prize-num">x1</view>
            </view>
            <view class="prize-btn" @click="goWrite(item)"> 去核销 > </view>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue'
import { localImageUrl, navigateToPage } from '@/utils/common'
import { getActivityCustomerLotteryRecordAPI } from '@/https/activity'
// 状态定义
const currentTab = ref(0)
const tabs = ['全部', '中奖记录', '待核销', '已核销']
const list = ref([])

const isRefreshing = ref(false)
const isLoading = ref(false)
const hasMore = ref(true)

// 添加loading状态
const loading = ref(false)

// 修改表单模型
const formModel = reactive({
  pageIndex: 1,
  pageSize: 10,
  winning: null,
  verified: null,
})

/**
 * tab切换
 */
const switchTab = (index) => {
  formModel.pageIndex = 1
  formModel.pageSize = 10
  currentTab.value = index
  switch (currentTab.value) {
    case 0:
      formModel.winning = null
      formModel.verified = null
      break
    case 1:
      formModel.winning = true
      formModel.verified = null
      break
    case 2:
      formModel.winning = true
      formModel.verified = false
      break
    case 3:
      formModel.winning = true
      formModel.verified = true
      break
  }
  loadList()
}

/**
 * 跳转核销页面
 */
const goWrite = (item) => {
  navigateToPage('/pages/my/write-off/index', {
    id: item.recordId,
    type: 'prize',
  })
}

// 刷新方法
const onRefresh = async () => {
  isRefreshing.value = true
  formModel.pageIndex = 1
  await loadList()
  isRefreshing.value = false
}

// 加载更多
const loadMore = async () => {
  if (isLoading.value || !hasMore.value) return
  isLoading.value = true
  formModel.pageIndex++
  await loadList(true)
  isLoading.value = false
}

// 修改加载列表方法
const loadList = async (isLoadMore = false) => {
  try {
    loading.value = true
    const { items, finished } = await getActivityCustomerLotteryRecordAPI(formModel)
    if (!isLoadMore) {
      list.value = items || []
    } else {
      list.value = list.value.concat(items || [])
    }
    hasMore.value = !finished
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

// 生命周期
onMounted(() => {
  loadList()
})
</script>

<style lang="scss" scoped>
.voting-details {
  background-repeat: no-repeat;
  min-height: 100vh;
  width: 750rpx;
  background: #f5f5f5;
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
      color: #8041E6;

      &::after {
        content: '';
        position: absolute;
        bottom: -20rpx;
        left: 50%;
        transform: translateX(-50%);
        width: 40rpx;
        height: 4rpx;
        background: #8041E6;
      }
    }
  }
}

.record-list {
  width: 100%;
  height: 93vh; // 减去顶部tab的高度
  box-sizing: border-box;
  .list-content {
    width: 100%;
    padding: 20rpx;
    background: #f8f7fa;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20rpx;
  }

  .record-item {
    width: 100%;
    background: #fff;
    border-radius: 24rpx;
    padding: 20rpx;
    display: flex;
    flex-direction: column;
    gap: 20rpx;
    .time-status {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 20rpx;
      border-bottom: 1rpx solid #eaeaea;
      .time {
        font-size: 32rpx;
        color: #0d0919;
        .label {
          font-size: 32rpx;
          color: #999999;
        }
      }
      .status {
        height: 40rpx;
        padding: 5rpx 15rpx;
        border-radius: 8rpx;
        font-weight: 400;
        font-size: 24rpx;
        background-color: red;
      }
    }
    .title {
      font-weight: 800;
      font-size: 32rpx;
      color: #0d0919;
      line-height: 45rpx;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2; /* 限制在一个块元素显示的文本的行数 */
      overflow: hidden; /* 隐藏溢出的内容 */
      text-overflow: ellipsis; /* 显示省略符号来代表被修剪的文本 */
      vertical-align: top;

      .tag {
        width: 112rpx;
        height: 36rpx;
        padding: 1rpx 4rpx;
        border-radius: 5rpx;
        vertical-align: top;
        font-family: YouSheBiaoTiHei, YouSheBiaoTiHei;
        margin-right: 10rpx;
        font-weight: 800;
        font-size: 26rpx;
        color: #ffffff;
        display: inline-block;
        text-align: center;
        line-height: 36rpx;
        margin-top: 5rpx;
      }
    }
    .prize-content {
      height: 150rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .prize-image {
        width: 150rpx;
        height: 150rpx;
        border-radius: 8rpx 8rpx 8rpx 8rpx;
        overflow: hidden;
        margin-right: 20rpx;
        image {
          width: 100%;
          height: 100%;
        }
      }
      .prize-name-num {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding-bottom: 10rpx;
        flex: 1;
        .prize-name {
          font-size: 32rpx;
          color: #0d0919;
          line-height: 45rpx;
        }
        .prize-num {
          font-size: 32rpx;
          color: #0d0919;
          line-height: 45rpx;
        }
      }
      .prize-btn {
        font-size: 32rpx;
        color: #8041e6;
        line-height: 45rpx;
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
    width: 230rpx;
    height: 186rpx;
    margin-bottom: 40rpx;
  }

  .empty-text {
    font-size: 28rpx;
    color: #0d0919;
  }
}
</style>
