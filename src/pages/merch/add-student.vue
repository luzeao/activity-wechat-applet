<template>
<navigationBar :background="'#ffffff'" :title="'学员管理'"></navigationBar>
<view class="add-student">
	<view class="add-content">
		<view>基本信息</view>
		<view>
			姓名 <input v-model="state.studentName" type="text" placeholder="请输入">
		</view>
		<view>
			手机号码 <input v-model="state.phoneNumber" type="text" placeholder="请输入">
		</view>
		<view>
			性别 <picker style="position: absolute;right: 30rpx;" @change="genderChange" :value="state.gender" :range="basic.gender">
					<view class="picker">
						{{ state.gender ? state.gender : '请选择性别' }} >
					</view>
				  </picker>
		</view>
		<view>
			出生日期 
			<picker style="position: absolute;right: 30rpx;" mode="date" :value="state.birthday" start="1990-01-01" end="2024-12-01" @change="bindDateChange">
			    <view class="picker">
			      <view class="section__title">{{ state.birthday ? state.birthday : '请选择日期' }} > </view>
			    </view>
			  </picker>
		</view>
	</view>
	<view @click="submit" class="add-btn">提交</view>
</view>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { addStudent } from '@/api/my'
import Validator from "@/utils/validator";

const basic = {
	gender: ['男', '女'	]
}
const state = reactive({
	studentName: '',
	birthday: '',
	gender: '',
	phoneNumber: ''
})

// 保存
const submit = async () => {
  const validator = new Validator();
  validator.add(state.studentName, [{ rule: 'isEmpty', errorMsg: '请输入学生名称' }])
  validator.add(state.phoneNumber, [{ rule: 'isEmpty', errorMsg: `请输入手机号` }])
  if (validator.validate()) return
	const params = {
		...state
	}
	const addRes = await addStudent(params);
	if (addRes.code === 2000) {
		uni.showToast({
			title:'新增成功'
		})
		uni.navigateTo({
			url:'/pages/merch/merch-in'
		})
	} else {
		uni.showToast({
			title: addRes.msg,
			icon: 'error'
		})
	}
}

const genderChange = (e: any) => {
	state.gender = basic.gender[e.detail.value]
}
const bindDateChange = (e: any) => {
	state.birthday = e.detail.value
}
</script>

<style lang="scss">
.add-student{
	width: 100%;
	height: 100%;
	background-color: rgba(247, 247, 247, 1);
	.add-content{
		width: calc(100% - 60rpx);
		margin-left: 30rpx;
		border-radius: 32rpx;
		overflow: hidden;
		background-color: white;
		>view:nth-child(1) {
			height: 80rpx;
			width: 100%;
			color: rgba(51, 51, 51, 1);
			font-weight: bold;
			font-size: 32rpx;
			margin-top: 20rpx;
		}
		>view {
			display: flex;
			align-items: center;
			margin-left: 30rpx;
		}
		>view:nth-child(n + 1) {
			color: rgba(51, 51, 51, 1);
			font-size: 28rpx;
			height: 84rpx;
			position: relative;
			>view, >input{
				position: absolute;
				right: 30rpx;
				text-align: right;
				color: rgba(153, 153, 153, 1);
			}
		}
	}
	.add-btn{
		width: calc(100% - 60rpx);
		margin-left: 30rpx;
		background: linear-gradient(to right, rgba(106, 199, 254, 1), rgba(28, 162, 255, 1));
		border-radius: 50rpx;
		display: flex;
		align-items: center;
		height: 100rpx;
		justify-content: center;
		color: white;
		font-size: 32rpx;
		font-weight: bold;
		margin-top: 60rpx;
	}
}
</style>
