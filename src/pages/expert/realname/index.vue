<template>
  <navigationBar :background="'#fff'">
    <template>
      <view class="custom-navigation-bar">
        <image
          class="left_icon_back"
          mode="widthFix"
          :src="localImageUrl('images/back-icon-black.png')"
          @click="prevPage"
        ></image>
        <view class="title"> 实名认证 </view>
      </view>
    </template>
  </navigationBar>
  <view class="realname-container" v-if="!successfull">
    <view class="content-box">
      <view class="content">
        <!-- 提示板块 -->
        <view class="notice">
          <image class="notice-icon" :src="localImageUrl('icons/safe-icon.png')" />
          <view class="notice-text">信息仅用于达人提现实名认证，茄子有课保障您的信息安全</view>
        </view>

        <!-- 上传板块 -->
        <view
          class="upload-box"
          @click="uploadimage(1)"
          :style="{ border: portraitMask ? '1px solid rgba(227, 26, 54, 1)' : 'none' }"
        >
          <view class="label">
            <view class="label-title">头像面</view>
            <view class="label-tips">上传您身份证头像面</view>
          </view>
          <view class="image-box">
            <view style="width: 100%; height: 100%" v-if="idCardImage.portrait">
              <Limage :src="idCardImage.portrait"></Limage>
            </view>
            <image :src="localImageUrl('expert/portrait.png')" v-else />
            <view class="mask" v-if="portraitMask">
              <view class="mask-icon">
                <image :src="localImageUrl('expert/idcard-error-icon.png')" />
              </view>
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
            <view style="width: 100%; height: 100%" v-if="idCardImage.emblem">
              <Limage :src="idCardImage.emblem"></Limage>
            </view>
            <image :src="localImageUrl('expert/emblem.png')" v-else />
            <view class="mask" v-if="emblemMask">
              <view class="mask-icon">
                <image :src="localImageUrl('expert/idcard-error-icon.png')" />
              </view>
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
          <view class="info-value"><input v-model="idInfo.fullName" placeholder="请输入姓名" /></view>
        </view>
        <view class="info">
          <view class="info-label">性别</view>
          <view class="info-value">
            <picker
              mode="selector"
              :value="idInfo.gender"
              :range="genderList"
              @change="(e: any) => bindGenderChange(e)"
            >
              <view :style="{ color: idInfo.gender ? '#13111A' : '#808080' }">
                {{ idInfo.gender || '请选择性别' }}
              </view>
            </picker>
          </view>
        </view>
        <view class="info">
          <view class="info-label">身份证号</view>
          <view class="info-value"> <input v-model="idInfo.idNumber" placeholder="请输入身份证号" /> </view>
        </view>
        <view class="info">
          <view class="info-label">有效期</view>
          <view class="validity-box">
            <picker mode="date" :value="idInfo.validFromDate" @change="(e: any) => bindDateChange(1, e)">
              <view :style="{ color: idInfo.validFromDate ? '#13111A' : '#808080' }">
                {{ idInfo.validFromDate || '请选择开始时间' }}
              </view>
            </picker>
            <text style="margin: 0 10rpx">至</text>
            <picker
              mode="date"
              :value="idInfo.validToDate"
              @change="(e: any) => bindDateChange(2, e)"
              v-if="!idInfo.permanent"
            >
              <view :style="{ color: idInfo.validToDate ? '#13111A' : '#808080' }">
                {{ idInfo.validToDate || '请选择结束时间' }}
              </view>
            </picker>
            <view v-else>长期</view>
          </view>
        </view>
      </view>
    </view>
    <view class="confirm-box">
      <view class="checkbox-content" @click="checkobxState = !checkobxState">
        <view class="checkbox" v-if="!checkobxState" />
        <view class="checkbox enable" v-else>
          <icon size="10" type="success_no_circle" color="#ffffff" />
        </view>
        <view style="font-size: 28rpx"
          >我已同意<text style="color: #8041e6; font-size: 28rpx" @click.stop="goAgreement"
            >茄子有课认证协议</text
          ></view
        >
      </view>
      <view class="confirm-btn" @click="confirm"> 提交认证 </view>
    </view>
  </view>
  <view class="success-page" v-else>
    <image class="success-icon" :src="localImageUrl('expert/certification-successful.png')" />
    <view class="success-text">恭喜您认证成功</view>
    <view class="success-btn" @click="goPage">知道了</view>
  </view>
</template>

