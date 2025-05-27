<template>
  <view class="activity-container" style="background-color: pink">
    <!-- 自定义头部 -->
    <navigationBar :background="''">
      <template>
        <Header />
      </template>
    </navigationBar>
    <!-- 弹幕区域 -->
    <view class="danmu-container">
      <DanmuBox :danmus="danmuList" :height="200" :speed="8" :rows="3" :maxVisible="20" />
    </view>
    <!-- 头图区域 -->
    <view class="header-image">
      <ImageSwiper :imageList="headerImage"></ImageSwiper>
    </view>
    <!-- 活动模块 -->
    <view class="title-module">
      <TitleModule :titleModule="titleModule" />
    </view>
    <!-- 活动标题区域 -->
    <view class="activity-title">
      <view class="activite-title-bgc">
        <Limage src="" />
      </view>
      <view class="activite-title-text"> 活动标题 </view>
    </view>
    <!-- 倒计时区域 -->
    <view class="countdown-container" v-if="!titleModule.show">
      距活动结束仅剩: <span class="num-card">{{ titleModule.time.day }}</span> 天
      <span class="num-card">{{ titleModule.time.hour }}</span> :
      <span class="num-card">{{ titleModule.time.minute }}</span> :
      <span class="num-card">{{ titleModule.time.second }}</span> :
      <span class="num-card">{{ titleModule.time.millisecond }}</span>
    </view>
    <!-- 围观区域 -->
    <view class="watch-container">
      <ActivityWatching :watchData="watchingData" />
    </view>
    <!-- 满团榜区域 -->
    <view class="full-group-container">
      <view class="full-group-title">
        <span>这些人已购买，快快参与吧~</span>
        <span class="full-group-title-more" @click="handleFullGroup">查看全部 ></span>
      </view>
      <view class="swiper-container">
        <TextSwiper :list="fullGroup" :multiple="3">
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
                <view class="swiper-item-name-view">{{
                  item.groupItem.map((item) => item.customerName).join('、')
                }}</view
                ><view class="swiper-item-name-text">满团啦!</view>
              </view>
            </view>
          </template>
        </TextSwiper>
      </view>
    </view>
    <!-- 商品区域 -->
    <view class="goods-container">
      <GroupGoodsList v-if="type == 'group'" :goodsList="goodsList" />
      <SignGoodsList v-if="type == 'sign'" :goodsList="signGoodsList" />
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
      <view
        class="purchase-record-swiper"
        :style="{ height: purchaseRecord.length > 5 ? '561rpx' : purchaseRecord.length * 80 + 'rpx' }"
      >
        <TextSwiper :list="purchaseRecord" :multiple="purchaseRecord.length >= 5 ? 5 : purchaseRecord.length">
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
import { onMounted, onUnmounted, ref } from 'vue'
import DanmuBox from './components/DanmuBox/DanmuBox.vue'
import ActivityWatching from './components/ActivityWatching/index.vue'
import TextSwiper from './components/text-swiper/index.vue'
import GroupGoodsList from './components/GroupGoodsList/index.vue'
import SignGoodsList from './components/SignGoodsList/index.vue'
import ImageSwiper from './components/ImageSwiper/index.vue'
import BlindBox from './components/prizeBox/blind-box.vue'
import GoldenEggs from './components/prizeBox/golden-eggs.vue'
import TurnCard from './components/prizeBox/turn-card.vue'
import PlayGame from './components/prizeBox/play-game.vue'
import CapsuleToys from './components/prizeBox/capsule-toys.vue'
import RotaryTable from './components/prizeBox/rotary-table.vue'
import Header from './components/header/index.vue'
import TitleModule from './components/titleModule/index.vue'

const timeTimer = ref<any>(null) // 倒计时定时器
// 抽奖点击flag
const clickFlag = ref(false)
// 商品类型
const type = ref('group')
// 定义弹幕数据
const danmuList = ref([
  { text: '这个活动太棒了！', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '已经报名参加了，超期待', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '这个活动值得推荐给朋友', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '价格很实惠，体验非常好', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '组织得很专业，点赞', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
  { text: '老师讲得很好，收获满满', avatar: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg' },
])

// 活动标题模板数据
const titleModule = ref({
  time: { day: 1, hour: 2, minute: 30, second: 20, millisecond: 10, show: false },
  show: true,
  isEnd: false,
  price: 1000,
  originalPrice: 888,
  background: '',
  title: '123',
})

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
    showOriginalPrice: true,
    maxNum: 3,
    buttonText: '立即拼团',
    showOpenGroupList: true,
    openGroupNum: 3,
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
    stairsInfo: [],
    buttonText: '立即拼团',
    showOpenGroupList: true,
    openGroupNum: 2,
  },
  {
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    title: '300抢价值1000元课程啊实打实的阿斯顿阿三打算大圣代阿斯顿',
    showStairsInfo: false,
    price: 100,
    originalPrice: 1000,
    showOriginalPrice: true,
    maxNum: 3,
    buttonText: '立即拼团',
    showOpenGroupList: false,
    stairsInfo: [
      {
        num: 1,
        price: 100,
        remark: '',
      },
      {
        num: 2,
        price: 90,
        remark: '',
      },
      {
        num: 3,
        price: 80,
        remark: '',
      },
    ],
  },
])

