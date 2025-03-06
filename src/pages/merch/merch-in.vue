<template>
  <view class="merch">
    <navigationBar :background="'#ffffff'" :title="'学员管理'"></navigationBar>
    <view class="merch-search">
      <image src="https://oss.qieziyk.com/customer-applet/static/class/icon_search.png"></image>
      <input @input="search" type="text" placeholder="输入关键词搜索" />
      <view>
        <getPhone @PhoneFinsh="addStudent">+ 新增</getPhone>
      </view>
    </view>
    <view class="merch-content">
      <view v-for="(items, index) in state.infoData" :key="index" class="merch-items">
        <image :src="items.avatarUrl"></image>
        <view>
          <view>
            {{ items.studentName }}
            <image
              :src="
                items.gender === 1
                  ? 'https://oss.qieziyk.com/customer-applet/static/class/icon_boy.png'
                  : 'https://oss.qieziyk.com/customer-applet/static/class/icon_gril.png'
              "
            ></image>
          </view>
          <view>出生日期：{{ items.birthday }}</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import { getStudentData } from '@/api/my'
import { reactive } from 'vue'

const state = reactive({
  oriList: [],
  infoData: [],
})
onLoad(() => {
  init()
})

// 初始化
const init = async () => {
  const stuRes = (await getStudentData()) as any
  state.infoData = stuRes.data?.items || []
  state.oriList = stuRes.data?.items || []
}

// 新增学员
const addStudent = (checkAdd: boolean) => {
  console.log(111)
  if (checkAdd) {
    uni.navigateTo({
      url: '/pages/merch/add-student',
    })
  }
}

// 搜索
const search = (ev: any) => {
  const { value } = ev.target
  state.infoData = state.oriList?.filter(
    (items: any) => items.studentName?.indexOf(value) > -1 || value?.indexOf(items.studentName) > -1,
  )
  if (!value) {
    state.infoData = state.oriList
  }
}
</script>

<style lang="scss">
.merch {
  background-color: white;
  width: 100%;
  padding-bottom: 60rpx;
  .merch-search {
    height: 100rpx;
    width: 100%;
    display: flex;
    align-items: center;
    position: relative;
    image {
      width: 24rpx;
      height: 24rpx;
      position: absolute;
      left: 60rpx;
    }
    input {
      height: 64rpx;
      margin: 0 30rpx;
      width: 432rpx;
      background-color: #eeeeee;
      border-radius: 32rpx;
      padding-left: 74rpx;
      font-size: 26rpx;
    }
    input::placeholder {
      color: #999999;
    }
    > view {
      width: 154rpx;
      height: 64rpx;
      color: white;
      border-radius: 32rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(to right, #6ac7fe, #1ca2ff);
      button {
        color: white;
      }
    }
  }
  .merch-content {
    margin-top: 40rpx;
    .merch-items {
      width: calc(100% - 60rpx);
      margin-left: 30rpx;
      display: flex;
      align-items: center;
      margin-bottom: 32rpx;
      position: relative;
      image {
        width: 104rpx;
        height: 104rpx;
        border-radius: 50%;
        margin-right: 30rpx;
      }
      > view:nth-child(2) {
        > view:nth-child(1) {
          color: #222222;
          font-weight: bold;
          font-size: 28rpx;
          > image {
            width: 16rpx;
            height: 16rpx;
            margin-left: 14rpx;
          }
        }
        > view:nth-child(2) {
          color: #999999;
          font-size: 24rpx;
          margin-top: 10rpx;
        }
      }
      .merch-add {
        position: absolute;
        right: 0;
        image {
          width: 40rpx;
          height: 40rpx;
        }
      }
      .merch-ru {
        font-size: 26rpx;
        color: #1ca2ff;
        position: absolute;
        right: 0;
        padding: 0 10rpx;
        background-color: rgba(28, 162, 255, 0.15);
        border-radius: 8rpx;
      }
    }
  }
}
</style>
