<template>
  <navigationBar :background="'transparent'" :fixed="true" :title="infoData.activityName"></navigationBar>
  <view class="index-detail">
    <view class="index-detail-img" :class="{ end: infoData.status === 'end' }">
      <swiper class="swiper" circular :indicator-dots="true" :autoplay="true" :interval="2000"
          :duration="500">
        <swiper-item style="height: 300px;" v-for="(items, index) in infoData.picture" :key="index">
        <image class="end-img" src="@/static/index/icon_activity_end.png" mode="widthFix"></image>
        <image class="img" :src="items.pictureUrl" mode="widthFix"></image>
        </swiper-item>
      </swiper>
    </view>
    <view class="index-detail-time" v-if="infoData.status !== 'end'">
      <view class="flex-center">
        拼单即将结束：
        <view class="index-detail-time-num">{{ infoData.overDay || 0 }}</view>
        天
        <view class="index-detail-time-num">{{ infoData.overTime || 0 }}</view>
        时
      </view>
    </view>
    <view class="index-detail-info" :style="infoData.status == 'end' ? 'margin-top: 0;' : ''">
      <view class="flex-between">
        <view class="index-detail-info-left">
          <!-- 暑假跳绳第一段 -->
          <view class="index-detail-info-name">{{ infoData.activityName }}</view>
          <view class="index-detail-info-tip list-item-tip" v-if="infoData.activityTags">
            <view
              class="list-item-tips"
              v-for="(tagItem, index) in infoData.activityTags"
              :key="index"
              :class="{ red: false, blue: true }"
              >{{ tagItem }}</view
            >
          </view>
          <view class="index-detail-info-address">
            <image
              class="index-detail-info-address-icon"
              src="@/static/index/icon_position_gray.png"
              mode="widthFix"
            ></image>
            {{ infoData.activityAddress || "" }}
          </view>
        </view>
        <view class="index-detail-info-right" @click="callPhone">
          <image class="index-detail-info-phone" src="@/static/index/icon_phone.png" mode="widthFix"></image>
          <view>联系商家</view>
        </view>
      </view>
      <view v-if="queryInfo.activeType == 1" class="index-detail-info-line"></view>
      <view class="index-detail-info-bottom">
        <view v-if="queryInfo.activeType == 1" class="index-detail-user-box">
          <view v-for="(items, index) in infoData.userLists" :key="index" class="index-detail-user-item">
            <view v-if="index < 3" class="flex-start">
              <image
				v-for="(imgItems, imgIndex) in items.involvedCustomerItems"
				:key="imgIndex"
                class="index-detail-user-img"
                :src="imgItems.customerAvatar || 'https://node-onload-img.oss-cn-beijing.aliyuncs.com/office/img/1617087710042.jpg'"
                mode="widthFix"
              ></image>
              <view class="index-detail-user-name">
				<text v-for="(imgItems, imgIndex) in items.involvedCustomerItems"
				:key="imgIndex">
					{{imgIndex !== items.involvedCustomerItems.length ? `${imgItems.customerName},` : imgItems.customerName}}
				</text>
				</view>
            </view>
            <view class="flex-start">
              <view class="index-detail-user-time">最后五个小时</view>
              <view class="index-detail-user-btn" >
				  <getPhone @PhoneFinsh="btnClick($event, 'groupBuying', items)">直接拼成</getPhone>
			  </view>
            </view>
          </view>
        </view>
        <view v-if="queryInfo.activeType == 2" class="index-detail-info-box">
          <view class="index-detail-info-num"
            >¥<text class="num">{{ infoData.activityCost || 0 }}</text
            >/人</view
          >
          <view>商品剩余数量 {{ infoData.remainingQuota }}</view>
        </view>
      </view>
    </view>
    <view class="index-detail-content">
      <view class="index-detail-content-title">活动简介说明</view>
      <view v-html="infoData.activityDetails" class="text"></view>
    </view>
    <view v-if="queryInfo.activeType == 2" class="index-detail-content" :class="{ up: toggleMoreFlag }">
      <view class="index-detail-content-title">当前报名（{{ infoData.userLists.length }}/{{infoData.activityQuota}}）</view>
      <view class="index-detail-user-list">
        <view class="index-detail-user-list-item" v-for="(item, index) in infoData.userLists" :key="index">
          <image class="index-detail-user-list-img" :src="item.avatarUrl" mode="widthFix"></image>
          <view class="index-detail-user-list-text">{{ item.studentName }}</view>
        </view>
      </view>
      <view v-if="infoData.userLists.length > 10" class="index-detail-user-list-more" @click="toggleMore">
        展开查看更多
        <image class="more-icon" src="@/static/index/icon_bottom1.png" mode="widthFix"></image>
      </view>
    </view>
    <view class="index-detail-bottom">
      <button class="index-detail-bottom-share" open-type="share">
        <image class="index-detail-bottom-share-img" src="@/static/index/icon_share.png" mode="widthFix"></image>
        分享
      </button>
      <view v-if="queryInfo.activeType == 1" class="index-detail-bottom-btn">
		  <getPhone @PhoneFinsh="btnClick($event, 'selStudent')">开启拼团</getPhone>
	  </view>
      <view v-if="queryInfo.activeType == 2" class="index-detail-bottom-btn">
		  <getPhone @PhoneFinsh="btnClick($event, 'apply')">立即报名</getPhone>
	  </view>
    </view>
  </view>
  <dialog-sel-student :basicData="infoData" :tipType="tipType" v-model:visible="dialogVisible" @confirm="openGroup" />
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import dialogSelStudent from '@/components/dialog/dialog-sel-student.vue'
import { onLoad, onShareAppMessage } from '@dcloudio/uni-app'
import navigationBar from '@/components/common/navigation-bar.vue'
import {
  apiGroupActivityInfo,
  apiRegistrationActivityInfo,
  apiGroupActivityInvolved,
  getGroupBuyRecords,
  getActivityPictures,
  apiRegistrationInvolveInfo
} from '@/api/activity'
import { callbackTime } from "@/utils/common";

