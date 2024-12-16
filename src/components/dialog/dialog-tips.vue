<template>
  <uni-popup
    name="tipsPopup"
    class="dialog-box"
    ref="tipsPopup"
    :is-mask-click="false"
    @change="popupChange"
    :safe-area="false"
    mask-background-color="rgba(0,0,0,0.8)"
  >
    <view class="tips-box" @touchmove="onTouchmove">
      <view
        class="tips-content"
        :class="[`${tipType === '恭喜你' ? 'tips-content-success' : ''}`]"
        :style="
          tipType === '恭喜你'
            ? `background-image: url('${ossPath}/index/bg_tc@2x.png');`
            : `background-image: url('${ossPath}/index/bg_tc1@2x.png');`
        "
      >
        <view class="tips-text">
          <view class="tips-title">{{ currentData.title }}</view>
          <template v-if="!(tipType === '恭喜你' && typeData.status === 'HAVE_BUY')">
            <text v-for="(item, index) in currentData.text" :key="index">
              {{ item }}
            </text>
          </template>
        </view>
        <view class="tips-btn">
          <!-- <view v-if="currentData.btnText.cancelText" class="tips-btn-cancel" @click="setVisible()">{{
    currentData.btnText.cancelText }}</view> -->
          <view
            v-if="currentData.btnText.confirmText"
            class="tips-btn-confirm"
            :style="`background-image: url('${ossPath}/index/btn_wqck@2x.png');`"
            @click="confirmClick()"
            >{{ currentData.btnText.confirmText }}</view
          >
        </view>
      </view>
      <view
        v-if="currentData.closeShow"
        class="tips-close"
        :style="`background-image: url('${ossPath}/index/icon_close@2x.png');`"
        @click="setVisible()"
      ></view>
    </view>
  </uni-popup>
</template>

<script>
import { throttle } from 'lodash-es'
import { mapGetters } from 'vuex'
import tipDatas from '@/components/dialog/data/tipDatas'
import { stringify } from 'qs'

export default {
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    tipType: {
      type: String,
      default: 'tips',
    },
    typeData: {
      type: [Object, String],
      default: () => ({}),
    },
  },
  data() {
    return {
      ossPath: _SWF_CONFIG.ossPath,
    }
  },
  computed: {
    ...mapGetters(['isApp', 'isWebp', 'accountId', 'mobile', 'activityInfo']),
    currentData() {
      // this.typeData.code
      const data = tipDatas[this.tipType]
      const defaultData = {
        title: '',
        boxHeightIndex: 1,
        text: [],
        btnText: {},
      }
      if (data && typeof data === 'function') {
        return data(this.typeData, this.accountId)
      }
      return data || defaultData
    },
  },
  watch: {
    visible(val) {
      if (val) {
        this.$refs.tipsPopup.open('center')
      } else {
        this.$refs.tipsPopup.close()
      }
    },
  },
  methods: {
    popupChange(e) {
      if (!e.show) {
        this.$emit('update:visible', false)
      }
    },
    setVisible(show = false) {
      if (show) {
        this.$refs.tipsPopup.open('center')
      } else {
        this.$refs.tipsPopup.close()
      }
      this.$emit('update:visible', show)
    },
    onTouchmove(e) {
      e.stopPropagation()
      e.preventDefault()
    },
    jumpPageUrl(detailPage) {
      if (this.isApp) {
        // eslint-disable-next-line no-unused-expressions
        this.$geelyFn.jumpPage({
          detailPage,
        })
      } else {
        window.location.href = detailPage
      }
    },
    leaveFn() {
      const { longitude, latitude } = this.$route.query
      let token = uni.getStorageSync('accessToken')
      const url = `${_SWF_CONFIG.toLeavePostUrl}${
        token ? `&token=${token}&mobile=${this.mobile}&userId=${this.accountId}` : ''
      }&longitude=${longitude}&latitude=${latitude}`
      this.jumpPageUrl(url)
    },
    confirmClick: throttle(
      async function onConfirmClick() {
        // const token = uni.getStorageSync('accessToken')
        // console.log(this.tipType, this.typeData)
        switch (this.tipType) {
          case '恭喜你':
            this.$jumpPage({
              url: `/pages/prize/prize?${stringify({
                ...this.$route.query,
              })}`,
            })
            this.$emit('confirm')
            this.setVisible()
            break
          case '暂无试驾':
            this.leaveFn()
            this.$emit('confirm')
            this.setVisible()
            break
          case '已领取':
            this.setVisible()
            break
          case '已抢完':
          default:
            this.setVisible()
            break
        }
      },
      600,
      {
        leading: true,
        trailing: false,
      },
    ),
  },
}
</script>

<style lang="scss" scoped>
.tips {
  &-box {
    max-height: calc(100vh - 60rpx);
    margin-top: -20rpx;
    // overflow-x: hidden;
    // overflow-y: auto;
  }

  &-content {
    position: relative;
    width: 500rpx;
    height: 562rpx;
    font-family: zihunchuangzhonghei-Regular;
    font-weight: 400;
    font-size: 28rpx;
    color: #3f3f5d;
    line-height: 44rpx;
    text-align: center;
    background: no-repeat center/100%;

    &-success {
      width: 500rpx;
      height: 562rpx;
      background: no-repeat center/100%;

      .tips-text {
        margin-top: 4rpx;
        top: 330rpx;
        white-space: nowrap;

        .tips-title {
          margin-bottom: 4rpx;
        }
      }
    }
  }

  &-text {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    position: absolute;
    width: 70%;
    left: 50%;
    top: 312rpx;
    height: 110rpx;
    transform: translate(-48%, 0);
    font-family: zihunchuangzhonghei-Regular;

    > text {
      font-size: 20rpx;
      line-height: 29rpx;
      color: rgba(233, 206, 150, 0.6);
    }

    .tips-title {
      margin-bottom: 8rpx;
      font-size: 28rpx;
      font-weight: bold;
      line-height: 40rpx;
      background: linear-gradient(180deg, #e9ce96 0%, #ffffff 100%);
      /* 从左到右渐变 */
      -webkit-background-clip: text;
      /* Safari/Chrome支持该属性 */
      color: transparent;
      /* 将文本颜色设置为透明 */
    }
  }

  &-btn {
    position: absolute;
    left: 50%;
    bottom: 42rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 344rpx;
    height: 65rpx;
    transform: translate(-48%, 0);

    &-confirm {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 344rpx;
      height: 65rpx;
      padding: 0 0 10rpx;
      font-weight: bold;
      font-size: 24rpx;
      color: #604728;
      line-height: 28rpx;
      background: no-repeat center/100%;
    }
  }

  &-close {
    position: relative;
    display: block;
    width: 66rpx;
    height: 66rpx;
    margin: 28rpx auto 0;
    background: no-repeat top/100%;
    z-index: 2;
  }
}
</style>
