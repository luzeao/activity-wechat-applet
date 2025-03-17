<template>
  <view class="group-activity">
    <view class="header">
      <view class="address" @click="navigateToPage('/pages/index/city-select')">
        <view class="icon">
          <image class="img" src="@/assets/images/address_2.svg" mode="widthFix" />
        </view>
        <view class="text">{{ currentCityName }}</view>
      </view>
      <view class="search">
        <view class="icon">
          <image class="img" src="@/assets/images/search_icon.svg" mode="widthFix" />
        </view>
        <input
          class="input"
          type="text"
          v-model="recordQuery.keyword"
          placeholder="活动名称"
          @input="loadActivityRecord(true)"
        />
      </view>
    </view>
    <view class="activity-list" v-if="recordItems && recordItems.length > 0">
      <view class="activity-item" v-for="item in recordItems" :key="item.activityId">
        <view class="body" @click="toDetail(item)">
          <view class="imgBox">
            <image class="img" :src="item.activityCoverPictureUrl" mode="aspectFill" />
          </view>
          <view class="describe">
            <view class="title">{{ item.activityTitle }}</view>
            <view class="priceBox">
              <view class="price"> ￥{{ item.activityPrice }} </view>
              <view class="money">
                分佣价格
                <text class="value"> ￥{{ item.rebatePrice }} </text>
              </view>
            </view>
            <view class="location">
              <image class="icon" src="@/assets/images/address_icon.svg" mode="widthFix" />
              <text class="text">{{ item.provinceCity }}</text>
            </view>
          </view>
        </view>
        <view class="footer">
          <view class="poster btn" @click.stop="handleSharePoster(item)">
            <view class="icon">
              <image class="img" src="@/assets/images/pic.svg" mode="widthFix" />
            </view>
            活动海报
          </view>
          <button class="share btn" open-type="share" :id="item.activityId" v-if="item.canShared">
            <view class="icon">
              <image class="img" src="@/assets/images/share_2.svg" mode="widthFix" />
            </view>
            分享
          </button>
          <button class="share btn" v-else @click.stop="handleSharePoster(item)">
            <view class="icon">
              <image class="img" src="@/assets/images/share_2.svg" mode="widthFix" />
            </view>
            分享
          </button>
          <view class="share btn" @click.stop="showShareRecordPopup(item)">
            <view class="icon">
              <image class="img" src="@/assets/images/time.svg" mode="widthFix" />
            </view>
            分享记录
          </view>
        </view>
      </view>
    </view>
    <view class="empty" v-else>
      <image :src="emptyImg" />
      <view>还没有分享任何东西</view>
    </view>
    <!--分享记录弹窗-->
    <uni-popup ref="shareRecordPopupRef" type="bottom" :safe-area="false">
      <view class="shareRecord">
        <view class="title">分享记录</view>
        <view class="close" @click="closeShareRecordPopup">
          <image class="img" src="@/assets/images/close.svg" mode="widthFix" />
        </view>
        <view class="describe">
          <view class="item"> 分享{{ shareSummaryItem.shareQuantity }}次 </view>
          <view class="item"> 成交{{ shareSummaryItem.dealQuantity }}次 </view>
          <view class="item"> 分享佣金￥{{ shareSummaryItem.shareRebateAmount }} </view>
        </view>
        <view class="list">
          <view class="item" v-for="item in shareRecordItems" :key="item.customerId">
            <view class="info">
              <view class="avatar">
                <image class="img" :src="item.customerAvatarUrl" mode="aspectFill" v-if="item.customerAvatarUrl" />
                <view class="avatarEmpty" v-else>{{ item.customerName[0] }}</view>
              </view>
              <view class="name">{{ item.customerName }}</view>
            </view>
            <view class="time">{{ item.latestViewTime }}</view>
            <view :class="['status', { buy: item.transacted }]">{{ item.transacted ? '已购买' : '未购买' }}</view>
          </view>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { navigateToPage, generatePathQuery } from '@/utils/common'