const dialogVisible = ref(false)
const tipType = ref();
const toggleMoreFlag = ref(false)
const queryInfo = ref<Record<string, any>>({
  id: '',
  activeType: null
})
const infoData = ref<Record<string, any>>({
  activityTags: [],
  activeGroupBuy: {},
  userLists: [],
  status: 'star',
})

// 立即开团 / 报名
const btnClick = (checkLogin: boolean, btnName: string, record: any = {}) => {
  if (!checkLogin) return
  switch (btnName) {
    case 'selStudent':
	  tipType.value = 'Details'
      dialogVisible.value = true
      break
    case 'apply': // 立即报名
		tipType.value = 'apply'
		dialogVisible.value = true
      break
    case 'buyAgain': // 重新购买
      break
	case 'groupBuying': // 拼团 - 直接拼成
		tipType.value = 'groupBuying';
		infoData.value = { ...infoData.value, activeGroupBuy: record }
		dialogVisible.value = true
	  break
  }
}

// 开启拼团 、 加入拼团 回调
const openGroup = async (data: Record<string, any>) => {
  try {
    // 参与拼团
    const res = await apiGroupActivityInvolved<Record<string, any>>({
      activityId: queryInfo.value.id,
      groupRecordId: [], // 参团编号
      studentIds: [1], // 学员编号
    })
    const { data, code } = res
    if (code == 2000) {
      dialogVisible.value = false
    }
  } catch (e) {
    console.log(e)
  }
}

// 查看更多
const toggleMore = () => {
  toggleMoreFlag.value = !toggleMoreFlag.value
}

// 拨打电话
const callPhone = () => {
  uni.makePhoneCall({
    phoneNumber: infoData.value.phoneNumber as string, // 电话号码
  })
}

// 获取拼团活动详情
const getGroupActivityInfo = async () => {
  try {
    const res = await apiGroupActivityInfo<Record<string, any>>(queryInfo.value.id);
    const picRes = await getActivityPictures(queryInfo.value.id) as any;
	const buyRes = await getGroupBuyRecords(queryInfo.value.id) as any;
    const { data, code } = res
    if (code == 2000) {
      data.userLists = buyRes.data?.items || [];
      const overDays = callbackTime(data.startTime);
      infoData.value = { ...data, overDay: overDays?.days, overTime: overDays?.hours, picture: picRes.data?.items || [] }
      uni.setNavigationBarTitle({
        title: data.activityName || '页面标题',
      })
    }
  } catch (e) {
    console.log(e)
  }
}

