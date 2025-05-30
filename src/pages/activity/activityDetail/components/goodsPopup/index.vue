<template>
  <view class="goods">
    <view class="goods-title">
      购买活动
      <image
        src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/icons/close-icon.png"
        @click="closePopup"
      />
    </view>

    <view class="goods-content">
      <view class="select-goods">
        <image :src="selectItem.image" class="select-image" />
        <view class="slect-goods-info">
          <view class="goods-name">{{ selectItem.name }}</view>
          <view class="goods-price">
            <view class="goods-price-now">￥{{ selectItem.price }}</view>
            <view class="goods-price-old">￥{{ selectItem.originPrice }}</view>
          </view>
        </view>
      </view>
      <view class="goods-list">
        <view
          class="goods-list-item"
          :class="{ active: item.id == selectItem.id }"
          v-for="(item, index) in list"
          :key="index"
          @click="selectGoods(item)"
          >{{ item.name }}</view
        >
      </view>
    </view>

    <view class="confirm-button" @click="confirm"> 立即购买 </view>
  </view>
</template>

<script lang="ts" setup>
import { isEmpty } from '@/utils/common'
import { ref, watch, PropType } from 'vue'
const props = defineProps({
  goodsList: {
    type: Array as PropType<any[]>,
    required: true,
  },
})
// 当前页面表单对象
const list = ref<any>([])
const selectItem = ref<any>({})
// 监听传入的表单对象
watch(
  () => props.goodsList,
  (newVal) => {
    if (newVal) {
      list.value = newVal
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
  emit('confirm', selectItem.value.id)
}

/**
 * 选择商品回调
 */
const selectGoods = (item: any) => {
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
  padding-bottom: 30rpx;
  .goods-title {
    width: 100%;
    height: 110rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 30rpx 20rpx;
    font-weight: 600;
    font-size: 36rpx;
    color: #333;
    image {
      width: 50rpx;
      height: 50rpx;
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
        width: 232rpx;
        height: 174rpx;
        margin-right: 21rpx;
      }
      .slect-goods-info {
        flex: 1;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        .goods-name {
          font-weight: bold;
          font-size: 32rpx;
          color: #0d0919;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }
        .goods-price {
          display: flex;
          align-items: center;
          gap: 27rpx;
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
    }
  }
}
</style>
