<template>
  <view class="activity-container" style="background-color: pink">
    <!-- 弹幕区域 -->
    <view class="danmu-container">
      <DanmuBox :danmus="danmuList" :height="200" :speed="8" :rows="3" :maxVisible="20" />
    </view>
    <!-- 头图区域 -->
    <view class="header-image">
      <ImageSwiper :imageList="headerImage"></ImageSwiper>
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
                  transform: index === 0 ? 'translateX(0)' : `translateX(${index * -10}rpx)`,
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
    <view class="prize-container" v-if="prizeData.showPrize">
      <BlindBox
        v-if="prizeData.type == 'blindBox'"
        height="1624rpx"
        :prizeData="prizeData"
        @handlerPrize="handlerPrize"
        v-model:clickFlag="clickFlag"
      />
      <GoldenEggs
        v-if="prizeData.type == 'goldenEggs'"
        height="1624rpx"
        :prizeData="prizeData"
        @handlerPrize="handlerPrize"
        v-model:clickFlag="clickFlag"
      />
      <TurnCard
        v-if="prizeData.type == 'turnCard'"
        height="1624rpx"
        :prizeData="prizeData"
        @handlerPrize="handlerPrize"
        v-model:clickFlag="clickFlag"
      />
      <PlayGame
        v-if="prizeData.type == 'playGame'"
        height="1624rpx"
        :prizeData="prizeData"
        @handlerPrize="handlerPrize"
        v-model:clickFlag="clickFlag"
      />
      <CapsuleToys
        v-if="prizeData.type == 'capsuleToys'"
        height="1624rpx"
        :prizeData="prizeData"
        @handlerPrize="handlerPrize"
        v-model:clickFlag="clickFlag"
      />
      <RotaryTable
        v-if="prizeData.type == 'rotaryTable'"
        height="1624rpx"
        :prizeData="prizeData"
        @handlerPrize="handlerPrize"
        v-model:clickFlag="clickFlag"
      />
    </view>
    <!-- 门店信息区域 -->
    <view class="store-info-container" v-if="storeInfo.showStoreInfo">
      <view class="store-image">
        <Limage :src="storeInfo.image"></Limage>
      </view>
      <view class="store-info">
        <view class="store-name">{{ storeInfo.name }}</view>
        <view class="store-address">{{ storeInfo.address }}</view>
      </view>
      <view class="store-phonenumber">
        <view class="store-phonenumber-icon">
          <Limage src="https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg"></Limage>
        </view>
        <view class="store-phonenumber-text">联系Ta</view>
      </view>
    </view>
    <!-- 活动详情图片区域 -->
    <view class="image-list">
      <Limage
        src="https://oss.qieziyk.com/project/customer-wechat-applet/my/expertInviteCard.png"
        mode="widthFix"
        v-for="item in 2"
        :key="item"
      ></Limage>
    </view>
    <!-- 购买记录区域 -->
    <view class="purchase-record-container">
      <view class="purchase-record-title">
        <view class="purchase-record-icon">
          <Limage src="https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg"></Limage>
        </view>
        <view class="purchase-record-text">活动火热进行中</view>
      </view>
      <view
        class="purchase-record-swiper"
        :style="{ height: purchaseRecord.length > 3 ? '400rpx' : purchaseRecord.length * 120 + 'rpx' }"
      >
        <TextSwiper :list="purchaseRecord" :multiple="purchaseRecord.length >= 3 ? 3 : purchaseRecord.length">
          <template #item="{ item }">
            <view class="purchase-record-item">
              <view class="purchase-record-item-avatar">
                <Limage :src="item.customerAvatar"></Limage>
              </view>
              <view class="purchase-record-item-info">
                <view class="purchase-record-item-info-name">{{ item.customerName }}</view>
                <view class="purchase-record-item-info-time">{{ item.time }}</view>
              </view>
              <view class="purchase-record-item-price">已支付{{ item.price }}元</view>
            </view>
          </template>
        </TextSwiper>
      </view>
    </view>
    <!-- 底部按钮 -->
    <view class="activity-button">
      <view class="button">立即购买</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import DanmuBox from './components/DanmuBox/DanmuBox.vue'
import ActivityWatching from './components/ActivityWatching/index.vue'
import TextSwiper from './components/text-swiper/index.vue'
import GoodsList from './components/GoodsList/index.vue'
import ImageSwiper from './components/ImageSwiper/index.vue'
import BlindBox from './components/prizeBox/blind-box.vue'
import GoldenEggs from './components/prizeBox/golden-eggs.vue'
import TurnCard from './components/prizeBox/turn-card.vue'
import PlayGame from './components/prizeBox/play-game.vue'
import CapsuleToys from './components/prizeBox/capsule-toys.vue'
import RotaryTable from './components/prizeBox/rotary-table.vue'

