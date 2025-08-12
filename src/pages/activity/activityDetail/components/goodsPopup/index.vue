<template>
  <view class="goods">
    <view class="goods-title">
      购买活动
      <image
        src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/close-icon.png"
        @click="closePopup"
      />
    </view>

    <view class="goods-content">
      <view class="select-goods" v-if="isNotEmpty(selectItem)">
        <image v-if="selectItem.productCoverPicture" :src="selectItem.productCoverPicture" class="select-image" />
        <image v-else src="@/assets/activity/empty/shangpin-empty.png" class="select-image"></image>
        <view class="slect-goods-info">
          <view class="goods-name">{{ selectItem.productName }}</view>
          <view class="goods-price">
            <view class="goods-price-now">￥{{ selectItem.activityPrice }}</view>
            <view class="goods-price-old">￥{{ selectItem.originPrice }}</view>
          </view>
          <span class="goods-group" v-if="selectItem.generalGroupEnabled">
            {{ selectItem.generalGroupRequiredQuantity }}人团/{{ selectItem.generalGroupPrice }}元
          </span>
        </view>
      </view>
      <view class="goods-list">
        <view v-for="(item, index) in goodsList" :key="index">
          <view
            class="goods-list-item"
            :class="{ active: item.productId == selectItem.productId }"
            @click="selectGoods(item)"
          >
            {{ item.productName }}
          </view>
          <view
            class="stageList"
            v-if="
              item.productId == selectItem.productId && item.stagedGroupRecords && item.stagedGroupRecords.length > 0
            "
          >
            <view class="stairs-info-item-group" v-for="(info, i) in item.stagedGroupRecords" :key="i">
              <view class="stairs-info-item-left">{{ info.requiredQuantity }}人团/{{ info.groupPrice }}元</view>
              <view
                class="button"
                @click="clickHanlder({ goodsId: item.productId, type: 'opengroup', stageId: info.stagedId })"
              >
                开团
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <view
      class="confirm-button"
      @click="confirm"
      v-if="goodsList.some((item) => !item.groupBuyingEnabled) || !goodsList.some((item) => item.stagedGroupRecords)"
    >
      立即购买
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ActivityProductRecordVo } from '@/https/activity/index.d'
import { isEmpty, isNotEmpty } from '@/utils/common'
import { inject, ref, watch } from 'vue'
const props = defineProps<{
  goodsList: ActivityProductRecordVo[]
}>()
const selectItem = ref<ActivityProductRecordVo>({} as ActivityProductRecordVo)

watch(
  () => props.goodsList,
  (newVal) => {
    if (newVal) {
      selectItem.value = newVal[0]
    }
  },
  { deep: true, immediate: true },
)

const emit = defineEmits(['closePopup', 'confirm'])

/**
 * 关闭弹窗回调
 */
const closePopup = () => {
  emit('closePopup')
}

/**
 * 点击购买回调
 */
const confirm = () => {
  if (isEmpty(selectItem.value)) {
    return uni.showToast({
      title: '请选择商品!',
      icon: 'none',
    })
  }
  emit('confirm', selectItem.value)
}

const buyHandler: any = inject('buyHandler')

const clickHanlder = (params: any) => {
  buyHandler(params)
}

/**
 * 选择商品回调
 */
const selectGoods = (item: ActivityProductRecordVo) => {
  selectItem.value = item
}
</script>

<style lang="scss" scoped>
.goods {
  width: 100%;
  height: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #fff;
  border-radius: 32rpx 32rpx 0rpx 0rpx;
  padding: 20rpx;
  padding-bottom: env(safe-area-inset-bottom);
  .goods-title {
    width: 100%;
    height: 110rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 30rpx 0;
    font-weight: 600;
    font-size: 36rpx;
    color: #333;
    image {
      width: 50rpx;
      height: 50rpx;
      margin-right: 20rpx;
    }
  }
  .confirm-button {
    width: 710rpx;
    height: 80rpx;
    margin-top: 40rpx;
    background-color: #8041e6;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-weight: bold;
    font-size: 32rpx;
    border-radius: 44rpx 44rpx 44rpx 44rpx;
  }
  .goods-content {
    flex: 1;
    width: 100%;
    display: flex;
    flex-direction: column;

    .select-goods {
      height: 174rpx;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 32rpx;
      .select-image {
        width: 174rpx;
        height: 174rpx;
        margin-right: 21rpx;
      }
      .slect-goods-info {
        flex: 1;
        height: 100%;
        .goods-name {
          font-weight: bold;
          font-size: 32rpx;
          color: #0d0919;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          margin-bottom: 10rpx;
        }
        .goods-price {
          display: flex;
          align-items: center;
          gap: 27rpx;
          margin-bottom: 10rpx;
          .goods-price-now {
            font-weight: bold;
            font-size: 40rpx;
            color: #8041e6;
          }
          .goods-price-old {
            font-weight: 400;
            font-size: 20rpx;
            color: #ff5858;
            text-decoration: line-through;
          }
        }
        .goods-group {
          display: inline-block;
          padding: 4rpx 15rpx;
          background: rgba(255, 88, 88, 0.1);
          border-radius: 8rpx 8rpx 8rpx 8rpx;
          color: #ff5858;
        }
      }
    }
    .goods-list {
      flex: 1;
      overflow: auto;
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 32rpx;
      .goods-list-item {
        height: 72rpx;
        width: 100%;
        display: flex;
        align-items: center;
        background: #ffffff;
        border-radius: 8rpx 8rpx 8rpx 8rpx;
        border: 2rpx solid #eaeaea;
        padding: 0 32rpx;
        &.active {
          background: rgba(128, 65, 230, 0.1);
          border-radius: 8rpx 8rpx 8rpx 8rpx;
          border: 2rpx solid #8041e6;
          color: #8041e6;
        }
      }
      .stageList {
        display: flex;
        flex-direction: column;
        gap: 32rpx;
        margin-top: 32rpx;
        .stairs-info-item-group {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10rpx;
          .stairs-info-item-left {
            background: rgba(255, 88, 88, 0.1);
            color: #ff5858;
            font-size: 28rpx;
            padding: 5rpx 10rpx;
            border-radius: 5rpx;
            flex-shrink: 0;
          }
          .button {
            width: 150rpx;
            height: 64rpx;
            background: #8041e6;
            border-radius: 32rpx 32rpx 32rpx 32rpx;
            color: #fff;
            font-weight: 400;
            font-size: 28rpx;

            display: flex;
            align-items: center;
            justify-content: center;
          }
        }
      }
    }
  }
}
</style>
