<template>
  <uni-popup
    name="tipsPopup"
    class="dialog-box"
    ref="tipsPopup"
    @change="popupChange"
    :is-mask-click="true"
    :safe-area="false"
    mask-background-color="rgba(0,0,0,0.8)"
  >
    <view class="dialog-after" @touchmove="onTouchmove">
      <view class="dialog-after-main">
        <view v-if="props.tipType === 'Details'">
			<uni-forms label-width="90px">
				<uni-forms-item label="上课地址">
					<uni-easyinput :clearable="false" :inputBorder="false" :value="props.basicData.activityAddress" type="text" />
				</uni-forms-item>
				<uni-forms-item label="上课学员">
					<uni-data-select
						  v-model="state.studentVal"
						  :localdata="state.range"
						  @change="change"
					></uni-data-select>
				</uni-forms-item>
			</uni-forms>
        </view>
		
		<view v-if="props.tipType === 'groupBuying'">
			<uni-forms label-width="90px">
				<uni-forms-item style="margin-bottom: 6rpx;" label="上课地址">
					<uni-easyinput :clearable="false" :inputBorder="false" :value="props.basicData.activityAddress" type="text" />
					<view style="font-size:22rpx;color: #1CA2FF;">该地址不是我想要的，我要自己开团</view>
				</uni-forms-item>
				<uni-forms-item label="上课学员">
					<uni-data-select
						  v-model="state.studentVal"
						  :localdata="state.range"
						  @change="change"
					></uni-data-select>
				</uni-forms-item>
			</uni-forms>
		</view>
		
		<view v-if="props.tipType === 'apply'">
			<uni-forms label-width="90px">
				<uni-forms-item label="上课学员">
					<uni-data-select
						  v-model="state.studentVal"
						  :localdata="state.range"
						  @change="change"
					></uni-data-select>
				</uni-forms-item>
			</uni-forms>
		</view>
        <!-- <view class="dialog-after-title">售后</view>
        <view class="dialog-after-title">上课地址</view>
        <view class="dialog-after-title">上课学员</view>
        <textarea
          v-model="remark"
          class="dialog-after-textarea"
          placeholder-style="color:#CCCCCC;"
          placeholder="在此填写您需要反馈的问题"
        /> -->
        <view class="dialog-after-btns" @click="onClickClose">
          <view class="dialog-after-close" @click="onClickClose">取消</view>
          <view v-if="props.tipType === 'Details'" class="dialog-after-confirm" @click="submit">开启拼团
		  </view>
		  <view v-if="props.tipType === 'groupBuying'" class="dialog-after-confirm" @click="submit">加入拼团
		  </view>
		  <view v-if="props.tipType === 'apply'" class="dialog-after-confirm" @click="submit">立即报名
		  </view>
		</view>
      </view>
    </view>
  </uni-popup>
</template>

<script lang="ts" setup>
import { nextTick, reactive, ref, watch, watchEffect } from 'vue';
import { getStudentList } from "@/api/user";
import { apiGroupActivityInitiate, apiGroupActivityInvolved, apiRegistrationInvolved } from "@/api/activity";

const props = defineProps({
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
  basicData: {
	type: Object,
	default: {
		activityAddress: ""
	}
  }
})
const emits = defineEmits(['update:visible', 'openGroup'])
const tipsPopup = ref()
const remark = ref('')
const selData = ref({})
const state = reactive({
	studentVal: [],
	range: [
		{ value: 0, text: "篮球" },
		{ value: 1, text: "足球" },
		{ value: 2, text: "游泳" },
	]
})

const change = (ev: any) => {
	console.log(ev, 'eee')
}

const onClickClose = () => {
  setVisible()
}

