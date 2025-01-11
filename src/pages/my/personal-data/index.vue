<template>
  <!-- <navigationBar :background="'#ffffff'" :title="'个人资料'"></navigationBar> -->
  <view class="personal-data">
    <view class="personal-list">
      <view class="personal-item" @click="uploadAvatar">
        <view class="personal-item-label">头像</view>
        <view class="personal-item-right">
          <image class="avatar" :src="userInfo.avatarUrl" mode="aspectFill"></image>
          <uni-icons type="right" size="16" color="#999"></uni-icons>
        </view>
      </view>

      <view class="personal-item">
        <view class="personal-item-label">昵称</view>
        <view class="personal-item-right">
          <input type="text" v-model="userInfo.nickName" placeholder="请输入昵称" />
          <uni-icons type="right" size="16" color="#999"></uni-icons>
        </view>
      </view>

      <view class="personal-item">
        <view class="personal-item-label">性别</view>
        <view class="personal-item-right">
          <picker @change="bindGenderChange" :value="userInfo.gender" :range="genderOptions">
            <view class="picker">{{ genderOptions[userInfo.gender] || '未设置' }}</view>
          </picker>
          <uni-icons type="right" size="16" color="#999"></uni-icons>
        </view>
      </view>

      <view class="personal-item">
        <view class="personal-item-label">手机号码</view>
        <view class="personal-item-right">
          <input type="number" v-model="userInfo.phoneNumber" placeholder="请输入手机号码" maxlength="11" />
          <uni-icons type="right" size="16" color="#999"></uni-icons>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const userInfo = ref({
  avatarUrl: '',
  nickName: '',
  gender: 0,
  phoneNumber: '',
})
const uploadAvatar = () => {}
const genderOptions = ['未设置', '男', '女']
// 性别选择
const bindGenderChange = (e: any) => {
  userInfo.value.gender = e.detail.value
}
</script>

<style lang="scss">
.personal-data {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 20rpx;

  .personal-list {
    background: #fff;
    border-radius: 16rpx;
    padding: 0 30rpx;
  }

  .personal-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 30rpx 0;
    border-bottom: 1rpx solid #f5f5f5;

    &:last-child {
      border-bottom: none;
    }

    &-label {
      font-size: 28rpx;
      color: #333;
    }

    &-right {
      display: flex;
      align-items: center;
      gap: 20rpx;

      .avatar {
        width: 100rpx;
        height: 100rpx;
        border-radius: 50%;
      }

      input {
        text-align: right;
        font-size: 28rpx;
        color: #333;
      }

      .picker {
        font-size: 28rpx;
        color: #666;
      }

      .phone {
        font-size: 28rpx;
        color: #666;
      }
    }
  }
}
</style>
