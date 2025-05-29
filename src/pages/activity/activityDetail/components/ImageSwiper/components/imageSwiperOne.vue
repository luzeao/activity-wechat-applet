<template>
  <swiper indicator-dots autoplay circular class="swiper" :style="{ height: getHeight }" @change="change">
    <swiper-item v-for="(item, index) in headerImage" :key="item.id">
      <image :src="item.src" mode="widthFix" @load="(e) => getswiperImgH(e, index)" v-if="item.type === 'image'" />
      <video
        :src="item.src"
        :autoplay="index === swiperCurrent"
        v-if="item.type === 'video'"
        object-fit="cover"
        loop
        muted
        :id="'myVideo' + index"
      ></video>
    </swiper-item>
  </swiper>
</template>

<script lang="ts" setup>
import { computed, ref, watch } from 'vue'

defineProps({
  activityId: {
    type: String,
    required: true,
  },
})
// 头图数据
const headerImage = ref([
  {
    src: 'https://globalimg.sucai999.com/preimg/DBC456/1000/DBC456/98/651f62e0e58b64f99655f24b117c956e.png',
    type: 'image',
    id: 1,
  },
  {
    src: 'http://gips2.baidu.com/it/u=3093819921,829322739&fm=3028&app=3028&f=JPEG&fmt=auto?w=1024&h=1024',
    type: 'image',
    id: 2,
  },
  {
    type: 'image',
    src: 'https://img3.doubanio.com/view/photo/l/public/p2494946035.webp',
    id: 4,
  },
])

const imgheights = ref<Array<{ index: number; height: string }>>([])
const swiperCurrent = ref<number>(0)
const videoList = ref<Array<{ index: number; video: any }>>([])

const change = (e: any) => {
  swiperCurrent.value = e.detail.current
  videoList.value.forEach((item) => {
    item.video.pause()
  })
}

watch(
  swiperCurrent,
  (newVal) => {
    if (newVal !== undefined && headerImage.value && headerImage.value.length > 0) {
      if (headerImage.value[newVal]?.type === 'video') {
        const video = videoList.value.find((item) => item.index === newVal)
        if (video && video.video) {
          video.video.play()
        }
      }
    }
  },
  { immediate: true, deep: true },
)

const getHeight = computed(() => {
  if (headerImage.value && headerImage.value.length > 0) {
    const currentIndex = swiperCurrent.value

    if (headerImage.value[currentIndex]?.type === 'video') {
      return '400rpx'
    }

    if (headerImage.value[currentIndex]?.type === 'image') {
      const height = imgheights.value.find((item) => item.index === currentIndex)?.height
      if (height) {
        return height
      }
    }
  }
  return '400rpx'
})

const getswiperImgH = (e: any, index: number) => {
  //获取当前屏幕的宽度
  const winWid = wx.getSystemInfoSync().windowWidth
  //图片高度
  const imgh = e.detail.height
  //图片宽度
  const imgw = e.detail.width
  //计算的高度值
  const swiperH = (winWid * imgh) / imgw + 'px'
  //把每一张图片的高度记录到数组里
  imgheights.value.push({ index, height: swiperH })
}
</script>

<style lang="scss" scoped>
.swiper {
  width: 100vw;
  swiper-item {
    width: 100%;
    video {
      width: 100%;
      height: 400rpx;
    }
  }
}
</style>
