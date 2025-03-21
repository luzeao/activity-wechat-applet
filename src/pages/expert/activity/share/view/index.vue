<template>
  <view class="shareRecord">
    <view class="describe">
      <view class="item">
        <view class="number">{{ shareSummaryItem.shareQuantity }}</view>
        <view class="text">分享次数(次)</view>
      </view>
      <view class="item">
        <view class="number">{{ shareSummaryItem.dealQuantity }} </view>
        <view class="text">成交次数(次)</view>
      </view>
      <view class="item">
        <view class="number">{{ shareSummaryItem.shareRebateAmount }} </view>
        <view class="text">分享佣金(元)</view>
      </view>
    </view>
    <view class="indexSearch">
      <image
        src="https://oss.qieziyk.com/project/customer-wechat-applet/images/searchIndex.svg"
        mode="widthFix"
        class="icon"
      ></image>
      <view class="input">
        <input type="text" placeholder="关键字搜索" confirm-type="search" @input="inputHanlder" />
      </view>
    </view>
    <scroll-view
      scroll-y
      class="scroll-view"
      :refresher-enabled="true"
      :show-scrollbar="false"
      @refresherrefresh="refresherPullingHandler"
      @scrolltolower="scrollToLowerHandler"
      :refresher-triggered="refresherTriggered"
    >
      <view class="empty" v-if="isEmpty(shareRecordItems)">
        <image src="https://oss.qieziyk.com/project/customer-wechat-applet/my/share-empty.png" />
        <view>{{ getEmptyText }}</view>
      </view>
      <view class="list" v-else>
        <view class="item" v-for="item in shareRecordItems" :key="item.customerId">
          <view class="info">
            <view class="avatar">
              <image class="img" :src="item.customerAvatarUrl" mode="aspectFill" v-if="item.customerAvatarUrl" />
              <view class="avatarEmpty" v-else>{{ item.customerName[0] }}</view>
            </view>
          </view>
          <view class="middle">
            <view class="name">{{ item.customerName }}</view>
            <view class="time">{{ item.latestViewTime }}</view>
          </view>
          <view :class="['status', { buy: item.transacted }]">{{ item.transacted ? '已购买' : '未购买' }}</view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script lang="ts" setup>
import { getExpertShareViewRecordAPI } from '@/https/expert'
import { onLoad } from '@dcloudio/uni-app'
import { computed, ref } from 'vue'
import { ExpertShareViewRecordRequest, ExpertShareViewRecordResponse } from '@/https/expert/index.d'
import { debounce, isEmpty } from '@/utils/common'

interface IShareSummaryItem {
  shareQuantity: number
  dealQuantity: number
  shareRebateAmount: number
}
const shareSummaryItem = ref<IShareSummaryItem>({
  shareQuantity: 0, // 分享次数
  dealQuantity: 0, //成交次数
  shareRebateAmount: 0, // 成交金额
})
const shareRecordItems = ref<ExpertShareViewRecordResponse[]>([]) // 列表数据
const finished = ref<boolean>(false) // 是否加载完毕
// 查询条件
const searchParams = ref<ExpertShareViewRecordRequest>({
  pageIndex: 1,
  pageSize: 20,
  keyword: '',
  activityId: 0,
})
const refresherTriggered = ref<boolean>(false) // 刷新状态

const getEmptyText = computed(() => {
  return isEmpty(searchParams.value.keyword) ? '暂无分享记录' : '暂无搜索记录' // 缺省文案
})
/**
 * 输入框输入事件
 * @param e 事件对象
 */
// 使用防抖方法，返回一个新的防抖函数
const newFunc = debounce(() => getShareRecord(true), 200)
const inputHanlder = (e: any) => {
  if (searchParams.value.keyword === e.detail.value) return
  searchParams.value.keyword = e.detail.value
  newFunc()
}
/**
 * 下拉刷新
 */
const refresherPullingHandler = () => {
  refresherTriggered.value = true
  getShareRecord(true)
}
/**
 * 上拉加载
 */
