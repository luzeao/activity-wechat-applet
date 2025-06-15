<template>
  <swiper
    indicator-dots
    autoplay
    circular
    class="swiper"
    :style="{ height: getHeight }"
    @change="change"
    v-if="isNotEmpty(headerImage)"
  >
    <swiper-item v-for="(item, index) in headerImage" :key="item.id">
      <image
        :src="item.bannerFileUrl"
        mode="widthFix"
        @load="(e) => getswiperImgH(e, index)"
        v-if="item.bannerTypeCode == 1"
      />
      <video
        :src="item.bannerFileUrl"
        :autoplay="index === swiperCurrent"
        v-if="item.bannerTypeCode === 2"
        object-fit="cover"
        loop
        muted
        :id="'myVideo' + index"
      ></video>
    </swiper-item>
  </swiper>
</template>

<script lang="ts" setup>
import { getActivityBannerRecordAPI } from '@/https/activity'
import { isNotEmpty } from '@/utils/common'
import { computed, ref, watch } from 'vue'

const props = defineProps({
  activityId: {
    type: String,
    required: true,
  },
})
// 头图数据
const headerImage = ref()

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
      console.log(height, 123)

      if (height) {
        return height
      }
    }
  }
  return '400rpx'
})

watch(
  () => getHeight,
  (newVal) => {
    if (newVal) {
      console.log(newVal)
    }
  },
  { immediate: true, deep: true },
)

const getHeaderImage = async () => {
  const { items } = await getActivityBannerRecordAPI(props.activityId)
  headerImage.value = items
}

watch(
  () => props.activityId,
  (newVal) => {
    if (newVal) getHeaderImage()
  },
  { immediate: true, deep: true },
)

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
  margin-bottom: 20rpx;
  swiper-item {
    width: 100%;
    video {
      width: 100%;
      height: 400rpx;
    }
  }
}
</style>
