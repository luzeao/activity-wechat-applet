<!--
 转盘抽奖，v2,v3
 @Author: mosowe
 @Date:2023-08-15 09:20:32
-->
<template>
  <view
    class="rotary-table-component"
    :style="{
      width: radius * 2 + 'rpx',
      height: radius * 2 + 'rpx',
    }"
  >
    <view
      class="content-table"
      :style="'-webkit-transform:rotate(' + deg + 'deg) translateZ(0);transform:rotate(' + deg + 'deg) translateZ(0)'"
    >
      <!-- <sector :radius="height / 2"></sector> -->
      <sector
        v-for="(item, index) in displayList"
        :key="index"
        :radius="radius"
        :text="item.prizeName"
        :bgColor="item.bgColor"
        :color="item.color"
        :image="item.prizeCoverPicture"
        :size="item.size"
        :imageSize="item.imageSize"
        :angle="singleAngle"
        :index="index"
      ></sector>
    </view>
    <view class="turntable_pointer" @click="start">
      <image src="./begin-btn.png" class="icon"></image>
    </view>
  </view>
</template>

<script>
import sector from './sector.vue'
export default {
  name: '',
  components: { sector },
  props: {
    list: {
      type: Array,
      default: () => [],
    },
    radius: {
      type: Number,
      default: 300,
    },
    speed: {
      type: Number,
      default: 20,
    },
  },
  data() {
    return {
      deg: 0,
      isStart: false,
      timer: null,
      awardNumer: 0, // 中奖项，从1开始
      displayList: [], // 显示用的奖品列表，包含背景色
      highlightColor: 'rgba(246, 115, 48, 1)', // 高亮颜色
      defaultColors: 'rgba(253, 237, 221, 1)', // 默认颜色交替
    }
  },
  mounted() {
    this.initDisplayList()
  },
  computed: {
    singleAngle() {
      return Number((360 / this.displayList.length).toFixed(2))
    },
    endAddAngle() {
      return 360 - ((this.awardNumer - 1) * this.singleAngle + this.singleAngle / 2) // 中奖角度
    },
    // 计算当前指针指向的扇区索引
    currentSectorIndex() {
      // 归一化角度到0-360
      const normalizedDeg = ((this.deg % 360) + 360) % 360
      // 计算指针位置，转盘旋转时指针相对位置是相反的
      const pointerPosition = (360 - normalizedDeg) % 360
      // 根据指针位置计算当前指向的扇区
      const index = Math.floor(pointerPosition / this.singleAngle)
      return index
    },
  },
  watch: {
    list: {
      immediate: true,
      handler(newVal) {
        this.initDisplayList()
      },
    },
    deg() {
      // 当转盘角度变化时，更新高亮扇区
      this.updateHighlightSector(this.currentSectorIndex)
    },
  },
  methods: {
    // 初始化显示列表，添加背景色
    initDisplayList() {
      this.displayList = this.list.map((item, index) => {
        return {
          ...item,
          bgColor: this.defaultColors,
        }
      })
    },
    // 更新高亮扇区
    updateHighlightSector(highlightIndex) {
      this.displayList = this.displayList.map((item, index) => {
        return {
          ...item,
          bgColor: index === highlightIndex ? this.highlightColor : this.defaultColors,
        }
      })
    },
    // 点击中心按钮启动
    start() {
      this.$emit('start')
    },
    // 圆盘正式转起来
    begin() {
      if (this.isStart) return
      this.isStart = true
      this.turnRound()
    },
    turnRound() {
      let beginDeg = this.deg
      let beginSpeed = this.speed

      const rangeAngle = Math.floor(Math.random() * 4 + 1) * 360 // 随机旋转几圈再停止

      let cAngle
      beginDeg = 0
      let waitDeg = 0 // 等待接口返回前转的角度

      this.timer = setInterval(() => {
        if (!this.awardNumer) {
          beginDeg += beginSpeed
          waitDeg = beginDeg
        } else {
          if (waitDeg) {
            beginDeg = 0
            waitDeg = 0
          }
          if (beginDeg < rangeAngle) {
            beginDeg += beginSpeed
          } else {
            let a = (this.endAddAngle + rangeAngle - beginDeg) / beginSpeed
            cAngle = a > beginSpeed ? beginSpeed : a < 1 ? 1 : a
            beginDeg += cAngle

            if (beginDeg >= this.endAddAngle + rangeAngle) {
              beginDeg = this.endAddAngle + rangeAngle
              this.isStart = false
              clearInterval(this.timer)
              this.$emit('end')
            }
          }
        }

        this.deg = beginDeg
      }, 1000 / 60)
    },
    stop(number) {
      this.awardNumer = number
    },
  },
}
</script>

<style scoped lang="scss">
.rotary-table-component {
  border-radius: 50%;
  border: 1px solid #999;
  position: relative;
  overflow: hidden;
}
.content-table {
  width: 100%;
  height: 100%;
}
.turntable_pointer {
  position: absolute;
  width: 79rpx;
  height: 110rpx;
  top: 50%;
  left: 50%;
  transform: translateX(-50%) translateY(-50%);
  .icon {
    width: 100%;
    height: 100%;
  }
}
</style>
