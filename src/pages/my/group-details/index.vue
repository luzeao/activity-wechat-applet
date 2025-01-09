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

    <!-- 拼团列表 -->
    <view class="group-list">
      <view class="group-item" v-for="(item, index) in groupList" :key="index">
        <view class="store-info">
          <view class="store-icon"></view>
          <text class="store-name">{{ item.storeName }}</text>
          <text :class="['status', item.status === '拼单成功' ? 'success' : 'waiting']">
            {{ item.status }}
          </text>
        </view>

        <view class="group-content">
          <image class="goods-image" :src="item.image" mode="aspectFill" />
          <view class="goods-info">
            <view class="goods-title">{{ item.title }}</view>
            <view class="location">
              <text class="iconfont icon-location"></text>
              {{ item.location }}
            </view>
            <view class="participant"> 参与人员：{{ item.participant }} </view>
          </view>
          <view class="price-info">
            <view class="total-price">¥ {{ item.totalPrice }}</view>
            <view class="actual-price">实付：¥ {{ item.actualPrice }}</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 状态定义
const currentTab = ref(0)
const tabs = ['全部', '待成团', '已成团', '未成团']
const groupList = ref([
  {
    storeName: '江汉篮球馆',
    status: '拼单成功',
    image: '/static/default.png',
    title: '标题名称标题名称标题名称标题名称标题名称标',
    location: '安徽淮北市濉溪县恒大名都西门江汉篮球馆',
    participant: '张三',
    totalPrice: '29.90',
    actualPrice: '9.90',
  },
  // 可以添加更多数据
])

// 方法定义
const handleBack = () => {
  uni.navigateBack()
}

const switchTab = (index) => {
  currentTab.value = index
  // 这里可以根据tab切换加载不同的数据
  loadGroupList(index)
}

const loadGroupList = async (tabIndex) => {
  try {
    // 这里添加获取列表数据的逻辑
    // const res = await api.getGroupList({ type: tabIndex })
    // groupList.value = res.data
  } catch (error) {
    uni.showToast({
      title: '加载失败',
      icon: 'none',
    })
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

    .tab-item {
      flex: 1;
      text-align: center;
      font-size: 28rpx;
      color: #333;

      &.active {
        color: #7256ff;
        position: relative;

        &::after {
          content: '';
          position: absolute;
          bottom: -10rpx;
          left: 50%;
          transform: translateX(-50%);
          width: 40rpx;
          height: 4rpx;
          background: #7256ff;
        }
      }
    }
  }

  .group-list {
    padding: 20rpx;

    .group-item {
      background: #fff;
      border-radius: 12rpx;
      padding: 20rpx;
      margin-bottom: 20rpx;

      .store-info {
        display: flex;
        align-items: center;
        margin-bottom: 20rpx;

        .store-icon {
          width: 32rpx;
          height: 32rpx;
          background: #7256ff;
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
            color: #7256ff;
          }
        }
      }

      .group-content {
        display: flex;

        .goods-image {
          width: 160rpx;
          height: 160rpx;
          background: #f5f5f5;
          margin-right: 20rpx;
        }

        .goods-info {
          flex: 1;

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

          .total-price {
            color: #7256ff;
            font-size: 32rpx;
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
}
</style>
