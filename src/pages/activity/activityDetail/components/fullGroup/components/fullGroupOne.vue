<template>
  <view class="full-group">
    <view class="full-group-title">
      <span>这些人已购买，快快参与吧~</span>
      <span class="full-group-title-more" @click="handleFullGroup">查看全部 ></span>
    </view>
    <view class="swiper-container">
      <TextSwiper :list="fullGroup" :multiple="3" jc="space-between">
        <template #item="{ item }">
          <view class="swiper-item">
            <view class="swiper-item-avatar-container">
              <view
                class="swiper-item-avatar"
                v-for="(info, index) in item.groupItem"
                :key="index"
                :style="{
                  transform: index === 0 ? 'translateX(0)' : `translateX(${index * -10}rpx)`,
                }"
              >
                <Limage :src="info.customerAvatar" />
              </view>
            </view>
            <view class="swiper-item-name">
              <view class="swiper-item-name-view">{{
                item.groupItem.map((item: any) => item.customerName).join('、')
              }}</view>
            </view>
            <view class="swiper-item-name-text">满团啦!</view>
          </view>
        </template>
      </TextSwiper>
    </view>
  </view>
</template>

<script lang="ts" setup>
import TextSwiper from '../../text-swiper/index.vue'
import { ref } from 'vue'
// 满团榜数据
const fullGroup = ref([
  {
    groupItem: [
      {
        customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
        customerName: '张啊实打实的三',
      },
      {
        customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
        customerName: '张啊实打实的阿斯顿三',
      },
    ],
  },
  {
    groupItem: [
      {
        customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
        customerName: '张阿斯顿阿斯顿三',
      },
      {
        customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
        customerName: '张阿斯顿阿斯顿三',
      },
    ],
  },
  {
    groupItem: [
      {
        customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
        customerName: '张阿斯顿阿斯顿三',
      },
      {
        customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
        customerName: '张阿斯顿阿斯顿三',
      },
    ],
  },
  {
    groupItem: [
      {
        customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
        customerName: '张阿斯顿阿斯顿三',
      },
      {
        customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
        customerName: '张阿斯顿阿斯顿三',
      },
    ],
  },
])

const handleFullGroup = () => {}
</script>

<style lang="scss" scoped>
.full-group {
  width: 710rpx;
  height: 300rpx;
  background-color: #fff;
  border-radius: 10rpx;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  padding: 24rpx 30rpx;
  margin-bottom: 47rpx;

  .full-group-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-weight: bold;
    font-size: 30rpx;
    color: #0d0919;
    margin-bottom: 36rpx;

    .full-group-title-more {
      font-size: 24rpx;
      color: #999999;
    }
  }

  .swiper-container {
    width: 100%;
    height: 172rpx;

    .swiper-item {
      width: calc(100vw - 100rpx);
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;

      &:last-child {
        margin-bottom: 0;
      }
      .swiper-item-avatar-container {
        display: flex;
        align-items: center;
        .swiper-item-avatar {
          width: 44rpx;
          height: 44rpx;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
        }
      }

      .swiper-item-name {
        flex: 1;
        font-size: 28rpx;
        overflow: hidden;
        display: flex;
        align-items: center;

        .swiper-item-name-view {
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
      .swiper-item-name-text {
        color: #ff5858;
        flex-shrink: 0;
      }
    }
  }
}
</style>
