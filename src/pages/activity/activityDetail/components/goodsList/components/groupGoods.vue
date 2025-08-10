<template>
  <view class="goods-list" v-if="isNotEmpty(goodsList)">
    <view class="goods-item" v-for="(item, index) in goodsList" :key="index">
      <view class="goods-info">
        <view class="goods-top-left">
          <Limage v-if="item.productCoverPicture" :src="item.productCoverPicture"></Limage>
          <image v-else src="@/assets/activity/empty/shangpin-empty.png" style="width: 100%; height: 100%"></image>
        </view>
        <view class="goods-top-right">
          <view class="goods-title">{{ item.productName }}</view>
          <view class="goods-price">
            <view class="goods-price-text">￥{{ item.activityPrice }}</view>
            <view class="goods-price-original" v-if="!item.originPriceVisible">原价￥{{ item.originPrice }}</view>
          </view>
          <span class="goods-price-tag" v-if="item.generalGroupEnabled && item.groupBuyingEnabled">
            {{ item.generalGroupRequiredQuantity }}人团/{{ item.generalGroupPrice }}元
          </span>
        </view>
      </view>

      <view class="goods-button-group">
        <view
          class="detail"
          @click="showDetail(item.productId)"
          v-if="item.productDetailPictureEnabled"
          :style="{ backgroundColor: toRgba(color, 0.1) }"
        >
          查看详情
        </view>
        <view
          class="goods-button"
          v-if="item.separatePurchaseEnabled && item.groupBuyingEnabled"
          @click="clickHanlder({ goodsId: item.productId, type: 'origin' })"
          >原价购买</view
        >
        <!-- 普通拼团展示 -->
        <view
          class="goods-button"
          v-if="item.groupBuyingEnabled && item.generalGroupEnabled"
          @click="clickHanlder({ goodsId: item.productId, type: 'opengroup' })"
        >
          {{ item.buttonText }}
        </view>
        <!-- 普通商品展示 -->
        <view
          class="goods-button"
          v-if="!item.groupBuyingEnabled"
          @click="clickHanlder({ goodsId: item.productId, type: 'origin' })"
        >
          {{ item.buttonText }}
        </view>
      </view>
      <view
        class="goods-group-buying"
        v-if="item.groupBuyingEnabled && item.stagedGroupEnabled && isNotEmpty(item.stagedGroupRecords)"
      >
        <view class="goods-group-buying-stairs-info">
          <view class="group-buying-stairs-info-title" v-if="item.stagedDescriptionEnabled"> 阶梯福利明细 </view>
          <view class="stairs-info-item" v-for="(info, index) in item.stagedGroupRecords" :key="index">
            <view class="stairs-info-item-group">
              <view class="stairs-info-item-left">{{ info.requiredQuantity }}人团/{{ info.groupPrice }}元</view>
              <view
                class="button"
                @click="clickHanlder({ goodsId: item.productId, type: 'opengroup', stageId: info.stagedId })"
              >
                开团
              </view>
            </view>
            <view class="stairs-info-item-right">{{ info.stagedDescription || '' }}</view>
          </view>
        </view>
      </view>
    </view>
  </view>
  <uni-popup ref="popup" type="bottom" :safe-area="false">
    <view class="popup-container" v-if="isNotEmpty(goodsDetail)">
      <view class="popup-title">
        商品详情
        <image
          src="https://oss-test.qieziyk.com/project/customer-wechat-applet/activity/icons/close-icon.png"
          @click="popup.close()"
        />
      </view>
      <view class="image-list">
        <image v-for="item in goodsDetail" :key="item.pictureId" :src="item.pictureUrl" mode="widthFix" />
      </view>
    </view>
  </uni-popup>
</template>

<script setup lang="ts">
import { ActivityProductRecordVo } from '@/https/activity/index.d'
import { getActivityGoodsDetailRecordAPI, getActivityGoodsRecordAPI } from '@/https/activity'
import { isEmpty, isNotEmpty, toRgba } from '@/utils/common'
import { ref, inject, watch } from 'vue'

const props = defineProps<{
  activityId: string
  color: string
}>()

// 弹窗ref
const popup = ref()

// 商品详情图
const goodsDetail = ref()

const buyHandler: any = inject('buyHandler')

const clickHanlder = (params: any) => {
  buyHandler(params)
}

// 商品列表数据
const goodsList = ref<ActivityProductRecordVo[]>()

/**
 * 显示商品详情
 * @param productId 商品id
 */
const showDetail = async (productId: string) => {
  const { items } = await getActivityGoodsDetailRecordAPI(productId)
  goodsDetail.value = items
  popup.value?.open()
}

const getGoodsList = async () => {
  const { items } = await getActivityGoodsRecordAPI(props.activityId)
  goodsList.value = items
  uni.setStorageSync('goodsList', items)
}

watch(
  () => props.activityId,
  (newVal) => {
    if (newVal) getGoodsList()
  },
  { deep: true, immediate: true },
)
</script>