const submit = async () => {
	switch (props?.tipType){
		case 'Details':
			try {
				const groupRes: any = await apiGroupActivityInitiate({ activityId: props?.basicData?.activityId, studentIds: [state.studentVal] })
				if (groupRes.code !== 2000) {
					return uni.showToast({
						title: groupRes.msg,
						icon: 'none'
					})
				}
				dealPayment(groupRes.data);
			} catch {
				uni.showToast({
					title:"支付出错，请重试！"
				})
			}
			
			break;
		case 'groupBuying':
			try {
				const groupRes: any = await apiGroupActivityInvolved({ groupRecordId: props?.basicData?.activeGroupBuy?.recordId, activityId: props?.basicData?.activityId, studentIds: [state.studentVal] })
				if (groupRes.code !== 2000) {
					return uni.showToast({
						title: groupRes.msg,
						icon: 'none'
					})
				}
				dealPayment(groupRes.data);
			} catch {
				uni.showToast({
					title:"支付出错，请重试！"
				})
			}
			break
		case 'apply':
			try {
			  const res = await apiRegistrationInvolved<Record<string, any>>({
			    activityId: props?.basicData?.activityId,
			    studentIds: [state.studentVal], // 学员编号
			  })
			  const { data, code } = res
			  if (code == 2000) {
				  uni.showToast({
				  	title:'报名成功'
				  })
				  dealPayment(res.data);
			  } else {
				  uni.showToast({
				  	title:'报名失败',
					icon: 'none'
				  })
			  }
			} catch (e) {
			  console.log(e)
			}
			break
		default:
			break;
	}
  emits('openGroup', selData)
}

// 支付
const dealPayment = (data: any) => {
	try {
		uni.requestPayment({
			...data?.paymentRequest,
			package: data?.paymentRequest?.prepayPackage,
			success() {
				uni.showToast({
					title:"支付成功"
				})
			},
			fail(error: any) {
				if (error.errMsg === "requestPayment:fail cancel") {
					uni.showToast({
						title:"用户取消支付"
					})
				}
			}
		})
	} catch (e) {
	 uni.showToast({
	 	title:"支付错误",
		icon: 'none'
	 })
	}
	
}

const popupChange = (e: any) => {
  if (!e.show) {
    emits('update:visible', false)
  }
}

// 初始化
const init = async () => {
	switch (props?.tipType){
		case 'Details':
		case 'groupBuying':
		case 'apply':
			const studentRes = await getStudentList() as any;
			state.range = studentRes.data?.items?.map((items: any) => {
				return { ...items, text: items.studentName, value: items.studentId }
			}) || [];
			break;
		default:
			break;
	}
}

const setVisible = async (show = false) => {
  await nextTick()
  if (show) {
    tipsPopup.value?.open('center')
	init()
  } else {
    tipsPopup.value?.close()
  }
  emits('update:visible', show)
}
const onTouchmove = (e: Event) => {
  e.stopPropagation()
  e.preventDefault()
}
watch(
  () => props.visible,
  (val) => {
    setVisible(val)
  },
  {
    immediate: true,
  },
)
</script>

<style lang="scss" scoped>
.dialog-after {
  max-height: calc(100vh - 60rpx);
  margin-top: -20rpx;
  // overflow-x: hidden;
  // overflow-y: auto;
  background: #ffffff;
  border-radius: 32rpx;

  &-close {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 240rpx;
    height: 80rpx;
    background: #ffffff;
    border-radius: 40rpx;
    border: 2rpx solid #999999;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 600;
    font-size: 32rpx;
    color: #666666;
    line-height: 44rpx;
  }
  &-btns {
    display: flex;
    align-items: center;
    justify-content: center;
    padding-bottom: 102rpx;
    > view + view {
      margin-left: 40rpx;
    }
  }
  &-confirm {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 240rpx;
    height: 80rpx;
    background: linear-gradient(90deg, #6ac7fe 0%, #1ca2ff 100%);
    border-radius: 40rpx;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 600;
    font-size: 32rpx;
    color: #ffffff;
    line-height: 44rpx;
  }
  &-main {
    width: 600rpx;
    padding: 40rpx 40rpx 0;
  }

  &-title {
    font-size: 37rpx;
    font-weight: 700;
    color: #191919;
    line-height: 40rpx;
    text-align: center;
  }

  &-textarea {
    margin: 40rpx auto 60rpx;
    height: 400rpx;
    background: #f7f7f7;
    border-radius: 20rpx;
    padding: 30rpx;
    box-sizing: border-box;
    font-family:
      PingFangSC,
      PingFang SC;
    font-weight: 400;
    font-size: 28rpx;
    color: #333333;
    line-height: 40rpx;
  }
}
</style>