const timeTimer = ref<any>(null) // 倒计时定时器
const time = ref<any>({ day: 1, hour: 2, minute: 30, second: 20, millisecond: 10, show: true }) // 时间
const clickFlag = ref(false)
// 定义弹幕数据
const danmuList = ref([
  { text: '这个活动太棒了！', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '已经报名参加了，超期待', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '这个活动值得推荐给朋友', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '价格很实惠，体验非常好', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '组织得很专业，点赞', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '老师讲得很好，收获满满', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
])

// 头图数据
const headerImage = ref([
  {
    src: 'https://oss.qieziyk.com/project/customer-wechat-applet/my/share-empty.png',
    type: 'image',
    id: 1,
  },
  {
    src: 'https://oss.qieziyk.com/project/customer-wechat-applet/my/expertInviteCard.png',
    type: 'image',
    id: 2,
  },
  {
    type: 'video',
    src: 'https://static.smartisanos.cn/common/video/video-jgpro.mp4',
    id: 3,
  },
  {
    type: 'image',
    src: 'https://img3.doubanio.com/view/photo/l/public/p2494946035.webp',
    id: 4,
  },
  // {
  //   type: 'video',
  //   src: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
  //   id: 5,
  // },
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
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/cy.png',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/gr.png',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/kcb.png',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/xt.png',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/scan.png',
    'https://oss.qieziyk.com/project/customer-wechat-applet/index/dd.svg',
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
    price: 100,
    originalPrice: 1000,
    showOriginalPrice: false,
    maxNum: 3,
    prizeInfo: ['下单可抽奖1次', '满团团长可抽奖1次', '满团团员可抽奖1次', '成长团团长可抽奖一次'],
    buttonText: '立即拼团',
    deposit: 80,
    showOpenGroupList: true,
    openGroupNum: 3,
    openGroupList: [
      {
        customer: [
          {
            customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
            customerName: '张三三',
          },
          {
            customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
            customerName: '张三',
          },
        ],
        deficientNum: 3,
      },
      {
        customer: [
          {
            customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
            customerName: '张三',
          },
        ],
        deficientNum: 4,
      },
      {
        customer: [
          {
            customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
            customerName: '张三三三三三三',
          },
        ],
        deficientNum: 4,
      },
    ],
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
    price: 100,
    originalPrice: 1000,
    showOriginalPrice: true,
    maxNum: 5,
    prizeInfo: ['下单可抽奖1次'],
    stairsInfo: [],
    buttonText: '立即拼团',
    showOpenGroupList: true,
    openGroupNum: 2,
    openGroupList: [
      {
        customer: [
          {
            customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
            customerName: '张三三三三三三',
          },
          {
            customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
            customerName: '张三三三三三三',
          },
        ],
        deficientNum: 3,
      },
    ],
  },
  {
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    title: '300抢价值1000元课程啊实打实的阿斯顿阿三打算大圣代阿斯顿',
    showStairsInfo: false,
    price: 100,
    originalPrice: 1000,
    showOriginalPrice: true,
    maxNum: 3,
    prizeInfo: ['下单可抽奖1次', '满团团长可抽奖1次', '满团团员可抽奖1次', '成长团团长可抽奖一次'],
    buttonText: '立即拼团',
    deposit: 80,
    showOpenGroupList: false,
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
])

// 抽奖数据
const prizeData = ref({
  showPrize: true,
  type: 'rotaryTable',
  winningRecord: [
    {
      customerName: '张三三三三三三',
      prizeName: '床上四件套',
      customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    },
    {
      customerName: '张四四四四四四',
      prizeName: '300元代金券',
      customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    },
    {
      customerName: '张五五五五五五',
      prizeName: 'iphone15ProMax',
      customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    },
    {
      customerName: '张三三三三三三',
      prizeName: '床上四件套',
      customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    },
    {
      customerName: '张三三三三三三',
      prizeName: '床上四件套',
      customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    },
    {
      customerName: '张三三三三三三',
      prizeName: '床上四件套',
      customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    },
    {
      customerName: '张三三三三三三',
      prizeName: '床上四件套',
      customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    },
  ],
  prizeRecord: [
    {
      name: '手机阿三大苏打阿斯顿',
      image: 'https://bkimg.cdn.bcebos.com/pic/3801213fb80e7bec54e7d237ad7eae389b504ec23d9e',
    },
    { name: '手表', image: 'https://img1.baidu.com/it/u=2631716577,1296460670&fm=253&fmt=auto&app=120&f=JPEG' },
    { name: '苹果', image: 'https://img2.baidu.com/it/u=2611478896,137965957&fm=253&fmt=auto&app=138&f=JPEG' },
    { name: '棒棒糖', image: 'https://img2.baidu.com/it/u=576980037,1655121105&fm=253&fmt=auto&app=138&f=PNG' },
    { name: '娃娃', image: 'https://img2.baidu.com/it/u=4075390137,3967712457&fm=253&fmt=auto&app=138&f=PNG' },
    // { name: '木马', image: 'https://img1.baidu.com/it/u=2434318933,2727681086&fm=253&fmt=auto&app=120&f=JPEG' },
    // { name: '德芙', image: 'https://img0.baidu.com/it/u=1378564582,2397555841&fm=253&fmt=auto&app=120&f=JPEG' },
    // { name: '玫瑰', image: 'https://img1.baidu.com/it/u=1125656938,422247900&fm=253&fmt=auto&app=120&f=JPEG' },
  ],
  prizeInfo: ['下单可抽奖1次', '满团团长可抽奖1次', '满团团员可抽奖1次', '成长团团长可抽奖一次'],
})

// 门店信息数据
const storeInfo = ref({
  showStoreInfo: true,
  name: '门店名称',
  address: '门店地址',
  phone: '门店电话',
  image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
})

// 购买记录数据
const purchaseRecord = ref([
  {
    customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    customerName: '张三三三三三三',
    price: 100,
    time: '2021-01-01 12:00:00',
  },
  {
    customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    customerName: '张三三三三三三',
    price: 100,
    time: '2021-01-01 12:00:00',
  },
  {
    customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    customerName: '张三三三三三三',
    price: 100,
    time: '2021-01-01 12:00:00',
  },
  {
    customerAvatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    customerName: '张三三三三三三',
    price: 100,
    time: '2021-01-01 12:00:00',
  },
])

const handlerPrize = (flag = true) => {
  if (flag) {
    uni.showLoading({ title: '抽奖中...', mask: true })
  }

  // 模拟调接口
  setTimeout(() => {
    clickFlag.value = false
    uni.hideLoading()
    uni.showModal({
      title: '',
      content: '中奖啦！！！！！！！',
      showCancel: false,
    })
  }, 500)
}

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
  height: 200rpx;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10;
}
.header-image {
  width: 100%;
  .variable-height-item {
    width: 100%;
  }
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
  width: 100%;
}
.store-info-container {
  width: 90%;
  height: 150rpx;
  margin: 20rpx auto;
  border-radius: 16rpx;
  background-color: #fff;
  padding: 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  .store-image {
    width: 100rpx;
    height: 100rpx;
    border-radius: 50%;
    overflow: hidden;
  }
  .store-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    margin-left: 20rpx;
    .store-name {
      margin-bottom: 20rpx;
    }
  }
  .store-phonenumber {
    width: 100rpx;
    height: 100rpx;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    .store-phonenumber-icon {
      width: 50rpx;
      height: 50rpx;
    }
    .store-phonenumber-text {
      font-size: 24rpx;
    }
  }
}

