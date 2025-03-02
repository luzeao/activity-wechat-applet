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
          <text :class="['status', `type_${item.groupRecordStateCode}`]">
            {{ item.groupRecordStateDesc }}
          </text>
          <view class="store-info">
            <image :src="item.agencyLogo" mode="aspectFit" class="logo" v-if="item.agencyLogo" />
            <view class="empty" v-else-if="item.agencyName">{{ item.agencyName[0] }}</view>
            <text class="storeName">{{ item.agencyName }}</text>
          </view>

          <view class="group-content body">
            <view class="storeImg">
              <image
                class="img"
                :src="item.activityCoverPictureUrl ? item.activityCoverPictureUrl : hotquesheng"
                mode="aspectFill"
              />
            </view>
            <view class="goods-info">
              <view class="goods-title">{{ item.activityTitle }}</view>
              <view class="price"> ¥ {{ item.activityPrice }} </view>
              <view class="location">
                <image src="@/assets/images/address_icon.svg" mode="widthFix" class="icon" />
                <view class="text"> {{ item.activityAddress }}</view>
              </view>
              <!-- <view class="participant"> 参与人员：{{ item.studentName }} </view> -->
            </view>
          </view>
          <view class="footer">
            <view class="avatarList">
              <image
                class="avatarItem"
                v-for="(e, index) in item.groupMemberAvatarUrls.length < 5
                  ? [...item.groupMemberAvatarUrls, ...Array(5 - item.groupMemberAvatarUrls.length).fill(arans)]
                  : item.groupMemberAvatarUrls.slice(0, 5)"
                :key="index"
                :style="{ transform: `translateX(${-17 * index}rpx)` }"
                :src="e || arans"
                mode="aspectFit"
              />
            </view>
            <view class="footerPrice">实付：¥ {{ item.orderAmount }}</view>
          </view>
          <view class="share other" v-if="item.groupRecordStateCode === 1" @click.stop="openShare(item)">
            <view class="icon">
              <image class="img" src="@/assets/images/share.svg" mode="widthFix" />
            </view>
            <view class="text">立刻分享好友,一起成团</view>
          </view>
          <view class="findMore other" v-if="item.groupRecordStateCode === 3">
            <view class="icon">
              <image class="img" src="@/assets/images/findMore.svg" mode="widthFix" />
            </view>
            <view class="text">查看更多活动</view>
          </view>
        </view>
      </view>
    </scroll-view>

    <uni-popup ref="sharePopup" type="center">
      <view class="sharePopup">
        <view class="close" @click="sharePopup.close()">
          <image class="img" src="@/assets/images/close.svg" mode="widthFix" />
        </view>
        <view class="title"> 分享至 </view>
        <view class="list">
          <button open-type="share" class="item">
            <view class="icon">
              <image class="img" src="@/assets/images/pyq.svg" mode="widthFix" />
            </view>
            <view class="text">微信</view>
          </button>
          <view class="item" @click="shareTimeLine">
            <view class="icon">
              <image class="img" src="@/assets/images/timeLine.svg" mode="widthFix" />
            </view>
            <view class="text">朋友圈</view>
          </view>
        </view>

        <view class="action">
          <view class="cancel" @click="sharePopup.close()"> 取消 </view>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup lang="ts">
