<template>
  <button
    :class="[props.class, props.center ? 'flex-center' : '']"
    v-if="!userStore.userInfo.bindMobile"
    open-type="getPhoneNumber"
    @getphonenumber="getPhoneNumber"
  >
    <slot></slot>
  </button>
  <view @click="callback" :class="props.class" v-else>
    <slot></slot>
  </view>
</template>
<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/stores'
import { apiCustomerBindMobile } from '@/api/sign'
import { wxLogin } from '@/core/sign/index'

const userStore = useUserStore()

const props = defineProps({
  class: {
    default: '',
    type: String,
  },
  center: {
    default: false,
    type: Boolean,
  },
})
const emit = defineEmits(['PhoneFinsh'])

const callback = () => {
  emit('PhoneFinsh', true)
}
// // 获取手机号授权
const getPhoneNumber = function (event: any) {
  let code = event.detail.code //获取手机code
  console.log(userStore)

  var promise = new Promise(function (resolve, reject) {
    uni.checkSession({
      success: (res) => {
        apiCustomerBindMobile({
          code: code,
          openId: userStore.userInfo.openId,
        }) //获取手机号
          .then(
            function (v: Record<string, any>) {
              let phone = v.data?.phoneNumber
              // let useInfo = uni.getStorageSync('useInfo')
              // wx.setStorageSync('mobile', mobile)
              if (v.code === 2000) {
                uni.showToast({ title: v.msg, icon: 'none' })
                setTimeout(() => {
                  uni.switchTab({ url: '/pages/index/my' })
                }, 500)
              }
              resolve(phone)
              userStore.setUserInfo({ ...userStore.userInfo, bindMobile: true })
              uni.$emit('bindPhoneFinsh', true)
              callback()
            },
            function (error) {
              reject(error)
            },
          )
      },
      fail(err) {
        wxLogin()
        reject(err)
      },
    })
  })
  return promise
}
onMounted(() => {})
defineExpose()
</script>
<style lang="scss" scoped>
.list-item {
}

button {
  padding: 0;
  background-color: transparent;
  border: none;

  &::after {
    border: 0;
  }
}
</style>