import { useLocationStore } from '@/stores'
import { toDetail, handleSharePoster } from '../common'
import { onLoad, onPullDownRefresh, onReachBottom, onShow } from '@dcloudio/uni-app'
import { onShareAppMessage } from '@dcloudio/uni-app'
import emptyImg from '@/assets/images/share-empty.png'
import {
  SearchMpActivityRecordRequest,
  MpActivityRecordResponse,
  MpActivityShareRecordResponse,
} from '@/https/expert/index.d'
import { getShareMpActivityRecordAPI, getMpActivityShareRecordAPI } from '@/https/expert'
import { getActivityShareRecordResultAPI } from '@/https/activity'

const currentCityName = ref<string>('请选择城市')
const { getLocation } = useLocationStore()

/**
 * 记录查询条件
 */
const recordQuery = reactive<SearchMpActivityRecordRequest>({
  keyword: null,
  cityId: null,
  pageIndex: 0,
  pageSize: 10,
})

/**
 * 记录数据
 */
const recordItems = ref<MpActivityRecordResponse[]>([])

/**
 * 记录数据是否返回结束
 */
const isFinished = ref<boolean>(false)

/**
 * 加载活动分享记录数据
 * @param refreshed 是否是刷新
 */
const loadActivityRecord = async (refreshed: boolean = false) => {
  if (refreshed) {
    recordQuery.pageIndex = 1
    isFinished.value = false
    recordItems.value = []
  } else {
    recordQuery.pageIndex += 1
  }
  if (isFinished.value) {
    return Promise.resolve()
  }
  // TODO 此处的Loading状态后期优化
  uni.showLoading()
  const { items, finished } = await getShareMpActivityRecordAPI(recordQuery)
  recordItems.value = recordItems.value.concat(items)
  isFinished.value = finished
  uni.hideLoading()
}

onShow(async () => {
  const { cityId, cityName } = await getLocation()
  currentCityName.value = cityName
  recordQuery.cityId = cityId
  loadActivityRecord(true)
})

onLoad(() => {
  // 隐藏当前页面小程序分享功能
  wx.hideShareMenu({
    menus: ['shareAppMessage', 'shareTimeline'],
  })
})

/**
 * 页面下拉刷新
 */
onPullDownRefresh(async () => {
  loadActivityRecord(true)
  uni.stopPullDownRefresh()
})

/**
 * 页面上拉触底事件的处理函数
 */
onReachBottom(() => {
  if (!isFinished.value) {
    loadActivityRecord()
  }
})

/**
 * 处理分享给朋友
 */
onShareAppMessage(async (res) => {
  const { id } = res.target
  const { activityId, activityTitle, activityCoverPictureUrl, shareRecordId, sharePagePath } =
    await getActivityShareRecordResultAPI(id)
  const path = generatePathQuery(sharePagePath, { activityId, shareRecordId })
  const params = {
    title: activityTitle,
    path,
    imageUrl: activityCoverPictureUrl,
  }
  return {
    ...params,
  }
})

/**
 * 分享记录显示弹窗组件
 */
const shareRecordPopupRef = ref(null)

/**
 * 分享记录
 */
const shareRecordItems = ref<MpActivityShareRecordResponse[]>([])

/**
 * 分享记录统计信息
 */
const shareSummaryItem = reactive<{
  shareQuantity: number
  dealQuantity: number
  shareRebateAmount: number
}>({
  shareQuantity: 0,
  dealQuantity: 0,
  shareRebateAmount: 0,
})

/**
 * 显示分享记录弹窗
 */
const showShareRecordPopup = async (item: MpActivityRecordResponse) => {
  shareRecordPopupRef.value?.open()
  const { activityId, shareQuantity, dealQuantity, shareRebateAmount } = item
  uni.showLoading()
  const { items } = await getMpActivityShareRecordAPI(activityId)
  shareRecordItems.value = items
  shareSummaryItem.shareQuantity = shareQuantity
  shareSummaryItem.dealQuantity = dealQuantity
  shareSummaryItem.shareRebateAmount = shareRebateAmount
  uni.hideLoading()
}

/**
 * 关闭分享记录弹窗
 */
const closeShareRecordPopup = () => {
  shareRecordPopupRef.value?.close()
}
</script>