const scrollToLowerHandler = () => {
  if (finished.value) return
  searchParams.value.pageIndex++
  getShareRecord()
}
/**
 * 查询分享记录列表
 * @param flag 是否刷新列表
 */
const getShareRecord = async (flag: boolean = false) => {
  if (flag) {
    searchParams.value.pageIndex = 1
    shareRecordItems.value = []
    finished.value = false
  }
  try {
    uni.showLoading({ title: '加载中' })
    const { items, finished: isMore } = await getExpertShareViewRecordAPI({
      ...searchParams.value,
    })
    shareRecordItems.value = shareRecordItems.value.concat(...items)
    finished.value = isMore
    uni.hideLoading()
    refresherTriggered.value = false
  } catch (e) {
    uni.hideLoading()
    refresherTriggered.value = false
  }
}

onLoad((options: any) => {
  console.log(options, 'options')

  shareSummaryItem.value = {
    shareQuantity: options.shareQuantity || 0,
    dealQuantity: options.dealQuantity || 0,
    shareRebateAmount: options.shareRebateAmount || 0,
  }
  searchParams.value.activityId = options.activityId!
  getShareRecord(true)
})
</script>

<style lang="scss" scoped>
.shareRecord {
  width: 100%;
  height: 100%;
  padding: 30rpx 30rpx 0 30rpx;
  background: rgb(255, 255, 255);
  overflow: hidden;
  .close {
    width: 32rpx;
    position: absolute;
    top: 40rpx;
    right: 16rpx;

    .img {
      width: 100%;
    }
  }

  .title {
    font-size: 36rpx;
    text-align: center;
    padding: 40rpx 0 48rpx;
    color: #13111a;
  }

  .describe {
    background-color: #f2ecfd;
    border-radius: 16rpx;
    display: flex;
    justify-content: space-between;
    padding: 30rpx 42rpx;
    height: 149rpx;
    align-items: center;

    .item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      .number {
        font-size: 40rpx;
        color: #8041e6;
      }
      .text {
        color: #0d0919;
        font-size: 24rpx;
      }
    }
  }
  .indexSearch {
    background-color: #fff;
    width: 100%;
    height: 72rpx;
    padding: 14rpx 0;
    border-radius: 36rpx;
    padding-left: 88rpx;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    padding-left: 24rpx;
    gap: 16rpx;
    border: 1px solid #8041e6;
    margin-top: 30rpx;
    margin-bottom: 30rpx;
    .icon {
      width: 48rpx;
    }

    .input {
      flex: 1;
      line-height: 34rpx;

      &::placeholder {
        font-size: 24rpx;
        color: #c7c2ca;
      }
    }
  }
  .scroll-view {
    height: 78vh;
    .list {
      display: flex;
      flex-direction: column;
      .item {
        height: 144rpx;
        padding: 30rpx 0;
        display: flex;
        border-top: 2rpx solid #f5f5f5;
        box-sizing: border-box;
        justify-content: flex-start;
        align-items: center;

        .info {
          display: flex;
          align-items: center;
          margin-right: 20rpx;

          .avatar {
            width: 84rpx;
            height: 84rpx;

            .img {
              width: 100%;
              height: 100%;
            }

            .avatarEmpty {
              width: 100%;
              height: 100%;
              border-radius: 50%;
              background-color: #8041e6;
              color: #fff;
              display: flex;
              align-items: center;
              justify-content: center;
            }
          }
        }
        .middle {
          flex: 1;
          .name {
            font-size: 28rpx;
            color: rgba(19, 17, 26, 1);
          }
          .time {
            font-size: 28rpx;
            color: rgba(153, 153, 153, 1);
          }
        }

        .status {
          font-size: 24rpx;
          color: #fea347;

          &.buy {
            color: #58bf39;
          }
        }
      }
    }
  }
  .empty {
    padding-top: 10vh;
    text-align: center;
    font-size: 28rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    image {
      width: 220rpx;
      height: 200rpx;
      margin-bottom: 46rpx;
    }
  }
}
</style>