import hotquesheng from '@/assets/images/hotquesheng.svg'
import { ref, onMounted, reactive } from 'vue'
import { getGroupBuyActivityCustomerGroupRecords } from '@/api/group'
import arans from '@/assets/icons/avatar.svg'
import dizhi from '@/assets/images/pos.svg'
import { onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app'

const sharePopup = ref<any>(null)
const shareData = ref({
  title: '',
  path: '',
  imageUrl: '',
  shareRecordId: '',
  activityId: '',
})

// 状态定义
const currentTab = ref(0)
const tabs = ['全部', '待成团', '已成团', '未成团']
const groupList = ref<any>([
  // 可以添加更多数据
])
const goDetail = (item: any) => {
  uni.navigateTo({
    url: `/pages/activity/group/index?activityId=${item.activityId}`,
  })
}
const isRefreshing = ref(false)
const isLoading = ref(false)
const hasMore = ref(true)

// 添加loading状态
const loading = ref(false)
const switchTab = (index: any) => {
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
const loadGroupList = async (tabIndex: any, isLoadMore = false) => {
  try {
    loading.value = true
    const res: any = await getGroupBuyActivityCustomerGroupRecords(formModel)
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

const openShare = (item: any) => {
  shareData.value = {
    title: item.activityTitle,
    path: '/pages/activity/group/index?activityId=' + item.activityId + '&shareRecordId=' + item.recordId,
    imageUrl: item.activityCoverPictureUrl,
    shareRecordId: item.recordId,
    activityId: item.activityId,
  }
  sharePopup.value.open()
}
const shareTimeLine = () => {
  uni.showModal({
    title: '提示',
    content: '请点击右上角菜单按钮，选择"分享到朋友圈"',
    showCancel: false,
  })
  sharePopup.value.close()
}
onShareAppMessage(() => {
  return {
    title: shareData.value.title,
    path: shareData.value.path,
    imageUrl: shareData.value.imageUrl,
  }
})
onShareTimeline(() => {
  return {
    title: shareData.value.title,
    query: `shareRecordId=${shareData.value.shareRecordId}&activityId=${shareData.value.activityId}`,
    imageUrl: shareData.value.imageUrl,
  }
})
onLoad((options: any) => {
  if (options.activityId) {
    uni.navigateTo({
      url: `/pages/activity/group/index?activityId=${options.activityId}&shareRecordId=${options.shareRecordId}`,
    })
  }
})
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

    .tab-item {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 28rpx;
      color: #333;
      position: relative;
      height: 88rpx;

      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 0;
        height: 8rpx;
        background: #8b6ef9;
        transition: all 0.3s ease;
      }

      &.active {
        color: #8b6ef9;

        &::after {
          width: 48rpx;
        }
      }
    }
  }

  .group-list {
    padding: 20rpx;
    display: flex;
    flex-direction: column;
    gap: 22rpx;

    .group-item {
      background: #fff;
      border-radius: 12rpx;
      position: relative;
      border-radius: 16rpx;
      overflow: hidden;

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
          color: #58bf39;
          background-color: #eef8eb;
        }

        &.type_3 {
          color: #fea347;
          background-color: #fff6ec;
        }
      }

      .store-info {
        display: flex;
        align-items: center;
        gap: 8rpx;
        padding: 20rpx 20rpx 0;

        .logo {
          width: 36rpx;
          height: 36rpx;
          border-radius: 50%;
        }

        .empty {
          width: 36rpx;
          height: 36rpx;
          border-radius: 50%;
          background-color: #8b6ef9;
          color: #fff;
          font-size: 20rpx;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .storeName {
          font-size: 24rpx;
          color: #4d4b53;
        }
      }

      .group-content {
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

      .footer {
        padding: 24rpx 20rpx;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 2rpx solid #f5f5f5;

        .avatarList {
          display: flex;
          gap: -8rpx;

          .avatarItem {
            width: 44rpx;
            height: 44rpx;
            border: 2rpx solid #fff;
            box-sizing: border-box;
            display: block;
            border-radius: 50%;
          }

          .footerPrice {
            font-size: 28rpx;
            color: #4d4b53;
          }
        }
      }

      .other {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        padding: 30rpx 20rpx;
        gap: 12rpx;

        .icon {
          width: 28rpx;

          .img {
            display: block;
            width: 100%;
          }
        }

        .text {
          color: #8041e6;
          font-size: 24rpx;
        }

        &.findMore {
          .icon {
            width: 24rpx;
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

.sharePopup {
  background-color: #fff;
  margin: auto;
  width: 640rpx;
  box-sizing: border-box;
  padding: 36rpx 64rpx 64rpx;
  position: relative;
  border-radius: 32rpx;

  .close {
    width: 32rpx;
    position: absolute;
    top: 40rpx;
    right: 30rpx;

    .img {
      width: 100%;
    }
  }

  .title {
    font-size: 34rpx;
    color: #0d0919;
    text-align: center;
  }

  .list {
    padding: 64rpx 0 80rpx;
    display: flex;
    gap: 70rpx;

    .item {
      flex: 1;
      padding: 16rpx 0;
      border-radius: 4rpx;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8rpx;

      .icon {
        width: 60rpx;

        .img {
          width: 100%;
        }
      }

      .text {
        font-size: 24rpx;
        color: #4d4b53;
        line-height: 1;
      }

      &:nth-child(1) {
        background-color: #f7fcf5;
      }

      &:nth-child(2) {
        background-color: #fffaf6;
      }
    }
  }

  .cancel {
    width: 100%;
    background-color: #edebf2;
    border-radius: 36rpx;
    height: 72rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 34rpx;
    color: #4d4b53;
  }
}
</style>