<style lang="scss" scoped>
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

.group-activity {
  min-height: 100vh;
  background: #f8f7fa;
  padding: 24rpx 20rpx;

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16rpx 0;
    gap: 24rpx;
    border-radius: 36rpx;
    overflow: hidden;
    background-color: #fff;
    margin-bottom: 20rpx;

    .address {
      display: flex;
      align-items: center;
      padding-left: 32rpx;
      gap: 10rpx;

      .icon {
        width: 22rpx;

        .img {
          width: 100%;
          display: block;
        }
      }

      .text {
        color: #13111a;
        font-size: 28rpx;
        padding-right: 16rpx;
        border-right: 2rpx solid #e5e5e5;
      }
    }

    .search {
      flex: 1;
      position: relative;

      .icon {
        position: absolute;
        width: 26rpx;
        left: 0;
        top: 50%;
        transform: translateY(-50%);

        .img {
          width: 100%;
          display: block;
        }
      }

      .input {
        display: block;
        padding-left: 34rpx;
        font-size: 24rpx;

        &::placeholder {
          color: #d0cbe1;
        }
      }
    }
  }

  .activity-list {
    display: flex;
    flex-direction: column;
    gap: 20rpx;

    .activity-item {
      background: #fff;
      border-radius: 16rpx;

      .body {
        display: flex;
        border-bottom: 2rpx solid #f5f5f5;
        padding: 20rpx;
        gap: 16rpx;

        .imgBox {
          width: 232rpx;
          height: 164rpx;
          border-radius: 4rpx;
          overflow: hidden;
          background-color: #f4f3f4;

          .img {
            width: 100%;
            height: 100%;
          }
        }

        .describe {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 16rpx;
          flex: 1;

          .title {
            font-size: 28rpx;
            color: #0d0919;
          }

          .priceBox {
            display: flex;
            justify-content: space-between;
            align-items: center;

            .price {
              font-size: 36rpx;
              color: #8041e6;
            }

            .money {
              font-size: 24rpx;
              color: #999999;

              .value {
                color: #ff5858;
              }
            }
          }

          .location {
            display: flex;
            gap: 4rpx;
            align-items: center;

            .icon {
              width: 22rpx;
              display: block;
            }

            .text {
              flex: 1;
              font-size: 20rpx;
              color: #999999;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
          }
        }
      }

      .footer {
        padding: 24rpx 0;
        display: flex;

        .btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10rpx;

          &:not(:last-child) {
            border-right: 2rpx solid #f5f5f5;
          }

          .text {
            font-size: 24rpx;
            color: #8041e6;
          }
        }

        .poster {
          .icon {
            width: 28rpx;

            .img {
              width: 100%;
              display: block;
            }
          }
        }

        .share {
          font-size: 14 * 2rpx;
          .icon {
            width: 28rpx;

            .img {
              width: 100%;
              display: block;
            }
          }
        }
      }
    }
  }
}

.shareRecord {
  border-radius: 16rpx 16rpx 0 0;
  background-color: #fff;
  width: 100%;
  position: relative;
  bottom: 0;
  padding: 0 20rpx;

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
    background-color: rgb(242, 236, 253);
    border-radius: 4rpx;
    display: flex;
    justify-content: space-between;
    padding: 0 20rpx;
    height: 96rpx;
    align-items: center;

    .item {
      font-size: 28rpx;
      color: #8041e6;
    }
  }

  .list {
    margin-top: 6rpx;
    display: flex;
    flex-direction: column;
    padding-bottom: calc(62rpx + env(safe-area-inset-bottom));
    .item {
      padding: 24rpx 0;
      display: flex;
      border-bottom: 2rpx solid #f5f5f5;
      box-sizing: border-box;
      justify-content: space-between;
      align-items: center;

      .info {
        display: flex;
        align-items: center;
        gap: 12rpx;

        .avatar {
          width: 72rpx;
          height: 72rpx;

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

        .name {
          font-size: 28rpx;
          color: rgb(19, 17, 26);
        }
      }

      .time {
        font-size: 24rpx;
        color: #13111a;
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
</style>
