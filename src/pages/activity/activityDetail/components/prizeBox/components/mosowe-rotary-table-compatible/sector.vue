<!--
 扇形绘制
 @Author: mosowe
 @Date:2023-08-15 09:28:42
-->
<template>
  <view
    class="sector-componnet"
    :style="{
      '--point-x': threePoint[0],
      '--point-y': threePoint[1],
      '--index-rotate': index * angle + 'deg',
      '--bg-color': bgColor,
      '--color': color,
      '--size': size,
      '--text-angle': angle / 2 - 45 + 'deg',
      '--text-origin': radius + 'rpx',
      '--text-translate-x-y': translateXY,
      '--radius': -radius + 'rpx',
      '--text-position': -(radius / 6) * 5 + 'rpx',
      '--image-size': imageSize || '30rpx',
    }"
  >
    <view class="text-wrap">
      <view
        class="text"
        :class="{
          hasImage: image && text,
          justImage: image && !text,
          highlighted: bgColor === 'rgba(246, 115, 48, 1)',
        }"
      >
        <image v-if="image" :src="image" class="image"></image>
        <text class="title" v-if="text">
          {{ text }}
        </text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    text: {
      // 文本内容
      type: String,
      default: '测试',
    },
    angle: {
      // 角度
      type: Number,
      default: 45,
    },
    index: {
      // 索引值
      type: Number,
      default: 0,
    },
    bgColor: {
      // 背景色
      type: String,
      default: 'rgba(253, 237, 221, 1)',
    },
    color: {
      // 文字颜色
      type: String,
      default: 'rgba(238, 53, 86, 1)',
    },
    size: {
      //字号大小
      type: String,
      default: '22rpx',
    },
    radius: {
      // 半径
      type: Number,
      default: 300,
    },
    image: {
      // 图片路径
      type: String,
      default: '',
    },
    imageSize: {
      // 图片尺寸
      type: String,
      default: '60rpx',
    },
  },
  computed: {
    threePoint() {
      if (this.angle < 0 || this.angle > 180) {
        console.error('弧度值取值范围为0~180之间，当前值：' + this.angle)
        return [0, 0]
      }
      const a = (this.angle <= 90 ? this.angle : 180 - this.angle) * (Math.PI / 180) // 弧度转角度
      const r = this.radius
      let x = '0%'
      let y = '0%'
      if (this.angle > 90) {
        y = '0%'
        x = (((r + r * Math.cos(a)) / 2 / r) * 100).toFixed(2) + '%'
      } else if (this.angle === 90) {
        x = '50%'
        y = '0%'
      } else {
        y = (((r - r * Math.sin(a)) / 2 / r) * 100).toFixed(2) + '%'
        x = (((r - r * Math.cos(a)) / 2 / r) * 100).toFixed(2) + '%'
      }
      return [x, y]
    },
    translateXY() {
      return (Math.sqrt(this.radius * this.radius * 2) - this.radius - 30 + 10).toFixed(0) + 'rpx'
    },
    // 计算适合扇形的文本旋转角度
    textRotation() {
      // 每个扇形的中心角度相对于12点钟方向
      const centerAngle = this.index * this.angle + this.angle / 2
      // 将角度转换为文本需要旋转的角度，使文本始终水平显示
      return `rotate(${-centerAngle}deg)`
    },
  },
}
</script>

<style lang="scss" scoped>
.sector-componnet {
  width: 100%;
  height: 100%;
  background-color: var(--bg-color);
  border-radius: 50%;
  position: absolute;
  left: 0;
  top: 0;
  clip-path: polygon(0 0, 0 50%, 50% 50%, var(--point-x) var(--point-y));
  transform: rotate(calc(var(--index-rotate) + 90deg));
  .text-wrap {
    transform-origin: var(--text-origin) var(--text-origin);
    transform: rotate(var(--text-angle)) translateX(var(--text-translate-x-y)) translateY(var(--text-translate-x-y));
  }
  .text {
    writing-mode: horizontal-tb;
    font-size: var(--size);
    color: var(--color);
    transform: rotate(-45deg);
    text-align: center;
    width: 120rpx;
    /* #ifdef MP-WEIXIN */
    transform: rotate(-45deg);
    /* #endif */
    &.justImage {
      transform: rotate(-45deg);
    }
    &.hasImage {
      transform: rotate(-45deg);
      /* #ifdef MP-WEIXIN */
      transform: rotate(-45deg);
      /* #endif */
    }
    .title {
      display: block;
      margin-top: 10rpx;
      width: 100%;
      word-wrap: break-word;
      word-break: break-all;
      overflow-wrap: break-word;
      line-height: 1.2;
      max-height: 60rpx;
      overflow: hidden;
    }
    .image {
      display: inline-block;
      width: var(--image-size);
      height: var(--image-size);
      vertical-align: middle;
    }
  }
}
</style>
