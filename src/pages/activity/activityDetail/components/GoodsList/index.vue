<template>
  <view class="goods-list">
    <view class="goods-item" v-for="(item, index) in goodsList" :key="index">
      <view class="goods-info">
        <view class="goods-top-left">
          <Limage :src="item.image"></Limage>
          <view class="goods-top-left-prize">
            <TextSwiper :list="item.prizeInfo" jc="center">
              <template #item="{ item: prize }">
                <view class="prize-text">{{ prize }}</view>
              </template>
            </TextSwiper>
          </view>
        </view>
        <view class="goods-top-right">
          <view class="goods-title">{{ item.title }}</view>
          <view class="goods-price">
            <view class="goods-price-now">
              <view class="goods-price-text"><text>拼团价</text>￥{{ item.price }}</view>
              <view class="goods-price-tag">{{ item.maxNum }}人团</view>
            </view>
            <view class="goods-price-original" v-if="item.showOriginalPrice">原价￥{{ item.originalPrice }}</view>
          </view>
        </view>
      </view>
      <view class="goods-group-buying" v-if="isNotEmpty(item.stairsInfo)">
        <view v-if="item.showStairsInfo" class="goods-group-buying-stairs-info">
          <view class="group-buying-stairs-info-title"> 阶梯福利明细 </view>

          <view class="stairs-info-item" v-for="(info, index) in item.stairsInfo" :key="index">
            <view class="stairs-info-item-left">{{ info.num }}人团/{{ info.price }}元</view>
            <view class="stairs-info-item-right">{{ info.remark }}</view>
          </view>
        </view>

        <view v-else class="goods-group-buying-stairs">
          <view class="goods-group-buying-stairs-item group-buying-stairs-item-price">￥{{ item.originalPrice }}</view>
          <view>→</view>
          <view v-for="(info, index) in item.stairsInfo" :key="index" class="goods-group-buying-stairs-item-group">
            <view class="goods-group-buying-stairs-item">
              <view class="group-buying-stairs-item-price">￥{{ info.price }}</view>
              <view class="group-buying-stairs-item-num">{{ info.num }}人团</view>
            </view>
            <view v-if="index !== item.stairsInfo.length - 1">→</view>
          </view>
        </view>
      </view>
      <view class="goods-button">
        {{ item.buttonText }}
        <view class="btn-tag" v-if="item.deposit">支付定金{{ item.deposit }}元</view>
      </view>
      <view class="open-group-list" v-if="item.showOpenGroupList">
        <view class="open-group-list-title">
          <view
            ><text style="color: #d90223; font-size: 40rpx">{{ item.openGroupNum }}</text
            >人发出邀请，去参加他们的团</view
          >
          <view class="open-group-list-title-more">查看全部 ></view>
        </view>
        <view class="open-group-list-content" :style="{ height: item.openGroupList.length >= 2 ? '150rpx' : '75rpx' }">
          <TextSwiper
            :list="item.openGroupList"
            :interval="2000"
            :duration="500"
            :multiple="item.openGroupList.length >= 2 ? 2 : 1"
          >
            <template #item="{ item: openGroup }">
              <view class="open-group-list-item">
                <view class="open-group-list-left">
                  <view class="customer-avatar-list">
                    <view
                      class="customer-avatar"
                      v-for="(customer, i) in openGroup.customer"
                      :key="i"
                      :style="{
                        transform: `translateX(${i * -10}rpx)`,
                      }"
                    >
                      <image :src="customer.customerAvatar"></image>
                    </view>
                  </view>
                  <view class="customer-name-list">
                    {{ openGroup.customer.map((item: any) => item.customerName).join('、') }}
                  </view>
                </view>
                <view class="open-group-list-right">
                  <view
                    >还差<text class="open-group-list-right-text">{{ openGroup.deficientNum }}人</text
                    >，拼成最低价</view
                  >
                  <view class="open-group-list-right-btn">去拼团</view>
                </view>
              </view>
            </template>
          </TextSwiper>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { isNotEmpty } from '@/utils/common'
