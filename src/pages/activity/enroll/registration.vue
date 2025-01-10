<template>
  <view class="registration">
    <!-- 已选成员列表 -->
    <view class="member-list">
      <view class="member-item" v-for="(member, index) in selectedMembers" :key="index">
        <view class="member-info">
          <image class="avatar" :src="member.avatar" mode="aspectFill" />
          <view class="info">
            <view class="name-phone">
              <text class="name">{{ member.name }}</text>
              <text class="phone">{{ member.phone }}</text>
            </view>
            <view class="details">
              <text>{{ member.gender }}</text>
              <text>{{ member.age }}岁</text>
              <text>{{ member.height }}cm</text>
              <text>{{ member.weight }}kg</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 成员选择区域 -->
    <view class="member-select" @click="handleSelect">
      <view class="select-box"> 请选择报名成员 </view>
    </view>

    <!-- 底部支付栏 -->
    <view class="footer">
      <view class="total">
        <text>总计：</text>
        <text class="price">{{ totalAmount }}元</text>
      </view>
      <view class="pay-btn"> 立即支付 </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useActivityStore } from '@/stores/activity'
import { storeToRefs } from 'pinia'

const activityStore = useActivityStore()
const { selectedMembers } = storeToRefs(activityStore)
const { totalAmount } = storeToRefs(activityStore)

onLoad((options) => {
  console.log(activityStore.activityInfo.activityId, '存放的id和报名费')
  console.log(selectedMembers.value, '已选成员')
  console.log(totalAmount.value, '总金额')
})

const handleSelect = () => {
  uni.navigateTo({
    url: '/pages/activity/enroll/addregistration',
  })
}
</script>

<style lang="scss" scoped>
.registration {
  min-height: 100vh;
  background-color: #faf8fe;

  .member-list {
    padding: 20rpx 30rpx;

    .member-item {
      background-color: #fff;
      border-radius: 12rpx;
      padding: 20rpx;
      margin-bottom: 20rpx;

      .member-info {
        display: flex;
        align-items: center;

        .avatar {
          width: 100rpx;
          height: 100rpx;
          border-radius: 50%;
          margin-right: 20rpx;
        }

        .info {
          flex: 1;

          .name-phone {
            margin-bottom: 10rpx;

            .name {
              font-size: 32rpx;
              font-weight: 500;
              margin-right: 20rpx;
            }

            .phone {
              color: #666;
            }
          }

          .details {
            color: #666;
            font-size: 28rpx;

            text {
              margin-right: 20rpx;
            }
          }
        }
      }
    }
  }

  .member-select {
    padding: 30rpx;

    .select-box {
      font-size: 32rpx;
      height: 104rpx;
      line-height: 104rpx;
      text-align: center;
      background-color: #fff;
      border-radius: 12rpx;
      border: 2rpx dashed #ccc;
      color: #8b6ef9;
    }
  }

  .footer {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx 30rpx;
    background-color: #fff;
    box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);

    .total {
      .price {
        font-weight: 500;
      }
    }

    .pay-btn {
      background-color: #7161ef;
      color: #fff;
      padding: 20rpx 60rpx;
      border-radius: 50rpx;
    }
  }
}
</style>
