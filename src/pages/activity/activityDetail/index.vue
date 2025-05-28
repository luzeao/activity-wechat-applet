<template>
  <view class="activity-container" style="background-color: pink">
    <navigationBar :background="''">
      <template>
        <Header :activityModule="activityModule" />
      </template>
    </navigationBar>
    <!-- 弹幕区域 -->
    <DanmuBox :activityModule="activityModule" />
    <!-- 头图区域 -->
    <ImageSwiper :activityModule="activityModule" />
    <!-- 活动标题模块 -->
    <TitleModule :activityModule="activityModule" />
    <!-- 活动标题区域 -->
    <ActivityTitle :activityModule="activityModule" />
    <!-- 倒计时区域 -->
    <CountDown :activityModule="activityModule" />
    <!-- 围观区域 -->
    <ActivityWatching :activityModule="activityModule" />
    <!-- 满团榜区域 -->
    <FullGroup :activityModule="activityModule" />
    <!-- 商品区域 -->
    <GoodsList :activityModule="activityModule" />
    <!-- 抽奖区域 -->
    <Prize :activityModule="activityModule" />
    <!-- 门店信息区域 -->
    <StoreInfo :activityModule="activityModule" />
    <!-- 活动详情图片区域 -->
    <ActivityDetail :activityModule="activityModule" />
    <!-- 购买记录区域 -->
    <PurchaseRecord :activityModule="activityModule" />
    <!-- 底部按钮 -->
    <ActivityButton :activityModule="activityModule" />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Header from './components/header/index.vue'
import DanmuBox from './components/DanmuBox/index.vue'
import ImageSwiper from './components/ImageSwiper/index.vue'
import TitleModule from './components/titleModule/index.vue'
import CountDown from './components/countDown/index.vue'
import ActivityWatching from './components/ActivityWatching/index.vue'
import FullGroup from './components/fullGroup/index.vue'
import GoodsList from './components/goodsList/index.vue'
import StoreInfo from './components/storeInfo/index.vue'
import PurchaseRecord from './components/purchaseRecord/index.vue'
import ActivityTitle from './components/activityTitle/index.vue'
import Prize from './components/prizeBox/index.vue'
import ActivityDetail from './components/activityDetail/index.vue'

// 主配置数据
const activityModule = ref({
  activityId: '123',
  showHeader: true,
  headerModule: 'headerModuleOne',
  showDanmu: true,
  danmuModule: 'danmuModuleOne',
  showImageSwiper: true,
  imageSwiperModule: 'imageSwiperModuleOne',
  showTitle: true,
  titleModule: 'titleModuleOne',
  backgroundId: 'titleBackgroundId',
  showActivityTitle: true,
  activityTitleModule: 'activityTitleModuleOne',
  showCountdown: true,
  countdownModule: 'countdownModuleOne',
  showWatch: true,
  watchModule: 'watchModuleOne',
  showFullGroup: true,
  fullGroupModule: 'fullGroupModuleOne',
  showGoods: true,
  goodsType: 'sign',
  goodsModule: 'goodsModuleOne',
  showPrize: true,
  prizeModule: 'BlindBox',
  showStoreInfo: true,
  storeInfoModule: 'storeInfoModuleOne',
  showImageList: true,
  imageListModule: 'imageListModuleOne',
  showPurchaseRecord: true,
  purchaseRecordModule: 'purchaseRecordModuleOne',
  showActivityButton: true,
  activityButtonModule: 'activityButtonModuleOne',
  showActivityDetail: true,
  activityDetailModule: 'activityDetailModuleOne',
})
</script>

<style lang="scss">
.activity-container {
  width: 100%;
  height: 100%;
  overflow: auto;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
