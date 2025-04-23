<template>
  <view class="activity-container" style="background-color: rgb(250, 29, 0)">
    <view class="danmu-container">
      <DanmuBox :danmus="danmuList" :height="400" :speed="8" :rows="4" :maxVisible="20" />
    </view>

    <view class="content">
      <!-- 头图区域 -->
      <view class="header-image">
        <Limage
          src="https://oss.qieziyk.com/project/customer-wechat-applet/my/expertEnterWelfareCardBg.png"
          mode="widthFix"
        />
      </view>
      <!-- 活动标题区域 -->
      <view class="activity-title">
        <view class="activite-title-bgc">
          <Limage src="" />
        </view>
        <view class="activite-title-text"> 活动标题 </view>
      </view>
      <!-- 倒计时区域 -->
      <view class="countdown-container" v-if="time.show">
        距活动结束仅剩: <span class="num-card">{{ time.day }}</span> 天 <span class="num-card">{{ time.hour }}</span> :
        <span class="num-card">{{ time.minute }}</span> : <span class="num-card">{{ time.second }}</span> :
        <span class="num-card">{{ time.millisecond }}</span>
      </view>
      <!-- 围观区域 -->
      <view class="watch-container">
        <ActivityWatching :watchData="watchingData" />
      </view>
      <!-- 满团榜区域 -->
      <view class="full-group-container">
        <view class="swiper-container">
          <TextSwiper :list="fullGroup">
            <template #item="{ item }">
              <view class="swiper-item">
                <view
                  class="swiper-item-avatar"
                  v-for="(info, index) in item.groupItem"
                  :key="index"
                  :style="{
                    transform: `translateX(${index * -10}rpx)`,
                  }"
                >
                  <Limage :src="info.customerAvatar" />
                </view>
                <view class="swiper-item-name">
                  <view class="swiper-item-name-text">恭喜</view>
                  <view class="swiper-item-name-view">{{
                    item.groupItem.map((item) => item.customerName).join('、')
                  }}</view
                  ><view class="swiper-item-name-text">满团啦</view>
                </view>
              </view>
            </template>
          </TextSwiper>
        </view>
        <view class="full-group-title" @click="handleFullGroup"> 查看满团榜 ></view>
      </view>
      <!-- 商品区域 -->
      <view class="goods-container">
        <GoodsList :goodsList="goodsList" />
      </view>
      <!-- 抽奖区域 -->
      <view class="prize-container">
        <PrizeBox />
      </view>
      <!-- 门店信息区域 -->
      <view class="store-info-container"> 门店信息 </view>
      <!-- 活动详情图片区域 -->
      <view class="image-list">
        <Limage
          src="https://oss.qieziyk.com/project/customer-wechat-applet/my/expertEnterWelfareCardBg.png"
          mode="widthFix"
          v-for="item in 2"
          :key="item"
        ></Limage>
      </view>
      <!-- 购买记录区域 -->
      <view class="purchase-record-container"></view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { getCurrentInstance, onMounted, ref } from 'vue'
