<template>
  <view class="activity-view flex flex-col h-full">
    <view class="top flex-1 overflow-auto">
      <view class="banner">
        <view class="banner-tag flex items-center justify-between">
          <view style="padding-left: 32rpx">
            <view class="price-group flex gap-8" style="margin-bottom: 16rpx">
              <view>￥99.00</view>
              <view style="color: black; text-decoration: line-through">￥299.00</view>
            </view>
            <view
              style="
                background: red;
                width: 100rpx;
                height: 40rpx;
                padding: 4rpx 16rpx;
                font-size: 12px;
                text-align: center;
              "
            >
              5人成团
            </view>
          </view>

          <view style="padding-right: 32rpx">
            <view style="margin-bottom: 16rpx">距离活动结束</view>
            <view class="flex justify-around">
              <view class="time-box">06</view>
              :
              <view class="time-box">06</view>
              :
              <view class="time-box">06</view>
            </view>
          </view>
        </view>
      </view>

      <view class="content">
        <view class="details">
          <view class="title flex" style="font-weight: bold; font-size: 20px">
            <view class="flex-1">{{ details.title }}</view>
            <view style="width: 50rpx; height: 50rpx; background: #ccc"></view>
          </view>
          <view class="tag-list flex gap-8">
            <view class="tag-li" v-for="(item, key) in details.tag" :key="key">
              {{ item.label }}
            </view>
          </view>
          <view class="info-list" style="font-size: 12px">
            <view class="info-li flex gap-8" v-for="(item, key) in details.info" :key="key">
              <view class="icon">{{ item.icon }}</view>
              <view class="label" v-show="item.label">{{ item.label }}:</view>
              <view class="name">{{ item.name }}</view>
            </view>
          </view>

          <view class="join-group" style="padding: 16rpx 0">
            <view class="top flex items-center justify-between" style="height: 50rpx; font-size: 14px">
              <view>这些人已拼，快快参与吧</view>
              <view>查看全部></view>
            </view>
            <view class="join-list">
              <view
                class="join-li flex items-center justify-between"
                style="height: 80rpx; border-top: 1px solid #ccc"
                v-for="(item, key) in joinList"
                :key="key"
              >
                <view class="flex gap-8">
                  <uni-icons type="staff-filled" size="30"></uni-icons>
                  <view>张**,李**</view>
                </view>
                <view class="flex items-center gap-8" style="font-size: 12px">
                  <view v-if="item.type === '1'">
                    <view class="flex justify-end">还差<view style="color: red">1</view>人</view>
                    <view>还剩22:56:59</view>
                  </view>
                  <view
                    style="
                      width: 100rpx;
                      height: 100%;
                      background: red;
                      color: white;
                      padding: 8rpx 16rpx;
                      text-align: center;
                    "
                  >
                    直接拼</view
                  >
                </view>
              </view>
            </view>
          </view>
        </view>

        <view class="image-list">
          <view class="title" style="padding-bottom: 16rpx">活动详情</view>
          <view class="image-li" v-for="(item, key) in imageList" :key="key"> </view>
        </view>
      </view>
    </view>

    <view class="footer flex justify-between items-center" style="padding: 16rpx">
      <view class="actions-left flex justify-around">
        <view class="icon-group flex flex-col">
          <uni-icons type="home" size="20"></uni-icons>
          <view>首页</view>
        </view>
        <view class="icon-group flex flex-col">
          <uni-icons type="more" size="20"></uni-icons>
          <view>分享</view>
        </view>
      </view>
      <view class="flex flex-1">
        <view class="btn left"> 原价购买(￥299.00) </view>
        <view class="btn right" @click="onClick"> 立即拼单(￥99.00) </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
/**
 * 拼团活动详情
 */
import { ref, reactive } from 'vue'
import { onUnload, onLoad } from '@dcloudio/uni-app'

import { useActivityStore } from '@/stores'

const useStore = useActivityStore()

onLoad(() => {
  useStore.setGroupList([
    {
      ids: '1',
      name: '张三',
    },
    {
      ids: '3',
      name: '克里斯',
    },
  ])
})

onUnload(() => {
  useStore.clearGroupList()
})

const details = reactive<any>({
  title: '寒假班限时活动',
  info: [
    {
      icon: '',
      label: '',
      name: '安徽省淮北市淮濉溪县恒大名都西门江汉篮球馆',
    },
  ],
  tag: [
    {
      label: '分享有礼',
    },
    {
      label: '16课时',
    },
    {
      label: '活动标签',
    },
  ],
})

const joinList = [{ type: '1' }, {}, {}, {}]

const imageList = [{}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}]

const onClick = () => {
  console.log('onClick')
  uni.navigateTo({ url: `/pages/activity/group/member` })
}
</script>

<style setup lang="scss">
.activity-view {
  position: relative;
}

.banner {
  height: 400rpx;
  background: #ccc;
  position: relative;

  .banner-tag {
    position: absolute;
    bottom: 0;
    left: 0;
    background: #00000030;
    width: 100%;
    height: 150rpx;
    border-radius: 10px 10px 0 0;
    font-size: 14px;
    color: white;

    .time-box {
      background: red;
      padding: 2px 8rpx;
    }
  }
}

// 底部样式
.footer {
  height: 100rpx;

  .actions-left {
    width: 222rpx;
  }

  .icon-group {
    font-size: 12px;
  }

  .btn {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    height: 80rpx;
    color: white;
    font-size: 12px;

    &.left {
      background: #8749f5;
      border-radius: 20px 0 0 20px;
    }

    &.right {
      background: red;
      border-radius: 0 20px 20px 0;
    }
  }
}

// 内容区域
.content {
  .details {
    padding: 32rpx;

    .info-li {
      padding: 8rpx 0;
    }

    .tag-list {
      margin-top: 16rpx;
    }

    .tag-li {
      padding: 8rpx 16rpx;
      background: red;
      font-size: 12px;
      color: white;
      border-radius: 5px;
    }
  }

  .image-list {
    padding: 0 16rpx;
    margin-top: 32rpx;
  }

  .image-li {
    margin-bottom: 8rpx;
    height: 300rpx;
    background: #ccc;
  }
}
</style>
