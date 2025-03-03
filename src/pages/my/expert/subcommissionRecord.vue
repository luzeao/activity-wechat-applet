<template>
  <div class="page">
    <view class="tabs">
      <view
        :class="['item', { active: tabIndex === item.id }]"
        v-for="item in tabList"
        :key="item.id"
        @click="tabIndex = item.id"
      >
        {{ item.name }}
      </view>
    </view>
    <view class="list">
      <view class="loadMore">
        {{ loadMoreStatus }}
      </view>
      <view class="card" v-for="(item, index) in filterList" :key="index">
        <view :class="['status', `type_${item.billStateCode}`]">
          {{ item.billStateDesc }}
        </view>
        <view class="body">
          <view class="info">
            <image class="img" :src="item.activityCoverPictureUrl" mode="aspectFill" />
            <view class="describe">
              <view class="name">{{ item.activityTitle }}</view>
              <view class="price">￥{{ item.orderAmount }}</view>
            </view>
          </view>
        </view>
        <view class="footer">
          <view class="item">
            <view class="label"> 下单客户 </view>
            <view class="value">
              <view class="avatar">
                <image class="img" :src="item.customerAvatarUrl" mode="aspectFill" v-if="item.customerAvatarUrl" />
                <view class="empty" v-else-if="item.customerName">{{ item.customerName[0] }}</view>
              </view>
              <view class="text">{{ item.customerName }}</view>
            </view>
          </view>
          <view class="item">
            <view class="label"> 下单时间 </view>
            <view class="value">
              <view class="text">{{ item.orderTime }}</view>
            </view>
          </view>
          <view class="item">
            <view class="label"> 分拥金额 </view>
            <view class="value">
              <view class="text">¥{{ item.rebateAmount }}</view>
            </view>
          </view>
        </view>
        <view class="other" v-if="item.billStateCode !== 1">
          <view class="withdrawalTime t"> 提现时间{{ item.extractionTime }} </view>
          <view class="accountingTime t" v-if="item.billStateCode === 3"> 到账时间{{ item.arrivalTime }} </view>
        </view>
      </view>
    </view>
  </div>
</template>

<script setup lang="ts">
import { getCommissionRecordsHandle } from '@/api/activity'
import { onLoad, onReachBottom } from '@dcloudio/uni-app'
import { computed, ref } from 'vue'

const tabIndex = ref(-1)
const tabList = ref([
  { name: '全部', id: -1 },
  { name: '待提现', id: 1 },
  { name: '提现中', id: 2 },
  { name: '已提现', id: 3 },
])
const pageIndex = ref(1)
const pageSize = ref(10)
const finished = ref(false)

const loadMoreIndex = ref(0)

const loadMoreStatus = computed(() => {
  return loadMoreIndex.value === 0 ? '下拉加载更多' : loadMoreIndex.value === 1 ? '加载中..' : '暂无更多数据'
})
const listData = ref<any>([])

const filterList = computed(() => {
  if (tabIndex.value === -1) return listData.value
  return listData.value.filter((item: any) => {
    return item.billStateCode === tabIndex.value
  })
})

const getList = async () => {
  const res: any = await getCommissionRecordsHandle({
    pageIndex: pageIndex.value,
    pageSize: pageSize.value,
  })
  if (res.code === 2000) {
    listData.value.push(...res.data.items.reverse())
    finished.value = res.data.finished
  } else {
    loadMoreIndex.value = 2
  }
}

onReachBottom(() => {
  if (!finished.value) {
    pageIndex.value++
    getList()
  }
})
onLoad(() => {
  getList()
})
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  background-color: #f8f7fa;

  .tabs {
    display: flex;
    width: 100%;
    background-color: #fff;
    position: fixed;
    z-index: 2;

    .item {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 88rpx;
      position: relative;

      &::after {
        content: '';
        position: absolute;
        left: 50%;
        bottom: 0;
        transform: translateX(-50%);
        width: 0;
        transition: all 0.3s ease;
        height: 8rpx;
        border-radius: 4rpx;
        background-color: #8041e6;
      }

      &.active {
        &::after {
          width: 48rpx;
        }
      }
    }
  }

  .list {
    display: flex;
    flex-direction: column;
    padding: 0 20rpx;
    gap: 20rpx;

    .loadMore {
      padding: 30rpx 0;
      font-size: 20rpx;
      text-align: center;
      color: #13111a;
    }

    .card {
      border-radius: 16rpx;
      background-color: #fff;
      position: relative;

      .status {
        width: 112rpx;
        height: 52rpx;
        border-radius: 0 0 8rpx 8rpx;
        position: absolute;
        right: 20rpx;
        top: 0;
        display: flex;
        align-items: center;
        justify-content: center;

        &.type_1 {
          background-color: #8041e6;
          color: #f2ecfd;
        }

        &.type_2 {
          background-color: #edf6ff;
          color: #4cabfe;
        }

        &.type_3 {
          background-color: #eef8eb;
          color: #58bf39;
        }
      }

      .body {
        padding: 20rpx 20rpx 24rpx;
        border-bottom: 2rpx solid #f5f5f5;
        display: flex;
        align-items: center;
        gap: 20rpx;

        .radio {
          border: 2rpx solid #d4d7dd;
          border-radius: 50%;
          width: 32rpx;
          height: 32rpx;
          box-sizing: border-box;
          position: relative;

          .img {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            opacity: 0;
            transition: all 0.3s;
          }

          &.active {
            border-spacing: 0;

            .img {
              opacity: 1;
            }
          }
        }

        .info {
          display: flex;
          flex: 1;
          gap: 16rpx;

          .img {
            width: 232rpx;
            height: 174rpx;
            background-color: #f4f3f4;
          }

          .describe {
            display: flex;
            flex-direction: column;
            gap: 20rpx;

            .name {
              font-size: 28rpx;
              color: #0d0919;
            }

            .price {
              font-size: 36rpx;
              color: #8041e6;
            }
          }
        }
      }

      .footer {
        display: flex;
        padding: 24rpx 36rpx 24rpx 72rpx;
        justify-content: space-between;
        align-items: center;
        border-bottom: 2rpx solid #f5f5f5;

        .item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4rpx;

          .label {
            font-size: 24rpx;
            color: rgb(153, 153, 153);
          }

          .value {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8rpx;

            .avatar {
              width: 32rpx;
              height: 32rpx;

              .img {
                width: 100%;
                height: 100%;
              }

              .empty {
                width: 100%;
                height: 100%;
                background-color: #8041e6;
                color: #fff;
                font-size: 24rpx;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
              }
            }

            .text {
              font-size: 24rpx;
              color: #999999;
            }
          }
        }
      }

      .other {
        padding: 24rpx 20rpx;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .t {
          font-size: 20rpx;
          color: #999999;
        }
      }
    }
  }
}
</style>
