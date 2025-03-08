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
        <text class="empty-text">暂无报名记录~</text>
      </view>
      <view v-else>
        <view
          v-for="(item, index) in groupList"
          :key="index"
          :class="['record-item', item.status]"
          @click="goToActivityDetails(item.activityId)"
        >
          <text :class="['status', `type_${item.activityStateCode}`]">
            {{ item.activityState }}
          </text>

          <view class="venue-tag">
            <image :src="item.agencyLogo" mode="aspectFit" class="logo" v-if="item.agencyLogo" />
            <view class="empty" v-else-if="item.agencyName">
              {{ item.agencyName[0] }}
            </view>
            <text class="text">{{ item.agencyName }}</text>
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
              <view class="goods-title">{{ item.activityTitle }}</view>
              <view class="price"> ¥ {{ item.registrationFee }} </view>
              <view class="location">
                <image src="@/assets/images/address_icon.svg" mode="widthFix" class="icon" />
                <view class="text"> {{ item.activityAddress }}</view>
              </view>
            </view>
          </view>

          <view class="footer">
            <view class="price"> 实付：{{ item.orderAmount }} </view>
            <!-- <view class="activity-time">
              <view> 活动时间： </view>
              <view>
                {{ item.activityDateTime }}
              </view>
            </view>
            <view class="more-btns" @click.stop="goHome()">
              查看更多活动
              <uni-icons type="right" size="12"></uni-icons>
            </view> -->
          </view>

          <view class="other">
            <view class="time">活动时间：{{ item.activityDateTime }}</view>
            <view class="findMore" @click.stop="goHome()">
              <view class="icon">
                <image class="img" src="@/assets/images/findMore.svg" mode="widthFix" />
              </view>
              <view class="text">查看更多活动</view>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue'
import { getCustomerRegistrationRecords } from '@/api/group'
import dizhi from '@/assets/images/pos.svg'
import hotquesheng from '@/assets/images/hotquesheng.svg'
import emptyImg from '../static/images/enroll-empty.png'
// 状态定义
const currentTab = ref(0)
const tabs = ['全部', '未开始', '进行中', '已结束']
const groupList = ref([
  // {
  //   agencyName: '江汉篮球馆',
  //   status: '拼单成功',
  //   image: dizhi,
  //   title: '标题名称标题名称标题名称标题名称标题名称标',
  //   location: '安徽淮北市濉溪县恒大名都西门江汉篮球馆',
  //   participant: '张三',
  //   totalPrice: '29.90',
  //   actualPrice: '9.90',
  // },
  // 可以添加更多数据
])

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
    delete formModel.activityState
  } else {
    formModel.activityState = index + 1
  }
  loadGroupList(index)
}
const goToActivityDetails = (activityId) => {
  console.log(activityId, '活动id')
  uni.navigateTo({
    url: `/pages/activity/enroll/index?activityId=${activityId}`,
  })
}
const goHome = () => {
  uni.switchTab({
    url: '/pages/index/index',
  })
}

// 修改表单模型
const formModel = reactive({
  activityState: '',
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
    const res = await getCustomerRegistrationRecords(formModel)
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
  height: 93vh;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 20rpx;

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

      &.type_1 {
        color: #8041e6;
        background-color: #f2ecfd;
      }

      &.type_2 {
        color: #efeff0;
        background-color: #c7c2ca;
      }

      &.type_3 {
        background-color: rgba(76, 171, 254, 0.1);
        color: #4cabfe;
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
  }
}

.body {
  display: flex;
  padding: 20rpx 20rpx 24rpx;
  gap: 16rpx;
  border-bottom: 2rpx solid #f5f5f5;

  .storeImg {
    width: 232rpx;
    height: 174rpx;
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

.footer {
  display: flex;
  justify-content: flex-end;
  padding: 24rpx 20rpx;
  border-bottom: 2rpx solid #f5f5f5;

  .price {
    font-size: 28rpx;
    color: #4d4b53;
  }
}

.other {
  padding: 24rpx 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;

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
</style>