import DanmuBox from './components/DanmuBox/DanmuBox.vue'
import ActivityWatching from './components/ActivityWatching/index.vue'
import TextSwiper from './components/text-swiper/index.vue'
import GoodsList from './components/GoodsList/index.vue'
import PrizeBox from './components/prizeBox/index.vue'
const timeTimer = ref<any>(null) // 倒计时定时器
const time = ref<any>({ day: 1, hour: 2, minute: 30, second: 20, millisecond: 10, show: true }) // 时间
// 定义弹幕数据
const danmuList = ref([
  { text: '这个活动太棒了！', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '已经报名参加了，超期待', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '这个活动值得推荐给朋友', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '价格很实惠，体验非常好', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '组织得很专业，点赞', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '老师讲得很好，收获满满', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
])

// 围观区域数据
const watchingData = ref({
  purchased: [
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  ],
  watching: [
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
  ],

  watchNum: 2589,
  purchasedNum: 1589,
  shareNum: 989,
  prizeDrawNum: 1222,
})

// 满团榜数据
const fullGroup = [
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
]

// 商品列表数据
const goodsList = ref([
  {
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    title: '300抢价值1000元课程啊实打实的阿斯顿阿三打算大圣代阿斯顿',
    showStairsInfo: true,
    price: '100',
    originalPrice: '1000',
    showOriginalPrice: false,
    maxNum: 3,
    prizeInfo: ['下单可抽奖1次', '满团团长可抽奖1次', '满团团员可抽奖1次', '成长团团长可抽奖一次'],
    buttonText: '立即拼团',
    deposit: '80',
    stairsInfo: [
      {
        num: '1',
        price: '100',
        remark: '1人成团',
      },
      {
        num: '2',
        price: '90',
        remark: '2人成团',
      },
      {
        num: '3',
        price: '80',
        remark: '3人成团',
      },
    ],
  },
  {
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    title: '300抢价值1000元课程啊实打实的阿斯顿阿三打算大圣代阿斯顿',
    showStairsInfo: false,
    price: '100',
    originalPrice: '1000',
    showOriginalPrice: true,
    maxNum: 5,
    prizeInfo: ['下单可抽奖1次'],
    stairsInfo: [],
    buttonText: '立即拼团',
  },
  {
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    title: '300抢价值1000元课程啊实打实的阿斯顿阿三打算大圣代阿斯顿',
    showStairsInfo: false,
    price: '100',
    originalPrice: '1000',
    showOriginalPrice: true,
    maxNum: 3,
    prizeInfo: ['下单可抽奖1次', '满团团长可抽奖1次', '满团团员可抽奖1次', '成长团团长可抽奖一次'],
    buttonText: '立即拼团',
    deposit: '80',
    stairsInfo: [
      {
        num: '1',
        price: '100',
        remark: '1人成团',
      },
      {
        num: '2',
        price: '90',
        remark: '2人成团',
      },
      {
        num: '3',
        price: '80',
        remark: '3人成团',
      },
    ],
  },
])

const yourList = ref([{ content: '1' }, { content: '2' }, { content: '3' }])

/**
 * 查看满团榜
 */
const handleFullGroup = () => {
  console.log('查看满团榜')
}

onMounted(() => {
  timeTimer.value = setInterval(() => {
    time.value.millisecond--
    if (time.value.millisecond < 0) {
      time.value.second--
      time.value.millisecond = 9
    }
    if (time.value.second < 0) {
      time.value.minute--
      time.value.second = 59
    }
    if (time.value.minute < 0) {
      time.value.hour--
      time.value.minute = 59
    }
    if (time.value.hour < 0) {
      time.value.day--
      time.value.hour = 23
    }
    if (
      time.value.day <= 0 &&
      time.value.hour <= 0 &&
      time.value.minute <= 0 &&
      time.value.second <= 0 &&
      time.value.millisecond <= 0
    ) {
      time.value.show = false
    }
  }, 100)
  return () => {
    clearInterval(timeTimer.value)
  }
})
</script>

<style lang="scss">
.activity-container {
  width: 100%;
  height: 100%;
  overflow: auto;
  position: relative;
}

.danmu-container {
  width: 100%;
  height: 400rpx;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10;
}
.content {
  width: 100%;
  height: 100%;
  .header-image {
    width: 100%;
  }
  .activity-title {
    width: 90%;
    height: 100rpx;
    position: relative;
    margin: 0 auto;
    border-radius: 10rpx;
    overflow: hidden;
    .activite-title-bgc {
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0;
      left: 0;
      z-index: 1;
      background-color: #d90223;
    }
    .activite-title-text {
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0;
      left: 0;
      z-index: 2;
      font-size: 34rpx;
      color: #fff;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
  .countdown-container {
    font-size: 28rpx;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 20rpx 0;
    .num-card {
      width: 50rpx;
      height: 50rpx;
      background-color: #66cbff;
      border-radius: 10rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 10rpx;
    }
  }
  .watch-container {
    width: 100%;
    height: 350rpx;
  }
  .full-group-container {
    width: 90%;
    padding: 0 20rpx;
    height: 70rpx;
    background-color: #e799b1;
    margin: 0 auto;
    border-radius: 0 0 10rpx 10rpx;
    display: flex;
    align-items: center;
    .swiper-container {
      width: 80%;
      height: 100%;

      .swiper-item {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;

        .swiper-item-avatar {
          width: 50rpx;
          height: 50rpx;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
        }
        .swiper-item-name {
          flex: 1;
          font-size: 28rpx;
          overflow: hidden;
          display: flex;
          align-items: center;
          .swiper-item-name-text {
            flex-shrink: 0;
          }
          .swiper-item-name-view {
            width: 180rpx;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
      }
    }
    .full-group-title {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      color: #ff2f80;
      font-size: 28rpx;
    }
  }
  .goods-container {
    width: 90%;
    margin: 20rpx auto;
    border-radius: 32rpx;
    background-color: #fff;
    padding: 20rpx;
  }
  .prize-container {
    width: 90%;
    margin: 20rpx auto;
    background-color: #fff;
    padding: 20rpx;
  }
  .store-info-container {
    width: 90%;
    height: 150rpx;
    margin: 20rpx auto;
    border-radius: 16rpx;
    background-color: #fff;
    padding: 20rpx;
  }

  .image-list {
    width: 100%;
    image {
      margin-top: -5rpx;
    }
  }
}
</style>
