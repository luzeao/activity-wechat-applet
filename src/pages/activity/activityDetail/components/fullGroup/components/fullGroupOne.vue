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
                  transform: `translateX(${index * -22}rpx)`,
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
            <view class="swiper-item-name-text" v-if="!item.canJoin">满团啦!</view>
            <view class="join-group" v-else @click="handleJoinGroup(item.groupId)">直接拼</view>
          </view>
        </template>
      </TextSwiper>
    </view>
  </view>
  <uni-popup ref="popup" type="dialog">
    <view class="popup-container">
      <view class="popup-title">
        开团列表
        <image
          src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/icons/close-icon.png"
          @click="popup.close()"
        />
      </view>
      <view class="group-list">
        <view class="group-item" v-for="(item, index) in fullGroup" :key="index">
          <view class="group-item-avatar-list">
            <view
              class="group-item-avatar"
              v-for="(info, index) in item.groupItem"
              :key="index"
              :style="{ transform: `translateX(${index * -32}rpx)` }"
            >
              <image :src="info.customerAvatar" />
            </view>
          </view>
          <view class="group-item-name-info">
            <view class="group-good-name">{{ item.groupGoodName }}</view>
            <view class="group-people" v-if="item.canJoin">
              当前
              <span style="color: #ff5858">{{ item.groupPeople }}</span>
              人,还差
              <span style="color: #ff5858">{{ item.short }}</span> 人
            </view>
            <view class="group-people" v-else>当前团人数已满</view>
          </view>
          <view class="group-button" v-if="item.canJoin" @click="handleJoinGroup(item.groupId)"> 直接拼 </view>
          <view class="group-button-full" v-else> 已满团 </view>
        </view>
      </view>
    </view>
  </uni-popup>
</template>

<script lang="ts" setup>
import TextSwiper from '../../text-swiper/index.vue'
import { inject, ref } from 'vue'
const buyHandler: any = inject('buyHandler')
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
    groupId: '123123',
    canJoin: true,
    groupPeople: 2,
    short: 1,
    groupGoodName: '拼团商品1',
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
    groupId: '123123',
    canJoin: true,
    groupPeople: 2,
    short: 1,
    groupGoodName: '拼团商品1',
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
    groupId: '123123',
    canJoin: false,
    groupPeople: 3,
    short: 0,
    groupGoodName: '拼团商品1',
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
    groupId: '123123',
    canJoin: false,
    groupPeople: 3,
    short: 0,
    groupGoodName: '拼团商品1',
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
    groupId: '123123',
    canJoin: false,
    groupPeople: 3,
    short: 0,
    groupGoodName: '拼团商品1',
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
    groupId: '123123',
    canJoin: false,
    groupPeople: 3,
    short: 0,
    groupGoodName: '拼团商品1',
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
    groupId: '123123',
    canJoin: false,
    groupPeople: 3,
    short: 0,
    groupGoodName: '拼团商品1',
  },
])

const popup = ref()

/**
 * 查看满团榜
 */
const handleFullGroup = () => {
  popup.value?.open()
}

/**
 * 直接拼
 */
const handleJoinGroup = (groupId: string) => {
  buyHandler({ type: 'joinGroup', groupId })
}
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
        padding: 10rpx 20rpx;
        color: #ff5858;
        flex-shrink: 0;
      }

      .join-group {
        padding: 10rpx 30rpx;
        border-radius: 28rpx;
        background-color: #8041e6;
        color: #fff;
        font-size: 24rpx;
        flex-shrink: 0;
      }
    }
  }
}

.popup-container {
  width: 640rpx;
  height: 820rpx;
  background-color: #fff;
  border-radius: 24rpx;
  padding: 30rpx 20rpx;
  display: flex;
  flex-direction: column;
  align-items: center;

  .popup-title {
    width: 100%;
    height: 110rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #e5e5e5;
    padding-bottom: 20rpx;
    font-weight: 600;
    font-size: 36rpx;
    color: #121212;

    image {
      width: 50rpx;
      height: 50rpx;
    }
  }

  .group-list {
    width: 100%;
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow-y: auto;

    .group-item {
      width: 100%;
      height: 140rpx;
      border-bottom: 1px solid #e5e5e5;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      flex-shrink: 0;

      .group-item-avatar-list {
        display: flex;
        align-items: center;
        flex-shrink: 0;

        .group-item-avatar {
          width: 64rpx;
          height: 64rpx;
          border-radius: 50%;
          overflow: hidden;

          image {
            width: 100%;
            height: 100%;
          }
        }
      }

      .group-item-name-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        margin-left: 20rpx;

        .group-good-name {
          font-weight: bold;
          font-size: 28rpx;
          color: #121212;
        }

        .group-people {
          font-size: 28rpx;
          color: #666666;
        }
      }

      .group-button {
        flex-shrink: 0;
        background: #8041e6;
        border-radius: 28rpx 28rpx 28rpx 28rpx;
        color: #fff;
        font-weight: bold;
        font-size: 24rpx;
        color: #ffffff;
        padding: 12rpx 30rpx;
      }

      .group-button-full {
        color: #ff5858;
        padding: 12rpx 30rpx;
      }
    }
  }
}
</style>