.image-list {
  width: 100%;
  image {
    margin-top: -5rpx;
  }
}
.purchase-record-container {
  width: 90%;
  margin: 20rpx auto 150rpx auto;
  border-radius: 32rpx;
  background-color: #e93d15;
  padding: 20rpx;
  .purchase-record-title {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    .purchase-record-icon {
      width: 50rpx;
      height: 50rpx;
      margin-right: 20rpx;
    }
    .purchase-record-text {
      font-size: 40rpx;
      color: #fff;
      font-weight: bold;
      margin-bottom: 20rpx;
    }
  }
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
      height: 100rpx;
      display: flex;
      align-items: center;
      .purchase-record-item-avatar {
        width: 100rpx;
        height: 100rpx;
        border-radius: 50%;
        overflow: hidden;
      }
      .purchase-record-item-info {
        flex: 1;
        font-size: 28rpx;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        .purchase-record-item-info-name {
          margin-bottom: 10rpx;
        }
        .purchase-record-item-info-time {
          font-size: 24rpx;
          color: #999;
        }
      }
      .purchase-record-item-price {
        font-size: 28rpx;
        color: #ff2f80;
      }
    }
  }
}

.activity-button {
  width: 100%;
  height: 120rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  bottom: 0;
  left: 0;
  background-color: #fff;
  padding-bottom: 20rpx;
  z-index: 10;
  .button {
    width: 90%;
    height: 80rpx;
    background-color: #f75a1e;
    border-radius: 40rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32rpx;
    color: #fff;
    font-weight: bold;
  }
}
</style>