const signGoodsList = ref([
  {
    title: '300抢价值1000元课程啊实打实的阿斯顿阿三打算大圣代阿斯顿',
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    price: 100,
    originalPrice: 1000,
    showOriginalPrice: true,
    buttonText: '立即购买',
    detail: false,
  },
  {
    title: '300抢价值1000元课程啊实打实的阿斯顿阿三打算大圣代阿斯顿',
    image: 'https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg',
    price: 100,
    originalPrice: 1000,
    showOriginalPrice: false,
    buttonText: '立即购买',
    detail: true,
  },
])

// 抽奖数据
const prizeData = ref({
  showPrize: true,
  type: 'capsuleToys',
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
  console.log('查看开团记录')
}

onMounted(() => {
  if (!titleModule.value.show) {
    timeTimer.value = setInterval(() => {
      titleModule.value.time.millisecond--
      if (titleModule.value.time.millisecond < 0) {
        titleModule.value.time.second--
        titleModule.value.time.millisecond = 9
      }
      if (titleModule.value.time.second < 0) {
        titleModule.value.time.minute--
        titleModule.value.time.second = 59
      }
      if (titleModule.value.time.minute < 0) {
        titleModule.value.time.hour--
        titleModule.value.time.minute = 59
      }
      if (titleModule.value.time.hour < 0) {
        titleModule.value.time.day--
        titleModule.value.time.hour = 23
      }
      if (
        titleModule.value.time.day <= 0 &&
        titleModule.value.time.hour <= 0 &&
        titleModule.value.time.minute <= 0 &&
        titleModule.value.time.second <= 0 &&
        titleModule.value.time.millisecond <= 0
      ) {
        titleModule.value.show = false
      }
    }, 100)
  }
})

onUnmounted(() => {
  clearInterval(timeTimer.value)
  timeTimer.value = null
})
</script>

<style lang="scss">
.activity-container {
  width: 100%;
  height: 100%;
  overflow: auto;
  position: relative;
  padding-top: env(safe-area-inset-top);
}
.header {
  width: 100%;
  height: 88rpx;
  position: sticky;
  top: 0;
  left: 0;
  background-color: red;
  z-index: 10;
}

.danmu-container {
  width: 100%;
  height: 200rpx;
  position: absolute;
  top: 88rpx;
  left: 0;
  z-index: 10;
}
.header-image {
  width: 100%;
}
.title-module {
  width: 100%;
  height: 128rpx;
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
  height: 387rpx;
}

.full-group-container {
  width: 95%;
  padding: 24rpx;
  height: 300rpx;
  background-color: #fff;
  margin: 0 auto;
  border-radius: 10rpx;
  display: flex;
  flex-direction: column;
  margin-top: 20rpx;
  box-sizing: border-box;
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
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      &:last-child {
        margin-bottom: 0;
      }

      .swiper-item-avatar {
        width: 44rpx;
        height: 44rpx;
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
          color: #ff5858;
          flex-shrink: 0;
        }
        .swiper-item-name-view {
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    }
  }
}
.goods-container {
  width: 95%;
  margin: 20rpx auto;
}
.prize-container {
  width: 100%;
}
.store-info-container {
  width: 95%;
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
  width: 95%;
  margin: 20rpx auto 150rpx auto;
  border-radius: 32rpx;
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
      height: 80rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .purchase-record-item-avatar {
        width: 80rpx;
        height: 80rpx;
        border-radius: 50%;
        overflow: hidden;
        margin-right: 24rpx;
      }
      .purchase-record-item-info {
        flex: 1;
        font-size: 28rpx;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        .purchase-record-item-info-name {
          margin-bottom: 7rpx;
        }
        .purchase-record-item-info-time {
          color: #999;
        }
      }
      .purchase-record-item-price {
        font-size: 30rpx;
        color: #8041e6;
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
    background: #8041e6;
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
