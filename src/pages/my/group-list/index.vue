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
        <image class="empty-image" :src="localImageUrl('my/group-empty.png')" />
        <text class="empty-text">暂无拼团记录~</text>
      </view>

      <!-- 拼团列表 -->
      <view v-else class="group-list">
        <view class="group-item" v-for="(item, index) in groupList" :key="index" @click="goDetail(item)">
          <view class="group-name-status">
            <view class="group-name">{{ item.groupName }}</view>
            <view class="group-status" :class="`status_${item?.groupStateCode}`">{{ item.groupStateDesc }}</view>
          </view>
          <view class="good-info">
            <view class="good-image">
              <image :src="item.productCoverPicture" v-if="item.productCoverPicture" />
              <image v-else src="@/assets/activity/empty/shangpin-empty.png" />
            </view>
            <view class="good-data">
              <view class="title">
                <!-- <span class="tag" :style="{ background: item.platformed ? '#8041E6' : '#008EFF' }">{{
                  item.platformed ? '平台活动' : '商家活动'
                }}</span> -->
                {{ item.activityTitle }}
              </view>
              <view class="good-name-price">
                <view class="name">{{ item.productName }}</view>
                <view class="num">x1</view>
                <view class="price">￥{{ item.productPrice }}</view>
              </view>
            </view>
          </view>
          <view class="group-info">
            <view class="avatar-list">
              <view
                v-for="(info, i) in item.groupMembers"
                class="avatar-item"
                :key="i"
                :style="{ transform: `translateX(${i * -22}rpx)` }"
              >
                <image :src="info.avatarUrl" mode="widthFix" v-if="info.avatarUrl" />
                <view v-else>{{ info.customerName.slice(0, 1) }}</view>
              </view>
            </view>
            <view class="price">实付:￥{{ item.orderAmount }}</view>
          </view>
          <view class="button-info">
            <button
              class="share other"
              open-type="share"
              :data-recordid="item.groupId"
              :data-activityid="item.activityId"
              hover-class="none"
              @click.stop
              @tap.stop
              v-if="item.groupStateCode === GroupStateEnums.WaitingGroup"
            >
              <view class="icon">
                <image class="img" :src="localImageUrl('images/share.svg')" mode="widthFix" />
              </view>
              <view class="text">立刻分享好友,一起成团</view>
            </button>
            <view class="button" v-else @click="goHome">
              <image class="img" :src="localImageUrl('images/findMore.svg')" />
              查看更多活动
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { onLoad, onShareAppMessage } from '@dcloudio/uni-app'
import { useActivityShare } from '@/core/hooks/useActivityShare'
import { localImageUrl } from '@/utils/common'
import { getCustomerGroupRecordAPI } from '@/https/activity'
import { GroupStateEnums } from '@/types/enums.d'
import { ActivityCustomerGroupRecordVo } from '@/https/activity/index.d'

const stateMap = {
  0: null,
  1: GroupStateEnums.WaitingGroup,
  2: GroupStateEnums.Grouped,
  3: GroupStateEnums.Dissolved,
}
// 当前标签
const currentTab = ref(0)
// 标签
const tabs = ['全部', '待成团', '已成团', '未成团']
// 拼团列表
const groupList = ref<ActivityCustomerGroupRecordVo[]>([])
// 是否正在刷新
const isRefreshing = ref(false)
// 是否正在加载
const isLoading = ref(false)
// 是否还有更多数据
const hasMore = ref(true)
// 添加loading状态
const loading = ref(false)
// 修改表单模型
const formModel = reactive({
  groupState: null,
  pageIndex: 1,
  pageSize: 10,
})

/**
 * 跳转拼团详情
 * @param item 团信息
 */
const goDetail = (item: any) => {
  uni.navigateTo({
    url: `/pages/activity/activityDetail/index?activityId=${item.activityId}`,
  })
}

/**
 * 查看更多活动
 */
const goHome = () => {
  uni.switchTab({
    url: '/pages/index/index',
  })
}

/**
 * 切换标签
 * @param index 标签索引
 */
const switchTab = (index: any) => {
  formModel.pageIndex = 1
  formModel.pageSize = 10
  currentTab.value = index
  formModel.groupState = stateMap[currentTab.value]
  // 这里可以根据tab切换加载不同的数据
  loadGroupList()
}

// 刷新方法
const onRefresh = async () => {
  isRefreshing.value = true
  formModel.pageIndex = 1
  await loadGroupList()
  isRefreshing.value = false
}

// 加载更多
const loadMore = async () => {
  if (isLoading.value || !hasMore.value) return
  isLoading.value = true
  formModel.pageIndex++
  await loadGroupList(true)
  isLoading.value = false
}

// 修改加载列表方法
const loadGroupList = async (isLoadMore = false) => {
  try {
    loading.value = true
    const { items, finished } = await getCustomerGroupRecordAPI(formModel)
    if (!isLoadMore) {
      groupList.value = items || []
    } else {
      groupList.value = groupList.value.concat(items || [])
    }
    hasMore.value = !finished
  } catch (error) {
    uni.showToast({
      title: '加载失败',
      icon: 'none',
    })
  } finally {
    loading.value = false
  }
}

