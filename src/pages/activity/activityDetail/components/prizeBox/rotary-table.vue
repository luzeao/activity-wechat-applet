<template>
  <view class="prize-content">
    <image src="https://qiezi-yk-test.oss-cn-shanghai.aliyuncs.com/project/customer-wechat-applet/activity/rotary-table/rotary-table-bg.png" class="back" />
    <!-- 规则轮播 -->
    <view class="prize-rule-swiper-box">
      <TextSwiper :list="prizeData.prizeInfo" jc="center">
        <template #item="{ item: prize }">
          <view class="prize-text">{{ prize }}</view>
        </template>
      </TextSwiper>
    </view>
    <view class="prize-winning-record-box">
      <view class="prize-winning-record-icon">
        <Limage src="https://oss.qieziyk.com/project/customer-wechat-applet/index/pt.svg"></Limage>
      </view>
      <PrizeWinningRecord style="height: 100%" :winningRecord="prizeData.winningRecord" />
    </view>
    <!-- 抽奖区域 -->
    <view class="prize-content-box">
      <mosowe-rotary-table-compatible
        ref="rotaryTableRef"
        :list="prizeData.prizeRecord"
        :radius="238"
        @start="start"
        @end="end"
        :speed="speed"
      ></mosowe-rotary-table-compatible>
    </view>
    <view class="winning-record-title">- 中奖名单 -</view>
    <!-- 中奖记录 -->
    <view class="winning-record">
      <TextSwiper :list="prizeData.winningRecord" :multiple="3">
        <template #item="{ item: prizeinfo }">
          <view class="prize-winning-record-text">
            <view class="avatar">
              <image :src="prizeinfo.customerAvatar" />
            </view>
            <view class="info">
              <view class="customer-name">{{ prizeinfo.customerName }}</view>
              <view class="prize-info">{{ prizeinfo.prizeName }}</view>
            </view>
          </view>
        </template>
      </TextSwiper>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref, onMounted, watch } from 'vue'
import TextSwiper from '../text-swiper/index.vue'
import PrizeWinningRecord from './components/prize-winning-record/index.vue'
import mosoweRotaryTableCompatible from './components/mosowe-rotary-table-compatible/mosowe-rotary-table-compatible.vue'

const props = defineProps<{
  clickFlag: boolean
}>()

// 抽奖数据
const prizeData = ref({
  showPrize: true,
  type: 'BlindBox',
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
  ],
  prizeInfo: ['下单可抽奖1次', '满团团长可抽奖1次', '满团团员可抽奖1次', '成长团团长可抽奖一次'],
})

// 调用父组件事件
const emit = defineEmits(['handlerPrize', 'update:clickFlag'])
const rotaryTableRef = ref<any>(null)
const speed = ref(999999999)
const isPrize = ref(false)

const start = () => {
  if (isPrize.value) return
  isPrize.value = true
  rotaryTableRef.value?.begin() // 开始转
  setTimeout(() => {
    emit('update:clickFlag', true)
    emit('handlerPrize', false)
  }, 2000)
}

watch(
  () => props.clickFlag,
  (newVal) => {
    if (!newVal) {
      isPrize.value = false
      rotaryTableRef.value?.stop(2)
    }
  },
)

// 转盘停止转动
const end = () => {}

onMounted(() => {
  rotaryTableRef.value?.begin()
  rotaryTableRef.value?.stop(1)
  speed.value = 30
})
</script>

<style lang="scss" scoped>
.prize-content {
  width: 100vw;
  height: 1624rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  margin-bottom:26rpx;
  .back {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 0;
  }

  .prize-content-box {
    width: 480rpx;
    height: 480rpx;
    border-radius: 50%;
    position: absolute;
    top: 323rpx;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1;
  }

  .prize-rule-swiper-box {
    width: 100%;
    height: 55rpx;
    position: absolute;
    top: calc(476rpx + 323rpx + 79rpx);
    left: 0;
    z-index: 1;
    .prize-text {
      font-size: 38rpx;
      color: rgba(243, 252, 255, 1);
      font-weight: bolder;
    }
  }

  .prize-winning-record-box {
    width: 630rpx;
    height: 65rpx;
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: calc(476rpx + 323rpx + 79rpx + 51rpx + 55rpx);
    z-index: 1;
    background-color: rgba($color: #000000, $alpha: 0.1);
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding: 0 54rpx;
    border-radius: 16rpx;
    &::after {
      content: '';
      width: 10rpx;
      height: 10rpx;
      border-radius: 50%;
      background-color: rgba(255, 219, 127, 1);
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      right: 20rpx;
    }
    &::before {
      content: '';
      width: 10rpx;
      height: 10rpx;
      border-radius: 50%;
      background-color: rgba(255, 219, 127, 1);
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      left: 20rpx;
    }
    .prize-winning-record-icon {
      width: 40rpx;
      height: 40rpx;
      border-radius: 50%;
      margin-right: 20rpx;
      flex-shrink: 0;
    }
  }
  .winning-record-title {
    height: 58rpx;
    position: absolute;
    z-index: 1;
    top: calc(476rpx + 323rpx + 79rpx + 54rpx + 55rpx + 65rpx + 44rpx);
    left: 50%;
    transform: translateX(-50%);
    color: #fff;
    font-size: 40rpx;
  }
  .winning-record {
    width: 620rpx;
    height: 410rpx;
    position: absolute;
    z-index: 1;
    top: calc(476rpx + 323rpx + 79rpx + 54rpx + 55rpx + 65rpx + 44rpx + 58rpx + 24rpx);
    left: 50%;
    transform: translateX(-50%);
    .prize-winning-record-text {
      width: 620rpx;
      height: 120rpx;
      font-size: 24rpx;
      color: rgba(6, 134, 250, 1);
      display: flex;
      align-items: center;
      background-color: rgba(245, 248, 253, 1);
      padding: 20rpx;
      border-radius: 8rpx;
      .avatar {
        width: 80rpx;
        height: 80rpx;
        border-radius: 50%;
        overflow: hidden;
        margin-right: 12rpx;
        flex-shrink: 0;
        image {
          width: 100%;
          height: 100%;
        }
      }
      .info {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        overflow: hidden;
        .customer-name {
          color: rgba(6, 134, 250, 1);
          font-size: 30rpx;
          line-height: 42rpx;
          font-weight: bold;
        }
        .prize-info {
          color: rgba(6, 134, 250, 1);
          font-size: 24rpx;
          line-height: 35rpx;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    }
  }
}
@keyframes rotate {
  0% {
    transform: rotate(0deg);
    transform-origin: 50% 72rpx;
  }
  100% {
    transform: rotate(360deg);
    transform-origin: 50% 72rpx;
  }
}
</style>