<style lang="scss" scoped>
.goods-list {
  width: 710rpx;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  margin-top: 20rpx;

  .goods-item {
    width: 100%;
    height: 100%;
    background: #fff;
    border-radius: 16rpx;
    padding-bottom: 30rpx;

    .goods-info {
      width: 100%;
      height: 100%;
      display: flex;
      padding: 20rpx;

      .goods-top-left {
        width: 174rpx;
        height: 174rpx;
        position: relative;
        border-radius: 20rpx;
        overflow: hidden;

        .goods-top-left-prize {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 40rpx;
          background-color: rgba(234, 99, 70, 0.5);

          .prize-text {
            width: 100%;
            height: 100%;
            font-size: 20rpx;
          }
        }
      }

      .goods-top-right {
        flex: 1;
        margin-left: 20rpx;
        overflow: hidden;

        .goods-title {
          font-weight: 600;
          font-size: 32rpx;
          color: #0d0919;
          display: -webkit-box;
          overflow: hidden;
          text-overflow: ellipsis;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          margin-bottom: 10rpx;
        }

        .goods-price {
          display: flex;
          align-items: flex-end;
          margin-bottom: 10rpx;

          .goods-price-text {
            color: #8041e6;
            font-size: 36rpx;
          }

          .goods-price-original {
            font-weight: 400;
            font-size: 20rpx;
            color: #ff5858;
            text-decoration: line-through;
            margin-left: 27rpx;
            padding-bottom: 6rpx;
          }
        }
        .goods-price-tag {
          display: inline-block;
          height: 40rpx;
          background: rgba(255, 88, 88, 0.1);
          border-radius: 8rpx 8rpx 8rpx 8rpx;
          padding: 0 15rpx;
          font-size: 32rpx;
          color: #ff5858;
        }
      }
    }

    .goods-group-buying {
      // width: 100%;
      height: 100%;
      padding: 20rpx 0;
      margin: 20rpx 20rpx 0 20rpx;
      border-top: 1px dashed #e6e6e6;

      .goods-group-buying-stairs-info {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: 20rpx;

        .group-buying-stairs-info-title {
          color: #0d0919;
          font-weight: bold;
          font-size: 32rpx;
        }

        .stairs-info-item {
          display: flex;
          flex-direction: column;
          .stairs-info-item-group {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10rpx;
            .stairs-info-item-left {
              background: rgba(255, 88, 88, 0.1);
              color: #ff5858;
              font-size: 32rpx;
              padding: 5rpx 10rpx;
              border-radius: 5rpx;
              flex-shrink: 0;
            }
            .button {
              width: 150rpx;
              height: 64rpx;
              background: v-bind(color);
              border-radius: 32rpx 32rpx 32rpx 32rpx;
              color: #fff;
              font-weight: 400;
              font-size: 32rpx;

              display: flex;
              align-items: center;
              justify-content: center;
            }
          }

          .stairs-info-item-right {
            flex: 1;
            font-weight: normal;
            font-size: 32rpx;
            color: #0d0919;
            word-break: break-all;
            margin-top: 15rpx;
          }
        }
      }

      .goods-group-buying-stairs {
        width: 95%;
        height: 100%;
        display: flex;
        align-items: center;
        flex-wrap: nowrap;
        overflow-x: auto;
        gap: 20rpx;
        margin: auto;

        .group-buying-stairs-item-price {
          color: #fff;
          font-size: 28rpx;
        }

        .goods-group-buying-stairs-item-group {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10rpx;
        }

        .goods-group-buying-stairs-item {
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 200rpx;
          height: 100rpx;
          border-radius: 12rpx;
          margin-right: 10rpx;
          background-color: #8041e6;

          .group-buying-stairs-item-num {
            font-size: 28rpx;
            color: #fff;
          }
        }
      }
    }

    .goods-button-group {
      width: 670rpx;
      height: 64rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10rpx;
      margin: 0 auto;
      .goods-button {
        height: 64rpx;
        border-radius: 32rpx;
        background-color: v-bind(color);
        color: #fff;
        font-size: 32rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 1;
      }
      .detail {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10rpx;
        font-weight: 400;
        font-size: 32rpx;
        color: v-bind(color);
        height: 64rpx;
        border-radius: 32rpx 32rpx 32rpx 32rpx;
        padding: 0 32rpx;
        flex-shrink: 0;
        flex: 1;
      }
    }

    .open-group-list {
      display: flex;
      flex-direction: column;
      margin: 20rpx auto;

      .open-group-list-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 32rpx;
        padding: 0 20rpx;
      }

      .open-group-list-title-more {
        font-size: 28rpx;
        color: #999;
      }

      .open-group-list-content {
        width: 100%;

        .open-group-list-item {
          width: calc(100vw - 40rpx - 40rpx);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 20rpx;

          .open-group-list-left {
            width: 30%;
            display: flex;
            align-items: center;
            justify-content: flex-start;

            .customer-avatar-list {
              display: flex;
              align-items: center;
              flex-shrink: 0;

              .customer-avatar {
                width: 50rpx;
                height: 50rpx;
                border-radius: 50%;
                overflow: hidden;
              }
            }

            .customer-name-list {
              flex: 1;
              margin-left: 10rpx;
              text-overflow: ellipsis;
              overflow: hidden;
              white-space: nowrap;

              .customer-name {
                font-size: 28rpx;
              }
            }
          }

          .open-group-list-right {
            width: 60%;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 10rpx;
            flex-shrink: 0;

            .open-group-list-right-text {
              color: #8041e6;
            }

            .open-group-list-right-btn {
              height: 50rpx;
              padding: 0 10rpx;
              background-color: #8041e6;
              color: #fff;
              border-radius: 10rpx;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 24rpx;
            }
          }
        }
      }
    }
  }
}
.popup-container {
  width: 750rpx;
  height: 1140rpx;
  background-color: #fff;
  border-radius: 24rpx;
  display: flex;
  flex-direction: column;
  align-items: center;

  .popup-title {
    width: 100%;
    height: 110rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 30rpx 20rpx;
    font-weight: 600;
    font-size: 36rpx;
    color: #121212;
    image {
      width: 50rpx;
      height: 50rpx;
    }
  }
  .image-list {
    width: 100%;
    flex: 1;
    overflow-y: auto;
    image {
      width: 100%;
    }
  }
}
</style>