<script lang="ts" setup>
import { useUploadFile } from '@/core/hooks/useUploadFile'
import { expertIdCardBadgeIdentifyResponse, expertIdCardFaceIdentifyResponse } from '@/https/expert/index.d'
import { expertIdCardBadgeIdentifyAPI, expertIdCardCertifiedAPI, expertIdCardFaceIdentifyAPI } from '@/https/expert'
import { CertificationStateEnums, ProjectFileDirectoryEnums } from '@/types/enums.d'
import { isEmpty, localImageUrl, navigateToPage } from '@/utils/common'
import { onBackPress, onLoad } from '@dcloudio/uni-app'
import { reactive, ref } from 'vue'
// 性别列表
const genderList = ref(['男', '女'])
// 示例列表
const exampleList = ref([
  { label: '标准', icon: 'success', img: localImageUrl('expert/idcard-success.png') },
  { label: '边框缺失', icon: 'error', img: localImageUrl('expert/idcard-error1.png') },
  { label: '照片模糊', icon: 'error', img: localImageUrl('expert/idcard-error2.png') },
  { label: '闪光强烈', icon: 'error', img: localImageUrl('expert/idcard-error3.png') },
])
// 认证协议选择框
const checkobxState = ref<boolean>(false)
// 是否认证成功
const successfull = ref(false)
// 头像面以及国徽面图片地址
const idCardImage = reactive({
  portrait: '',
  emblem: '',
})
// 识别失败的遮罩状态
const portraitMask = ref<boolean>(false)
const emblemMask = ref<boolean>(false)
// 身份信息
const idInfo = reactive({
  fullName: '',
  idNumber: '',
  validFromDate: '',
  validToDate: '',
  gender: '',
  permanent: false,
})
// 定时器
const timer = ref<any>()
const delta = ref(1)

/**
 * 时间改变回调
 * @type 1:开始时间 2:结束时间
 */
const bindDateChange = (type: number, event: any) => {
  if (type === 1) {
    idInfo.validFromDate = event.detail.value
  }
  if (type === 2) {
    idInfo.validToDate = event.detail.value
  }
}

/**
 * 性别改变回调
 */
const bindGenderChange = (event: any) => {
  idInfo.gender = genderList.value[event.detail.value]
}

/**
 * 提交认证回调
 */
const confirmValidate = async (): Promise<{ agree: boolean; message: string }> => {
  return new Promise((resolve, reject) => {
    const reg = /^(?:\d{6})(?:19|20)?\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])\d{3}(?:\d|X|x)$/
    if (isEmpty(idCardImage.portrait)) {
      return resolve({ agree: false, message: '请上传身份证头像面' })
    }
    if (isEmpty(idCardImage.emblem)) {
      return resolve({ agree: false, message: '请上传身份证国徽面' })
    }
    if (
      isEmpty(idInfo.fullName) ||
      isEmpty(idInfo.idNumber) ||
      isEmpty(idInfo.gender) ||
      isEmpty(idInfo.validFromDate) ||
      (!idInfo.permanent && isEmpty(idInfo.validToDate))
    ) {
      return resolve({ agree: false, message: '请填写正确信息后再次提交认证' })
    }
    if (!reg.test(idInfo.idNumber)) {
      return resolve({ agree: false, message: '请填写正确的身份证号码' })
    }
    if (!checkobxState.value) {
      uni.showModal({
        title: '',
        content: '是否同意实名认证协议？',
        success: ({ confirm, cancel }) => {
          if (confirm) {
            checkobxState.value = true
            return resolve({ agree: true, message: '' })
          } else {
            return resolve({ agree: false, message: '' })
          }
        },
      })
      return
    }
    resolve({ agree: true, message: '' })
  })
}

const confirm = async () => {
  const { agree, message } = await confirmValidate()
  if (!agree) {
    return message && uni.showToast({ title: message, icon: 'none' })
  }
  const {
    msg,
    data: { state },
  } = await expertIdCardCertifiedAPI({
    fullName: idInfo.fullName,
    gender: idInfo.gender === '男',
    idNumber: idInfo.idNumber,
    validFromDate: idInfo.validFromDate,
    validToDate: idInfo.validToDate,
    permanent: idInfo.permanent,
  })
  if (state) {
    successfull.value = true
    timer.value = setTimeout(() => {
      uni.reLaunch({ url: '/pages/expert/withdraw/index' })
    }, 3000)
  } else {
    uni.showToast({ title: msg, icon: 'none' })
  }
}

/**
 * 点击知道了
 */
const goPage = () => {
  clearTimeout(timer.value)
  uni.reLaunch({ url: '/pages/expert/withdraw/index' })
}

/**
 * 左上角返回钱包页面
 */
const prevPage = () => {
  clearTimeout(timer.value)
  uni.reLaunch({ url: '/pages/expert/wallet/index' })
}

onBackPress(() => {
  clearTimeout(timer.value)
  uni.reLaunch({ url: '/pages/expert/wallet/index' })
})

const { uploadImg } = useUploadFile(ProjectFileDirectoryEnums.MpExpertIDCard)
/**
 * 提交认证回调
 * @type 1:头像面 2:国徽面
 */
