<template>
  <view class="class-table">
    <Tasb :tabs="tabs" :activeTab="activeTab" @tab-change="handleTabChange">
      <Calendar />
      <!-- <uni-calendar
        :date="selectData"
        :insert="true"
        :lunar="false"
        :start-date="'2019-3-2'"
        :end-date="'2025-5-20'"
        @change="change"
        :selected="selected"
        :show-week="true"
      />
      <view class="select">
        <view class="select-content">
          <view class="select-title">{{ selectData }}</view>
          <view v-if="!currentSelInfo" class="select-not">
            <image
              class="select-not-icon"
              src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/class/not_data.png"
            ></image>
            今日没课，好好放松一下吧！
          </view>
          <template v-else>
            <view
              @click="goDetails(item)"
              class="select-class-item"
              v-for="(item, index) in currentSelInfo.data.list"
              :key="index"
            >
              <view class="select-class-item-time">{{ item.date }}</view>
              <view class="select-class-item-name">
                <image
                  class="select-class-item-name-icon"
                  src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/class/icon_class.png"
                ></image>
                {{ item.name }}
              </view>
            </view>
          </template>
        </view>
      </view> -->
    </Tasb>
  </view>
  <dialogAgreement v-model:visible="agreementVisible" />
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import dayjs from 'dayjs'
import { getScheduleStudentRecords, getScheduleRecords } from '@/api/my'

import dialogAgreement from '@/components/dialog/dialog-agreement.vue'

import Tasb from '@/components/tabs/index.vue'
import Calendar from '@/components/calendar/index.vue'

const tabs = [
  { title: '张三' },
  { title: '李四' },
  // 可以根据需要添加更多tab
]
const activeTab = ref(0)
const handleTabChange = (val: number, tab: any) => {
  console.log('handleTabChange', val, tab)
  activeTab.value = val

  // getScheduleData()
}

const selectData = ref(dayjs().format('YYYY-MM-DD'))
const userList = ref([
  {
    studentName: '张三',
  },
  {
    studentName: '李四',
  },
])
const activeUserIndex = ref(0)
const agreementVisible = ref(true)

const selected = ref([])
onLoad(() => {
  init()
})

// 初始化
const init = async () => {
  const scheuleRes = (await getScheduleStudentRecords()) as any
  // userList.value = scheuleRes.data?.items || []
  // getScheduleData()
}

// 获取记录数据
const getScheduleData = async () => {
  const params = {
    startDate: selectData.value,
    endDate: selectData.value,
    studentId: userList.value[activeUserIndex.value]?.studentId,
  }
  const recordsRes = (await getScheduleRecords(params)) as any
  selected.value = recordsRes.data?.items?.length
    ? [
        {
          date: dayjs(selectData.value).format('YYYY-MM-DD'),
          info: '',
          id: 1,
          data: {
            custom: '自定义信息',
            name: '自定义消息头',
            list: recordsRes.data?.items?.map((items: any) => {
              return {
                ...items,
                date: `${items.startClassTime}-${items.endClassTime}`,
                name: items.className,
              }
            }),
          },
        },
      ]
    : []
}

const currentSelInfo = computed(
  () => selected.value.find((v: Record<string, any>) => selectData.value == v.date) ?? null,
)

// 上课记录详情
const goDetails = (record: any) => {
  uni.navigateTo({
    url: `/pages/class-table/class-record?studentId=${userList.value[activeUserIndex.value]?.studentId}&scheduleId=${
      record.scheduleId
    }`,
  })
}

const change = (e: any) => {
  selectData.value = `${e.year}-${e.month}-${e.date < 10 && e.date > 0 ? '0' + e.date : e.date}`
  getScheduleData()
}

const userClick = (item: any, index: number) => {
  console.log('userClick', item, index)
  getScheduleData()
}
//
const openAgreement = () => {
  agreementVisible.value = true
}
</script>

<style lang="scss">
.class-table {
  position: relative;
  width: 750rpx;
  background: #ffffff;
  overflow: hidden auto;

  .select {
    &-title {
      margin: 40rpx 0;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 500;
      font-size: 32rpx;
      color: #222222;
      line-height: 44rpx;
    }
    &-content {
      border-top: 2rpx solid #e6e6e6;
      margin: 0 30rpx;
      box-sizing: border-box;
    }
    &-not {
      display: flex;
      flex-direction: column;
      align-items: center;
      font-family:
        PingFangSC,
        PingFang SC;
      font-weight: 400;
      font-size: 28rpx;
      color: #999999;
      line-height: 40rpx;
      &-icon {
        width: 240rpx;
        height: 240rpx;
        margin: 0 0 24rpx;
      }
    }
    &-class {
      &-item {
        position: relative;
        padding: 0 0 80rpx 86rpx;
        box-sizing: border-box;
        &-time {
          margin-bottom: 20rpx;
          font-family:
            PingFangSC,
            PingFang SC;
          font-weight: 500;
          font-size: 30rpx;
          color: #222222;
          line-height: 42rpx;
        }
        &-name {
          display: flex;
          align-items: center;
          font-family:
            PingFangSC,
            PingFang SC;
          font-weight: 400;
          font-size: 28rpx;
          color: #666666;
          line-height: 40rpx;
          &-icon {
            width: 36rpx;
            height: 36rpx;
            margin-right: 10rpx;
          }
        }
        &::after {
          content: '';
          position: absolute;
          left: 30rpx;
          top: 12rpx;
          width: 18rpx;
          height: 18rpx;
          border-radius: 50%;
          background: #cccccc;
        }
        &::before {
          content: '';
          position: absolute;
          left: 38rpx;
          top: 40rpx;
          width: 2rpx;
          height: 144rpx;
          background: #dddddd;
        }
        &:last-child {
          &::before {
            display: none;
          }
        }
      }
    }
  }
}
</style>