// 活动报名活动详情
const getRegistrationActivityInfo = async () => {
  try {
    const res = await apiRegistrationActivityInfo<Record<string, any>>(queryInfo.value.id)
    const picRes = await getActivityPictures(queryInfo.value.id) as any;
    const userRes = await apiRegistrationInvolveInfo(queryInfo.value.id) as any;
    const { data, code } = res
    if (code == 2000) {
      data.userLists = userRes.data?.items || []
      const overDays = callbackTime(data.startTime);
      infoData.value = { ...data, overDay: overDays?.days, overTime: overDays?.hours, picture: picRes.data?.items || [] }
      uni.setNavigationBarTitle({
        title: data.activityName || '页面标题',
      })
    }
  } catch (e) {
    console.log(e)
  }
}

onLoad((query) => {
  if (query) {
    queryInfo.value = query as Record<string, any>
      query.activeType == 1 && getGroupActivityInfo();
      query.activeType == 2 && getRegistrationActivityInfo();
  }
})

onShareAppMessage(() => {
	return {
	  title: infoData.value.activityName,
	  path: `/pages/index/detail?id=${queryInfo.value?.id}&activeType=${queryInfo.value?.activeType}`,
	  imageUrl: infoData.value.picture?.length ? infoData.value.picture[0] : null
	}
})
</script>