import TextSwiper from '../text-swiper/index.vue'

defineProps<{
  goodsList: any[]
}>()
</script>

<style lang="scss" scoped>
.goods-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  .goods-item {
    width: 100%;
    height: 100%;
    margin-bottom: 20rpx;
    .goods-info {
      width: 100%;
      height: 100%;
      display: flex;
      margin-bottom: 20rpx;
      .goods-top-left {
        width: 220rpx;
        height: 220rpx;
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
          font-size: 32rpx;
          display: -webkit-box;
          overflow: hidden;
          text-overflow: ellipsis;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          border-bottom: 1px dashed #e6e6e6;
          margin-bottom: 20rpx;
        }
        .goods-price {
          .goods-price-now {
            display: flex;
            align-items: flex-end;
            .goods-price-text {
              color: #d90223;
              font-size: 40rpx;
              text {
                color: #d90223;
                font-size: 24rpx;
              }
            }
            .goods-price-tag {
              height: 36rpx;
              border: 1px solid #d90223;
              border-radius: 10rpx;
              padding: 0 10rpx;
              font-size: 24rpx;
              color: #d90223;
              display: flex;
              align-items: center;
              justify-content: center;
              margin-left: 20rpx;
            }
          }
          .goods-price-original {
            font-size: 24rpx;
            color: #999;
            margin-top: 10rpx;
            text-decoration: line-through;
          }
        }
      }
    }
    .goods-group-buying {
      width: 100%;
      height: 100%;
      .goods-group-buying-stairs-info {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: 20rpx;
        .group-buying-stairs-info-title {
          color: #d90223;
          font-size: 40rpx;
        }
        .stairs-info-item {
          display: flex;
          align-items: flex-start;
          justify-content: flex-start;
          gap: 10rpx;

          .stairs-info-item-left {
            height: 40rpx;
            background-color: #d9022236;
            color: #d90223;
            font-size: 20rpx;
            padding: 5rpx 10rpx;
            border-radius: 5rpx;
            flex-shrink: 0;
          }
        }
      }
      .goods-group-buying-stairs {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        flex-wrap: nowrap;
        overflow-x: auto;
        gap: 20rpx;
        .group-buying-stairs-item-price {
          color: #d90223;
          font-size: 24rpx;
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
          background-color: #d9022236;

          .group-buying-stairs-item-num {
            font-size: 24rpx;
          }
        }
      }
    }
    .goods-button {
      width: 100%;
      height: 80rpx;
      border-radius: 12rpx;
      background-color: #d90223;
      color: #fff;
      font-size: 24rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 40rpx;
      position: relative;
      .btn-tag {
        width: 200rpx;
        height: 50rpx;
        position: absolute;
        right: 0;
        top: -25rpx;
        background-color: #e2af17;
        color: #fff;
        border-radius: 30rpx 30rpx 30rpx 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24rpx;
      }
    }
    .open-group-list {
      width: 100%;
      display: flex;
      flex-direction: column;
      margin: 20rpx 0;
      .open-group-list-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 32rpx;
      }
      .open-group-list-title-more {
        font-size: 24rpx;
        color: #999;
      }
      .open-group-list-content {
        width: 100%;
        height: 150rpx;

        .open-group-list-item {
          width: calc(100vw - 40rpx - 75rpx);
          display: flex;
          align-items: center;
          justify-content: space-between;

          .open-group-list-left {
            width: 35%;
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
                font-size: 24rpx;
              }
            }
          }
          .open-group-list-right {
            width: 65%;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 10rpx;
            .open-group-list-right-text {
              color: #d90223;
            }

            .open-group-list-right-btn {
              height: 50rpx;
              padding: 0 20rpx;
              background-color: #d90223;
              color: #fff;
              border-radius: 10rpx;
              display: flex;
              align-items: center;
              justify-content: center;
            }
          }
        }
      }
    }
  }
}
</style>