const uploadimage = async (type: number) => {
  const res = await uploadImg()
  uni.showLoading({ title: '上传中...', mask: true })
  let api
  if (type === 1) {
    api = expertIdCardFaceIdentifyAPI
  } else {
    api = expertIdCardBadgeIdentifyAPI
  }
  try {
    const response = await api({
      idcardPictureKey: res as string,
    })
    const { successful, message } = response
    if (type === 1) {
      if (successful) {
        portraitMask.value = false
        const { idCardFaceUrl, fullName, gender, idNumber } = response as expertIdCardFaceIdentifyResponse
        idCardImage.portrait = idCardFaceUrl
        idInfo.fullName = fullName
        idInfo.gender = gender ? '男' : '女'
        idInfo.idNumber = idNumber
      } else {
        uni.showToast({ title: message, icon: 'none' })
        portraitMask.value = true
      }
    } else {
      if (successful) {
        emblemMask.value = false
        const { idCardBadgeUrl, permanent, validFromDate, validToDate } = response as expertIdCardBadgeIdentifyResponse
        idCardImage.emblem = idCardBadgeUrl
        idInfo.validFromDate = validFromDate
        idInfo.validToDate = validToDate
        idInfo.permanent = permanent
      } else {
        uni.showToast({ title: message, icon: 'none' })
        emblemMask.value = true
      }
    }
  } catch (error) {
    uni.showToast({ title: '上传失败，请重新上传', icon: 'none' })
  } finally {
    uni.hideLoading()
  }
}

/**
 * 跳转到协议页面
 */
const goAgreement = () => {
  navigateToPage('/pages/expert/realname/agreement')
}

onLoad((options: any) => {
  console.log(options)

  if (options.type == CertificationStateEnums.Certified) {
    uni.showModal({
      title: '',
      content: '本次认证将覆盖之前认证信息，是否继续？',
      success: ({ confirm, cancel }) => {
        if (cancel) {
          uni.reLaunch({ url: '/pages/expert/withdraw/index' })
        }
      },
    })
  }
})
</script>

<style lang="scss" scoped>
.custom-navigation-bar {
  width: 100%;
  display: flex;
  align-items: center;
  padding: 30rpx;
  .left_icon_back {
    width: 36rpx;
    height: 36rpx;
    cursor: pointer;
  }

  .title {
    margin-left: calc(50% - 120rpx);
    font-size: 34rpx;
    color: #333;
  }
}
.realname-container {
  width: 100%;
  background-color: rgb(255, 255, 255);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  .confirm-box {
    width: 100%;
    position: fixed;
    bottom: 0;
    left: 0;
    padding: 0 20rpx;
    padding-bottom: env(safe-area-inset-bottom);
    background-color: #fff;
    .checkbox-content {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: flex-start;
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
  .title {
    font-size: 32rpx;
    font-weight: bold;
    line-height: 45rpx;
  }
  .content-box {
    width: 100%;
    height: calc(100vh - 300rpx);
    overflow: auto;
    .content {
      padding: 20rpx;
      .notice {
        width: 100%;
        height: 50rpx;
        display: flex;
        align-items: center;
        margin-bottom: 16rpx;
        background-color: rgba(64, 158, 255, 0.1);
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
          color: rgba(82, 167, 255, 1);
        }
      }
      .upload-box {
        width: 100%;
        height: 266rpx;
        background-color: rgba(248, 247, 250, 1);
        border-radius: 20rpx;
        display: flex;
        justify-content: space-between;
        padding: 20rpx;
        margin-bottom: 20rpx;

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
      height: 580rpx;
      padding: 20rpx;
      .info {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        margin-top: 20rpx;
        height: 80rpx;
        .info-label {
          font-size: 32rpx;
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
          height: 100%;
          width: 100%;
          input {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            font-size: 32rpx;
          }
          picker {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            view {
              width: 500rpx;
              height: 100%;
              display: flex;
              align-items: center;
            }
          }
        }
        .validity-box {
          flex: 1;
          font-size: 28rpx;
          line-height: 40rpx;
          background-color: rgba(248, 247, 250, 1);
          padding-left: 20rpx;
          border-radius: 8rpx;
          height: 100%;
          width: 100%;
          display: flex;
          align-items: center;
          input {
            max-width: 150rpx;
            height: 100%;
          }
        }
      }
    }
  }
}
.success-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  .success-icon {
    width: 540rpx;
    height: 360rpx;
  }
  .success-text {
    font-size: 40rpx;
    color: #13111a;
    font-weight: bold;
    margin-top: 24rpx;
  }
  .success-btn {
    width: 710rpx;
    height: 88rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #8041e6;
    border-radius: 44rpx;
    color: #ffffff;
    font-size: 32rpx;
    margin-top: 183rpx;
  }
}
</style>
