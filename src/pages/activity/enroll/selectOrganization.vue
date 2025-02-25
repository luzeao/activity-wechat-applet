<template>
  <view class="page">
    <EtalyaTabs :type="1" :tabsList="tabsList_course" v-model:currentTab="currentTab_course" :bottom-line="true" />
    <EtalyaTabs :type="2" :tabsList="tabsList_area" v-model:currentTab="currentTab_area" />

    <view class="content">
      <EtalyaMerchantCard
        :filterList="filterList"
        :gap="20"
        :selectMerchantList="selectMerchantListIndex"
        @selectMerchant="selectMerchant"
      />
    </view>

    <view :class="['subTab', { openPopup: subTabPopupFlag }]">
      <view class="toHome">
        <view class="icon">
          <image class="img" src="@/static/home.png" mode="widthFix" />
        </view>
        <view class="text">首页</view>
      </view>
      <view class="actionAndDescribe">
        <view class="describe"> 截止2025年02月20日 17:00前可报名 </view>
        <view class="actions">
          <view class="selected btn" @click="subTabPopupFlag = !subTabPopupFlag">
            <view class="icon">
              <image class="img" src="@/assets/images/selectedOrganization.svg" mode="widthFix" />
            </view>
            <view class="text">已选 {{ selectMerchantListIndex.length }} / {{ merchantList.length }}</view>
          </view>
          <view :class="['toPay', 'btn', { active: selectMerchantListIndex.length > 0 }]"> 去支付 </view>
        </view>
      </view>
    </view>
    <view class="mask" v-show="subTabPopupFlag" @click="subTabPopupFlag = false"> </view>
    <view :class="['subTabPopup', { active: subTabPopupFlag }]">
      <view class="title"> 已选商家 </view>
      <selectMerchantCardList :selectMerchantList="selectMerchantList" @deleteMerchant="deleteMerchant" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import EtalyaTabs, { TabItem } from '@/components/Etalya/tabs.vue'
import EtalyaMerchantCard, { MerchantItem } from '@/components/Etalya/merchantCard.vue'
import selectMerchantCardList from '@/components/Etalya/selectMerchantCardList.vue'
import { computed } from 'vue'
const currentTab_course = ref(-1) //课程列表选中值
const tabsList_course = ref<TabItem[]>([
  //课程列表原始值
  {
    id: -1,
    name: '全部',
  },
  {
    id: 0,
    name: '篮球',
  },
  {
    id: 1,
    name: '美术',
  },
  {
    id: 2,
    name: '音乐',
  },
  {
    id: 3,
    name: '书法',
  },
  {
    id: 4,
    name: '游泳',
  },
  {
    id: 5,
    name: '编程',
  },
])
const currentTab_area = ref(-1) //地区列表选中值
const tabsList_area = ref<TabItem[]>([
  //地区列表原始值
  {
    id: -1,
    name: '全部',
  },
  {
    id: 0,
    name: '濉溪县',
  },
  {
    id: 1,
    name: '烈山区',
  },
  {
    id: 2,
    name: '杜基区',
  },
  {
    id: 3,
    name: '相山区',
  },
])

const subTabPopupFlag = ref(false) //查看选中商家

const merchantList = ref<MerchantItem[]>([
  //商家列表原始值
  {
    id: 0,
    course: '篮球',
    area: '濉溪县',
    src: '',
    name: '江翰篮球',
    tags: ['篮球', '6-12岁'],
    address: '安徽省淮北市濉溪县恒大名都江汉篮球馆',
  },
  {
    id: 1,
    course: '篮球',
    area: '濉溪县',
    src: '',
    name: '江翰篮球',
    tags: ['篮球', '6-12岁'],
    address: '安徽省淮北市濉溪县恒大名都江汉篮球馆',
  },
  {
    id: 2,
    course: '美术',
    area: '烈山区',
    src: '',
    name: '江翰篮球',
    tags: ['篮球', '6-12岁'],
    address: '安徽省淮北市濉溪县恒大名都江汉篮球馆',
  },
  {
    id: 3,
    course: '美术',
    area: '烈山区',
    src: '',
    name: '江翰篮球',
    tags: ['篮球', '6-12岁'],
    address: '安徽省淮北市濉溪县恒大名都江汉篮球馆',
  },
  {
    id: 4,
    course: '音乐',
    area: '杜基区',
    src: '',
    name: '江翰篮球',
    tags: ['篮球', '6-12岁'],
    address: '安徽省淮北市濉溪县恒大名都江汉篮球馆',
  },
])