<style lang="scss">
.index-detail {
  width: 750rpx;
  // height: calc(100vh - 124rpx);
  padding-bottom: 160rpx;
  background: #f7f7f7;
  &-img {
    position: relative;
    width: 750rpx;
    height: 600rpx;
    .img {
      width: 750rpx;
      height: 600rpx;
    }
    .end-img {
      display: none;
    }
    &.end {
      .end-img {
        display: block;
        position: absolute;
        left: 50%;
        top: 50%;
        width: 170rpx;
        height: 170rpx;
        transform: translate(-50%, -50%);
        z-index: 3;
      }
      &::after {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        right: 0;
        bottom: 0;
        z-index: 2;
        background: rgba(0, 0, 0, 0.45);
      }
    }
  }
  &-time {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: flex-end;
    width: 750rpx;
    height: 114rpx;
    margin-top: -74rpx;
    background: rgba(248, 70, 79, 0.95);
    border-radius: 32rpx 32rpx 0rpx 0rpx;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 500;
    font-size: 24rpx;
    color: #ffffff;
    line-height: 34rpx;
    box-sizing: border-box;
    &-num {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 48rpx;
      height: 52rpx;
      margin: 0 10rpx;
      background: url('@/static/index/icon_time.png') no-repeat center center/100% auto;
      font-family: DINAlternate, DINAlternate;
      font-weight: bold;
      font-size: 32rpx;
      color: #ed454d;
      line-height: 38rpx;
    }
    > .flex-center {
      height: 74rpx;
      padding: 0rpx 30rpx 0;
      box-sizing: border-box;
    }
  }
  .list-item {
    &-tip {
      display: flex;
      align-items: center;
      &s {
        display: flex;
        align-items: center;
        justify-content: center;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 26rpx;
        line-height: 36rpx;
        height: 36rpx;
        border-radius: 8rpx;
        padding: 0 10rpx;
        &.blue {
          color: #1ca2ff;
          background: rgba(28, 162, 255, 0.15);
        }
        &.red {
          color: #fd8db5;
          background: rgba(254, 160, 194, 0.25);
        }
        &.gray {
          color: #999999;
          background: rgba(238, 238, 238, 0.5);
        }
        + .list-item-tips {
          margin-left: 10rpx;
        }
      }
    }
  }
  &-info {
    position: relative;
    border-radius: 32rpx;
    padding: 30rpx;
    margin-top: -40rpx;
    box-sizing: border-box;
    background: #ffffff;
    z-index: 3;
    &-left {
    }
    &-box {
      display: flex;
      align-items: flex-end;
      margin-top: 20rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 22rpx;
      color: #f44c51;
      line-height: 32rpx;
    }
    &-num {
      margin-right: 36rpx;
      font-family: DINAlternate, DINAlternate;
      font-weight: bold;
      font-size: 32rpx;
      color: #f8464f;
      line-height: 38rpx;
      .num {
        font-family: DINAlternate, DINAlternate;
        font-weight: bold;
        font-size: 48rpx;
        color: #f8464f;
        line-height: 56rpx;
      }
    }
    &-name {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 36rpx;
      color: #222222;
      line-height: 50rpx;
    }
    &-tip {
      margin: 10rpx 0 20rpx;
    }
    &-address {
      display: flex;
      align-items: center;
      // justify-content: center;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 22rpx;
      color: #999999;
      line-height: 32rpx;
      &-icon {
        width: 24rpx;
        height: 24rpx;
        margin-top: 2rpx;
        margin-right: 4rpx;
      }
    }
    &-right {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 24rpx;
      color: #666666;
      line-height: 34rpx;
      text-align: center;
    }
    &-phone {
      width: 80rpx;
      height: 80rpx;
      margin: 0 auto 2rpx;
    }
    &-line {
      width: 690rpx;
      height: 2rpx;
      margin: 30rpx 0;
      box-shadow: inset 0 2rpx 0 0 rgba(0, 0, 0, 0.06);
    }
    &-bottom {
    }
  }
  &-content {
    border-radius: 32rpx;
    padding: 30rpx;
    background: #ffffff;
    margin-top: 20rpx;
    &-title {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 32rpx;
      color: #222222;
      line-height: 44rpx;
    }
    .text {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 26rpx;
      color: #999999;
      line-height: 36rpx;
    }
  }
  &-user {
    &-box {
    }
    &-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 20rpx;
      &:first-child {
        margin-top: 0;
      }
      > .flex-start:first-child {
        flex: 1;
      }
    }
    &-img {
      width: 64rpx;
      height: 64rpx;
      border: 2rpx solid #ffffff;
      box-sizing: border-box;
      border-radius: 50%;
      margin-left: -32rpx;
      &:first-child {
        margin-left: 0;
      }
    }
    &-name {
      flex: 1;
      width: 260rpx;
      margin: 0 10rpx 0 20rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 26rpx;
      color: #222222;
      line-height: 36rpx;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    &-time {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 22rpx;
      color: #f44c51;
      line-height: 32rpx;
      white-space: nowrap;
    }
    &-btn {
      height: 56rpx;
      padding: 10rpx 20rpx;
      margin: 0 0 0 10rpx;
      background: linear-gradient(90deg, #6ac7fe 0%, #1ca2ff 100%);
      border-radius: 32rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 26rpx;
      color: #ffffff;
      line-height: 36rpx;
      box-sizing: border-box;
      white-space: nowrap;
    }
    &-list {
      // display: flex;
      // flex-wrap: nowrap;
      height: 398rpx;
      overflow: hidden;
      transition: height 0.2s linear;
      &-item {
        display: inline-block;
        width: 106rpx;
        margin-right: 40rpx;
        margin-top: 30rpx;
        &:nth-child(5n) {
          margin-right: 0;
        }
      }
      &-img {
        width: 106rpx;
        height: 106rpx;
        margin: 0 auto 8rpx;
      }
      &-text {
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 26rpx;
        color: #999999;
        line-height: 36rpx;
        text-align: center;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      &-more {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 30rpx;
        font-family:
          PingFangSC,
          PingFang SC;
        font-weight: 400;
        font-size: 24rpx;
        color: #999999;
        line-height: 34rpx;
        .more-icon {
          width: 24rpx;
          height: 24rpx;
          margin-left: 10rpx;
          transform: rotate(0);
          transition: transform 0.3s;
        }
      }
    }
  }
  .index-detail-content {
    &.up {
      .index-detail-user-list {
        height: auto;
      }
      .index-detail-user-list-more {
        .more-icon {
          transform: rotate(180deg);
        }
      }
    }
  }
  &-bottom {
    position: fixed;
    left: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    width: 750rpx;
    height: 140rpx;
    background: #ffffff;
    box-shadow: 0rpx -4rpx 8rpx 0rpx #eeeeee;
    z-index: 6;
    &-share {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      width: 152rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 28rpx;
      color: #666666;
      line-height: 40rpx;
      &-img {
        width: 48rpx;
        height: 48rpx;
        margin-bottom: 10rpx;
      }
    }
    &-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 568rpx;
      height: 100rpx;
      background: linear-gradient(90deg, #6ac7fe 0%, #1ca2ff 100%);
      border-radius: 50rpx;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 32rpx;
      color: #ffffff;
      line-height: 44rpx;
	  button{
		  color: #ffffff;
	  }
    }
  }
}
.swiper {
		height: 600rpx;
	}
	.swiper-item {
		display: block;
		height: 600rpx;
		line-height: 600rpx;
		text-align: center;
	}
</style>
