<template>
  <view class="realname-container">
    <view class="content">
      <!-- 提示板块 -->
      <view class="notice">
        <image class="notice-icon" :src="localImageUrl('icons/notice-icon.png')" />
        <view class="notice-text">信息仅用于达人提现实名认证，茄子有课保障您的信息安全</view>
      </view>

      <!-- 上传板块 -->
      <view
        class="upload-box"
        @click="uploadimage(1)"
        :style="{ border: portraitMask ? '1px solid rgba(227, 26, 54, 1)' : 'none' }"
      >
        <view class="label">
          <view class="label-title">人像面</view>
          <view class="label-tips">上传您身份证头像面</view>
        </view>
        <view class="image-box">
          <image :src="localImageUrl('expert/portrait.png')" />
          <view class="mask" v-if="portraitMask">
            <view class="mask-icon"></view>
            <view class="mask-text">无法识别请重新上传</view>
          </view>
        </view>
      </view>
      <view
        class="upload-box"
        @click="uploadimage(2)"
        :style="{ border: emblemMask ? '1px solid rgba(227, 26, 54, 1)' : 'none' }"
      >
        <view class="label">
          <view class="label-title">国徽面</view>
          <view class="label-tips">上传您身份证国徽面</view>
        </view>
        <view class="image-box">
          <image :src="localImageUrl('expert/emblem.png')" />
          <view class="mask" v-if="emblemMask">
            <view class="mask-icon"></view>
            <view class="mask-text">无法识别请重新上传</view>
          </view>
        </view>
      </view>

      <!-- 拍摄示例 -->
      <view class="title">拍摄示例</view>
      <view class="example-box">
        <view class="example-item" v-for="item in exampleList" :key="item.label">
          <view class="example-image">
            <image :src="item.img" />
            <view class="example-icon">
              <image
                :src="
                  item.icon === 'success'
                    ? localImageUrl('expert/idcard-success-icon.png')
                    : localImageUrl('expert/idcard-error-icon.png')
                "
              />
            </view>
          </view>
          <view class="example-label">{{ item.label }}</view>
        </view>
      </view>
    </view>
    <!-- 确认身份信息 -->
    <view class="confirm-identity">
      <view class="title">请确认身份信息</view>
      <view class="info">
        <view class="info-label">姓名</view>
        <view class="info-value"><input v-model="idInfo.name" placeholder="请输入姓名" /></view>
      </view>
      <view class="info">
        <view class="info-label">身份证号</view>
        <view class="info-value"> <input v-model="idInfo.idCard" placeholder="请输入身份证号" /> </view>
      </view>
      <view class="info">
        <view class="info-label">有效期</view>
        <view class="info-value validity-box">
          <picker mode="date" :value="idInfo.startDate" @change="(e: any) => bindDateChange(1, e)">
            <view :style="{ color: idInfo.startDate ? '#13111A' : '#808080' }">
              {{ idInfo.startDate || '请选择开始时间' }}
            </view>
          </picker>
          <text style="margin: 0 10rpx">至</text>
          <picker mode="date" :value="idInfo.endDate" @change="(e: any) => bindDateChange(2, e)">
            <view :style="{ color: idInfo.endDate ? '#13111A' : '#808080' }">
              {{ idInfo.endDate || '请选择结束时间' }}
            </view>
          </picker>
        </view>
      </view>
      <view class="checkbox-content" @click="checkobxState = !checkobxState">
        <view class="checkbox" v-if="!checkobxState" />
        <view class="checkbox enable" v-else>
          <icon size="10" type="success_no_circle" color="#ffffff" />
        </view>
        <view>我已同意<text style="color: rgba(128, 65, 230, 1)" @click.stop="goPage">茄子有课认证协议</text></view>
      </view>
      <view class="confirm-btn" @click="confirm"> 提交认证 </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { useUploadFile } from '@/core/hooks/useUploadFile'
import { ProjectFileDirectoryEnums } from '@/types/enums.d'
import { isEmpty, localImageUrl } from '@/utils/common'
import { reactive, ref } from 'vue'

// 示例列表
const exampleList = ref([
  { label: '标准', icon: 'success', img: localImageUrl('expert/idcard-success.png') },
  { label: '边框缺失', icon: 'error', img: localImageUrl('expert/idcard-error1.png') },
  { label: '照片模糊', icon: 'error', img: localImageUrl('expert/idcard-error2.png') },
  { label: '闪光强烈', icon: 'error', img: localImageUrl('expert/idcard-error3.png') },
])
// 认证协议选择框
const checkobxState = ref<boolean>(false)
// 人像面以及国徽面图片地址
const idCardImage = reactive({
  portrait: '',
  emblem: '',
})
// 识别失败的遮罩状态
const portraitMask = ref(false)
const emblemMask = ref(false)
// 身份信息
const idInfo = reactive({
  name: '',
  idCard: '',
  startDate: '',
  endDate: '',
})

/**
 * 时间改变回调
 * @type 1:开始时间 2:结束时间
 */
const bindDateChange = (type: number, event: any) => {
  if (type === 1) {
    idInfo.startDate = event.detail.value
  }
  if (type === 2) {
    idInfo.endDate = event.detail.value
  }
}

/**
 * 提交认证回调
 */
