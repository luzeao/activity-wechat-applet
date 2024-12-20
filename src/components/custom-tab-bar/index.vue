<template>
  <view>
    <!-- <view :style="'height: ' + height + 'px;'"></view> -->
    <view class="tabber" :style="'height:' + height + 'px'">
      <view
        v-for="(item, index) in list"
        :key="index"
        :style="'height:' + height + 'px'"
        class="tabber-item"
        :class="`${tabberStore.tabberIndex == index ? 'active' : ''}`"
        @click="tabbarChange(index)"
      >
        <template v-if="index == 0">
          <image
            v-show="tabberStore.tabberIndex != 0"
            class="icon"
            src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/tabs/icon_index.png"
          ></image>
          <image
            v-show="tabberStore.tabberIndex == 0"
            class="icon"
            src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/tabs/icon_index_ac.png"
          ></image>
        </template>
        <!-- <template v-if="index == 1">
          <image class="icon2" v-show="tabberStore.tabberIndex != 1" src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/tabs/icon_open.png"></image>
          <image class="icon2" v-show="tabberStore.tabberIndex == 1" src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/tabs/icon_open_ac.png"></image>
        </template> -->
        <template v-if="index == 2">
          <image
            v-show="tabberStore.tabberIndex != 2"
            class="icon"
            src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/tabs/icon_my.png"
          ></image>
          <image
            v-show="tabberStore.tabberIndex == 2"
            class="icon"
            src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/tabs/icon_my_ac.png"
          ></image>
        </template>
        <view v-show="[0, 2].includes(index)" class="tabber-item-text">{{ item.name }}</view>
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { useTabberStore } from '@/stores'

const tabberStore = useTabberStore()
// const props = defineProps()

const height = ref(-1)
const value4 = ref(0)
const list = ref([
  {
    path: 'pages/index/index',
    name: '首页',
  },
  {
    path: 'pages/index/open',
    name: '',
  },
  {
    path: 'pages/index/my',
    name: '我的',
  },
])
const tabbarChange = (e: number) => {
  // if (e == 2) {
  //   uni.scanCode({
  //     scanType: ['qrCode'],
  //     success(e) {
  //       uni.reLaunch({
  //         url: '/packageA/pages/index?q=' + encodeURIComponent(e.result),
  //       })
  //     },
  //   })
  // } else {
  // }
  uni.switchTab({
    url: '/' + list.value[e].path,
  })
  tabberStore.setTabberIndex(e)
}
onMounted(() => {
  const info = uni.getSystemInfoSync()
  const scale = 750 / info.windowWidth
  height.value = 156 / scale
  console.log(height.value, 4433)
})
defineExpose()
</script>
<style lang="scss">
.uni-tabbar {
  display: none;
}
.icon {
  width: 48rpx;
  height: 48rpx;
}

.icon2 {
  width: 112rpx;
  height: 112rpx;
}

.tabber {
  position: fixed;
  left: 0;
  bottom: 0;
  z-index: 99;
  width: 100%;
  height: 124rpx;
  padding-bottom: 2rpx;
  background: #fff;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  box-sizing: border-box;
  &-item {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    width: 250rpx;
    height: 124rpx;
    padding-bottom: 2rpx;
    box-sizing: border-box;
    &-text {
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 20rpx;
      color: #a9a8bb;
      line-height: 28rpx;
    }
    &.active {
      .tabber-item-text {
        color: #1ca2ff;
      }
    }
  }
}
</style>