const filterList = computed(() => {
  //筛选地区列表
  // 初始化为完整列表
  let filtered = [...merchantList.value]

  // 课程筛选（当未选"全部"时生效）
  if (currentTab_course.value !== -1) {
    const courseName = tabsList_course.value.find((t) => t.id === currentTab_course.value)?.name
    if (courseName) {
      filtered = filtered.filter((item) => item.course === courseName)
    }
  }

  // 地区筛选（当未选"全部"时生效）
  if (currentTab_area.value !== -1) {
    const areaName = tabsList_area.value.find((t) => t.id === currentTab_area.value)?.name
    if (areaName) {
      filtered = filtered.filter((item) => item.area === areaName)
    }
  }

  return filtered
})

const selectMerchantListIndex = ref<number[]>([]) //已选商家索引
const selectMerchant = (item: any) => {
  //切换已选商家
  if (selectMerchantListIndex.value.includes(item.id)) {
    selectMerchantListIndex.value = selectMerchantListIndex.value.filter((id) => id !== item.id)
  } else {
    if (selectMerchantListIndex.value.length < 6) {
      selectMerchantListIndex.value.push(item.id)
    }
  }
}

const selectMerchantList = computed(() => {
  //已选商家列表
  let data: any = []

  if (selectMerchantListIndex.value.length > 0) {
    data = merchantList.value.filter((item) => selectMerchantListIndex.value.includes(item.id))
  }
  return data
})

const deleteMerchant = (item: any) => {
  //删除已选商家
  uni.showModal({
    title: '提示',
    content: '确定要删除吗？',
    success: (res) => {
      if (res.confirm) {
        selectMerchantListIndex.value = selectMerchantListIndex.value.filter((id) => id !== item.id)
      }
    },
  })
}
</script>

<style scoped lang="scss">
.page {
  position: relative;
  background-color: #f8f6fe;

  .content {
    height: calc(100vh - 176rpx - 98rpx - env(safe-area-inset-bottom));
    overflow-x: scroll;
    padding: 20rpx 26rpx 50rpx;

    &::-webkit-scrollbar {
      width: 0;
      display: none;
    }
  }

  .subTab {
    position: fixed;
    bottom: 0;
    padding: 12rpx 20rpx 0;
    padding-bottom: calc(82rpx);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 34rpx;
    background-color: #fff;
    width: 100%;
    z-index: 99;

    .toHome {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6rpx;

      .icon {
        width: 44rpx;

        .img {
          width: 100%;
          display: block;
        }
      }

      .text {
        font-size: 20rpx;
        color: #13111a;
      }
    }

    .actionAndDescribe {
      display: flex;
      gap: 20rpx;
      align-items: center;
      flex: 1;
      justify-content: flex-end;

      .describe {
        width: 196rpx;
        font-size: 20rpx;
        color: #5c5869;
        line-height: 32rpx;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .actions {
        display: flex;
        flex: 1;
        max-width: 416rpx;
        transition: all 0.6s ease;

        .btn {
          height: 72rpx;
          display: flex;
          align-items: center;
          justify-content: center;

          &:active {
            opacity: 0.8;
          }
        }

        .selected {
          border-radius: 36rpx 0 0 36rpx;
          background-color: #f6f4ff;
          width: 224rpx;
          gap: 6rpx;

          .icon {
            width: 48rpx;

            .img {
              width: 100%;
              display: block;
            }
          }

          .text {
            font-size: 28rpx;
            color: #8b6ef9;
          }
        }

        .toPay {
          border-radius: 0 36rpx 36rpx 0;
          color: #fff;
          font-size: 28rpx;
          min-width: 196rpx;
          flex: 1;
          transition: all 0.6s;
          background-color: #c5c5c5;

          &.active {
            background-color: #8b6ef9;
          }
        }
      }
    }

    .popup {
      max-height: 0;
      overflow: hidden;
    }

    &.openPopup {
      .popup {
        max-height: 100vh;
      }

      .toHome {
        display: none;
      }

      .actionAndDescribe {
        .describe {
          display: none;
        }

        .actions {
          max-width: 100vw;
        }
      }
    }
  }

  .mask {
    position: fixed;
    z-index: 1;
    background-color: #3e3b41;
    opacity: 0.52;
    width: 100vw;
    height: 100vh;
    left: 0;
    top: 0;
  }

  .subTabPopup {
    position: fixed;
    width: 100%;
    background-color: #fff;
    border-radius: 24rpx 24rpx 0 0;
    z-index: 2;
    bottom: 154rpx;
    left: 0;
    transition: all 0.6s;
    transform: translateY(100%);

    &.active {
      transform: translateY(0);
      padding: 40rpx 0;
    }

    .title {
      position: relative;
      z-index: 3;
      text-align: center;
      color: #13111a;
      font-size: 36rpx;
      font-weight: 600;
      width: 100%;
    }
  }
}
</style>