const { generateGroupShareAppMessage } = useActivityShare()

/**
 * 处理分享给朋友
 */
onShareAppMessage(async (res) => {
  const { activityid, recordid } = res.target.dataset
  try {
    const { title, path, imageUrl } = await generateGroupShareAppMessage(activityid, recordid)
    return {
      title,
      path,
      imageUrl,
    }
  } catch (err) {
    uni.showToast({
      title: '分享失败',
      icon: 'none',
    })
  }
})

onLoad((options: any) => {
  if (options.activityId) {
    uni.navigateTo({
      url: `/pages/activity/activityDetail/index?activityId=${options.activityId}`,
    })
  }
})
// 生命周期
onMounted(() => {
  loadGroupList()
})
</script>

<style lang="scss" scoped>
.group-records {
  background: #f5f5f5;
  min-height: 100%;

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

      &.active {
        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 60rpx;
          height: 8rpx;
          background: #8041e6;
          border-radius: 10rpx;
        }
      }
    }
  }
  .group-list-container {
    height: 93vh;
    box-sizing: border-box;
  }
  .group-list {
    padding: 20rpx;
    display: flex;
    flex-direction: column;
    gap: 20rpx;
    .group-item {
      padding: 20rpx;
      background-color: #fff;
      border-radius: 24rpx;
      display: flex;
      flex-direction: column;
      gap: 20rpx;
      .group-name-status {
        display: flex;
        align-items: center;
        .group-name {
          flex: 1;
          font-weight: 800;
          font-size: 32rpx;
          color: #0d0919;
          overflow: hidden;
          text-overflow: ellipsis;
          word-break: keep-all;
        }
        .group-status {
          padding: 5rpx 15rpx;
          border-radius: 8rpx 8rpx 8rpx 8rpx;
          &.status_1 {
            background: rgba($color: #8041e6, $alpha: 0.1);
            color: #8041e6;
          }
          &.status_2 {
            background: rgba(19, 177, 8, 0.1);
            color: #13b108;
          }
          &.status_3 {
            background-color: #008eff;
          }
          &.status_4 {
            background: rgba(102, 102, 102, 0.1);
            color: #666666;
          }
        }
      }
      .good-info {
        height: 150rpx;
        display: flex;
        align-items: center;
        gap: 20rpx;
        .good-image {
          width: 200rpx;
          height: 150rpx;
          border-radius: 16rpx;
          overflow: hidden;
          background-color: #8041e6;
          image {
            width: 100%;
            height: 100%;
          }
        }
        .good-data {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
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
          .good-name-price {
            display: flex;
            align-items: center;
            justify-content: space-between;
            .name {
              flex: 1;
              font-weight: 800;
              font-size: 32rpx;
              color: #0d0919;
              line-height: 45rpx;
              overflow: hidden;
              text-overflow: ellipsis;
              word-break: keep-all;
            }
            .num {
              margin-right: 41rpx;
              font-size: 28rpx;
            }
            .price {
              font-weight: 800;
              font-size: 32rpx;
              color: #8041e6;
            }
          }
        }
      }
      .group-info {
        display: flex;
        align-items: center;
        .avatar-list {
          flex: 1;
          display: flex;
          align-items: center;
          .avatar-item {
            width: 44rpx;
            height: 44rpx;
            border-radius: 44rpx;
            overflow: hidden;
            background-color: #8041e6;
            display: flex;
            align-items: center;
            justify-content: center;
            image {
              width: 100%;
              height: 100%;
            }
          }
        }
        .price {
          font-size: 32rpx;
          color: #0d0919;
          line-height: 45rpx;
        }
      }
      .button-info {
        display: flex;
        justify-content: flex-end;
        .button {
          padding: 14rpx 32rpx;
          border-radius: 36rpx;
          background-color: #f8f7fa;
          display: flex;
          align-items: center;
          gap: 20rpx;
          justify-content: center;
          font-weight: normal;
          font-size: 32rpx;
          color: #8041e6;
          .img {
            width: 30rpx;
            height: 30rpx;
          }
        }
        .other {
          height: 72rpx;
          display: flex;
          justify-content: flex-end;
          align-items: center;
          padding: 15rpx 32rpx;
          gap: 20rpx;
          background: #f8f7fa;
          border-radius: 36rpx 36rpx 36rpx 36rpx;
          box-sizing: border-box;
          margin: 0 !important;
          .icon {
            width: 30rpx;

            .img {
              display: block;
              width: 100%;
            }
          }

          .text {
            color: #8041e6;
            font-size: 32rpx;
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
      width: 230rpx;
      height: 186rpx;
      margin-bottom: 40rpx;
    }

    .empty-text {
      font-size: 28rpx;
      color: #0d0919;
    }
  }
}
</style>