const confirm = async () => {
  const reg = /^(?:\d{6})(?:19|20)?\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])\d{3}(?:\d|X|x)$/
  if (isEmpty(idCardImage.portrait)) {
    return uni.showToast({ title: '请上传身份证人像面', icon: 'none' })
  }
  if (isEmpty(idCardImage.emblem)) {
    return uni.showToast({ title: '请上传身份证国徽面', icon: 'none' })
  }
  if (isEmpty(idInfo.name) || isEmpty(idInfo.idCard) || isEmpty(idInfo.startDate) || isEmpty(idInfo.endDate)) {
    return uni.showToast({ title: '请填写正确信息后再次提交认证', icon: 'none' })
  }
  if (!reg.test(idInfo.idCard)) {
    return uni.showToast({ title: '请填写正确的身份证号码', icon: 'none' })
  }
  if (!checkobxState.value) {
    return uni.showToast({ title: '请阅读并同意认证协议后再次提交', icon: 'none' })
  }
}

const { uploadImg } = useUploadFile(ProjectFileDirectoryEnums.MpCustomerAvatar)
/**
 * 提交认证回调
 * @type 1:人像面 2:国徽面
 */
const uploadimage = async (type: number) => {
  // TODO:不确定调用哪一个接口
  const res = await uploadImg()
  console.log(res)
}

/**
 * 跳转到协议页面
 */
const goPage = () => {}
</script>

<style lang="scss" scoped>
.realname-container {
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background-color: rgb(255, 255, 255);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  .title {
    font-size: 32rpx;
    font-weight: bold;
    line-height: 45rpx;
  }
  .content {
    padding: 20rpx;
    .notice {
      width: 100%;
      height: 50rpx;
      display: flex;
      align-items: center;
      margin-bottom: 16rpx;
      background-color: #fff3e6;
      border-radius: 12rpx;
      .notice-icon {
        width: 24rpx;
        height: 24rpx;
        margin-right: 16rpx;
        margin-left: 16rpx;
      }
      .notice-text {
        line-height: 50rpx;
        font-size: 24rpx;
        color: #e48304;
      }
    }
    .upload-box {
      width: 100%;
      height: 266rpx;
      background-color: rgba(248, 247, 250, 1);
      border-radius: 20rpx;
      margin-bottom: 20rpx;
      display: flex;
      justify-content: space-between;
      padding: 20rpx;
      .label {
        margin-top: 40rpx;
        .label-title {
          font-size: 40rpx;
          font-weight: blod;
          line-height: 56rpx;
          color: rgba(77, 73, 83, 1);
        }
        .label-tips {
          font-size: 24rpx;
          line-height: 33rpx;
          color: rgba(77, 73, 83, 1);
        }
      }
      .image-box {
        width: 360rpx;
        height: 226rpx;
        background-color: rgba(242, 235, 253, 1);
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        image {
          width: 312rpx;
          height: 198rpx;
          display: block;
        }
        .mask {
          width: 100%;
          height: 100%;
          position: absolute;
          left: 0;
          top: 0;
          z-index: 1;
          background-color: rgba(248, 247, 250, 0.7);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          .mask-icon {
            width: 60rpx;
            height: 60rpx;
            border-radius: 50%;
            overflow: hidden;
            background-color: red;
            image {
              width: 100%;
              height: 100%;
            }
          }
          .mask-text {
            font-size: 28rpx;
            line-height: 40rpx;
            margin-top: 20rpx;
            color: rgba(255, 88, 88, 1);
          }
        }
      }
    }
    .example-box {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 10rpx;
      margin-top: 20rpx;
      .example-item {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        .example-image {
          width: 170rpx;
          height: 120rpx;
          position: relative;
          image {
            width: 100%;
            height: 100%;
            display: block;
          }
          .example-icon {
            width: 40rpx;
            height: 40rpx;
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            bottom: -20rpx;
            image {
              width: 100%;
              height: 100%;
            }
          }
        }
        .example-label {
          margin-top: 30rpx;
          font-size: 28rpx;
          color: rgba(153, 153, 153, 1);
        }
      }
    }
  }
  .confirm-identity {
    width: 100%;
    height: 510rpx;
    border-radius: 20rpx 20rpx 0 0;
    padding: 20rpx;
    .info {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      margin-top: 20rpx;
      .info-label {
        font-size: 28rpx;
        width: 20%;
        flex-shrink: 0;
        line-height: 40rpx;
      }
      .info-value {
        flex: 1;
        font-size: 28rpx;
        line-height: 40rpx;
        background-color: rgba(248, 247, 250, 1);
        padding-left: 20rpx;
        border-radius: 8rpx;
      }
      .validity-box {
        display: flex;
        align-items: center;
        input {
          max-width: 150rpx;
        }
      }
    }
    .checkbox-content {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      margin-top: 47rpx;
      .checkbox {
        width: 24rpx;
        height: 24rpx;
        border-radius: 5rpx;
        border: 1rpx solid #999999;
        margin-right: 10rpx;
        &.enable {
          background-color: rgba(128, 65, 230, 1);
          display: flex;
          align-items: center;
          justify-content: center;
        }
      }
    }
    .confirm-btn {
      width: 100%;
      height: 80rpx;
      border-radius: 44rpx;
      margin-top: 24rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      font-size: 32rpx;
      background-color: rgba(128, 65, 230, 1);
    }
  }
}
</style>
