<template>
  <view class="purchase-container" v-if="purchaseRecord.length > 0">
    <view
      class="purchase-record-swiper"
      :style="{ height: purchaseRecord.length > 5 ? '561rpx' : purchaseRecord.length * 80 + 'rpx' }"
    >
      <TextSwiper :list="purchaseRecord" :multiple="purchaseRecord.length >= 5 ? 5 : purchaseRecord.length">
        <template #item="{ item }">
          <view class="purchase-record-item">
            <view class="purchase-record-item-avatar">
              <Limage :src="item.avatarUrl" v-if="item.avatarUrl"></Limage>
              <view v-else>{{ item.customerName[0] }}</view>
            </view>
            <view class="purchase-record-item-info">
              <view class="purchase-record-item-info-name">{{ item.customerName }}</view>
              <view class="purchase-record-item-info-time">{{ item.orderTime }}</view>
            </view>
            <view class="purchase-record-item-price">已支付{{ item.orderAmount }}元</view>
          </view>
        </template>
      </TextSwiper>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import TextSwiper from '../../text-swiper/index.vue'
import { getActivityPurchaseRecordAPI } from '@/https/activity'
import { ActivityPurchaseRecordVo } from '@/https/activity/index.d'
const props = defineProps<{
  activityId: string
  color: string
}>()
// 购买记录数据
const purchaseRecord = ref<ActivityPurchaseRecordVo[]>([] as ActivityPurchaseRecordVo[])

/**
 * 获取购买记录
 */
const getActivityPurchaseRecord = async () => {
  const { items } = await getActivityPurchaseRecordAPI(props.activityId)
  purchaseRecord.value = items
}

watch(
  () => props.activityId,
  (newVal) => {
    if (newVal) getActivityPurchaseRecord()
  },
  { deep: true, immediate: true },
)
</script>

<style lang="scss" scoped>
.purchase-container {
  width: 710rpx;
  border-radius: 32rpx;
  margin-top: 20rpx;
  .purchase-record-swiper {
    width: 100%;
    height: 400rpx;
    background-color: #fff;
    border-radius: 32rpx;
    padding: 20rpx;

    .purchase-record-item {
      width: calc(
        100vw - 40rpx - 75rpx - 40rpx
      ); // 计算宽度(屏幕宽度 - 自己的左右padding - 父盒子左右外边距 - 父盒子左右内边距)
      height: 80rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;

      .purchase-record-item-avatar {
        width: 80rpx;
        height: 80rpx;
        border-radius: 50%;
        overflow: hidden;
        margin-right: 24rpx;

        view {
          width: 100%;
          height: 100%;
          color: #fff;
          background-color: #8041e6;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      }

      .purchase-record-item-info {
        flex: 1;
        font-size: 28rpx;
        display: flex;
        flex-direction: column;
        align-items: flex-start;

        .purchase-record-item-info-name {
          margin-bottom: 7rpx;
        }

        .purchase-record-item-info-time {
          color: #999;
        }
      }

      .purchase-record-item-price {
        font-size: 30rpx;
        color: v-bind(color);
      }
    }
  }
}
</style>
