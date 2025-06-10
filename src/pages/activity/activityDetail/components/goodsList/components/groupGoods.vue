<template>
  <view class="goods-list">
    <view class="goods-item" v-for="(item, index) in goodsList" :key="index">
      <view class="goods-info">
        <view class="goods-top-left">
          <Limage :src="item.image"></Limage>
        </view>
        <view class="goods-top-right">
          <view class="goods-title">{{ item.title }}</view>
          <view class="goods-price">
            <view class="goods-price-text">￥{{ item.price }}</view>

            <view class="goods-price-original" v-if="item.showOriginalPrice">原价￥{{ item.originalPrice }}</view>
            <view class="goods-price-tag">{{ item.maxNum }}人团</view>
          </view>
        </view>
      </view>

      <view class="goods-button-group" v-if="item.showDetail || item.showOriginBuy || item.showOpenGroup">
        <view class="detail" @click="showDetail(item.goodId)" v-if="item.showDetail">
          <image
            src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/icons/pic-icon.png"
            class="detail-img"
          ></image>
          查看详情
        </view>
        <view
          class="goods-button"
          v-if="item.showOriginBuy"
          @click="clickHanlder({ goodsId: item.goodId, type: 'original' })"
          >原价购买</view
        >
        <view
          class="goods-button"
          v-if="item.showOpenGroup"
          @click="clickHanlder({ goodsId: item.goodId, type: 'group' })"
        >
          {{ item.buttonText }}
        </view>
      </view>
      <view class="goods-group-buying" v-if="item.stairsInfo">
        <view class="goods-group-buying-stairs-info">
          <view class="group-buying-stairs-info-title" v-if="item.showStairsInfo"> 阶梯福利明细 </view>
          <view class="stairs-info-item" v-for="(info, index) in item.stairsInfo" :key="index">
            <view class="stairs-info-item-group">
              <view class="stairs-info-item-left">{{ info.num }}人团/{{ info.price }}元</view>
              <view class="button" @click="clickHanlder({ goodsId: item.goodId, type: 'group', num: info.num })">
                开团
              </view>
            </view>
            <view class="stairs-info-item-right">{{ info.remark || '' }}</view>
          </view>
        </view>
      </view>
    </view>
  </view>
  <uni-popup ref="popup" type="bottom" :safe-area="false">
    <view class="popup-container">
      <view class="popup-title">
        商品详情
        <image
          src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/icons/close-icon.png"
          @click="popup.close()"
        />
      </view>
      <view class="image-list">
        <image v-for="(item, index) in goodsDetail" :key="index" :src="item" mode="widthFix" />
      </view>
    </view>
  </uni-popup>
</template>

<script setup lang="ts">
import { ref, inject } from 'vue'
defineProps<{
  activityId: string
}>()

// 弹窗ref
const popup = ref()

// 商品详情图
const goodsDetail = ref([
  'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
])

const buyHandler: any = inject('buyHandler')

const clickHanlder = (params: any) => {
  buyHandler(params)
}

// 商品列表数据
const goodsList = ref([
  {
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    title: '300抢价值1000元课程啊实打实的阿斯顿阿三打算大圣代阿斯顿',
    showStairsInfo: false, // 是否展示阶梯拼团明细
    showOriginalPrice: true, // 是否展示原价
    showOpenGroup: true, // 是否展示团单买按钮
    showOriginBuy: false, // 是否展示原价购买按钮
    showDetail: true, // 是否展示详情按钮
    price: 100,
    originalPrice: 1000,
    maxNum: 5,
    goodId: '123123',
    buttonText: '立即拼团',
  },
  {
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    title: '300抢价值1000元课程啊实打实的阿斯顿阿三打算大圣代阿斯顿',
    showStairsInfo: false, // 是否展示阶梯拼团明细
    showOriginalPrice: true, // 是否展示原价
    showOpenGroup: true, // 是否展示团单买按钮
    showOriginBuy: true, // 是否展示原价购买按钮
    showDetail: false, // 是否展示详情按钮
    price: 100,
    originalPrice: 1000,
    maxNum: 5,
    goodId: '123123',
    buttonText: '立即拼团',
  },
  {
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    title: '300抢价值1000元课程啊实打实的阿斯顿阿三打算大圣代阿斯顿',
    showStairsInfo: true,
    showOriginalPrice: true,
    showOpenGroup: false,
    showOriginBuy: true,
    showDetail: false, // 是否展示详情按钮
    price: 100,
    originalPrice: 1000,
    maxNum: 3,
    buttonText: '立即拼团',
    goodId: '123123',
    stairsInfo: [
      {
        num: 1,
        price: 100,
        remark: '1人成团',
      },
      {
        num: 2,
        price: 90,
        remark: '2人成团',
      },
      {
        num: 3,
        price: 80,
        remark: '3人成团',
      },
    ],
  },
  {
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    title: '300抢价值1000元课程啊实打实的阿斯顿阿三打算大圣代阿斯顿',
    showStairsInfo: false,
    showOriginalPrice: true,
    showOpenGroup: false,
    showOriginBuy: false,
    showDetail: false, // 是否展示详情按钮
    price: 100,
    originalPrice: 1000,
    maxNum: 3,
    buttonText: '立即拼团',
    goodId: '123123',
    stairsInfo: [
      {
        num: 1,
        price: 100,
      },
      {
        num: 2,
        price: 90,
      },
      {
        num: 3,
        price: 80,
      },
    ],
  },
])

/**
 * 显示商品详情
 * @param goodId 商品id
 */
const showDetail = (goodId: string) => {
  // TODO：获取商品详情
  popup.value?.open()
}
</script>

<style lang="scss" scoped>
.goods-list {
  width: 710rpx;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  margin-bottom: 20rpx;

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
        width: 232rpx;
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
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        .goods-title {
          font-weight: 600;
          font-size: 32rpx;
          color: #0d0919;
          display: -webkit-box;
          overflow: hidden;
          text-overflow: ellipsis;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }

        .goods-price {
          display: flex;
          align-items: flex-end;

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
          }

          .goods-price-tag {
            height: 40rpx;
            background: rgba(255, 88, 88, 0.1);
            border-radius: 8rpx 8rpx 8rpx 8rpx;
            padding: 0 15rpx;
            font-size: 24rpx;
            color: #ff5858;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-left: 20rpx;
          }
        }
      }
    }

    .goods-group-buying {
      width: 100%;
      height: 100%;
      padding: 20rpx 20rpx;
      margin-top: 20rpx;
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
              height: 40rpx;
              background-color: #8041e6;
              color: #fff;
              font-size: 20rpx;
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

          .stairs-info-item-right {
            flex: 1;
            font-weight: normal;
            font-size: 28rpx;
            color: #0d0919;
            word-break: break-all;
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
          background-color: #8041e6;

          .group-buying-stairs-item-num {
            font-size: 24rpx;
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
        background-color: #8041e6;
        color: #fff;
        font-size: 28rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 1;
      }
      .detail {
        display: flex;
        align-items: center;
        gap: 10rpx;
        font-weight: 400;
        font-size: 28rpx;
        color: #8041e6;
        height: 64rpx;
        background: #f2ebfd;
        border-radius: 32rpx 32rpx 32rpx 32rpx;
        padding: 0 32rpx;
        flex-shrink: 0;
        .detail-img {
          width: 36rpx;
          height: 36rpx;
        }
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
        font-size: 24rpx;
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
                font-size: 24rpx;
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
