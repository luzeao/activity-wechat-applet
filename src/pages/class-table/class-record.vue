<template>
	<navigationBar :background="'#ffffff'" :title="'上课记录'"></navigationBar>
	<view class="class-record">
		<view class="record-header">
			<image src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/tabs/icon_my_ac.png"></image>
			<view>
				<view>
					<text>{{ state.details.coursePackageName }}</text>
					<text>第{{ state.details.classTimes }}课时</text>
				</view>
				<view>{{ state.details.scheduleDate }}  {{ state.details.startTime + '-' + state.details.endTime }}</view>
			</view>
		</view>
		<view class="record-imgs">
			<image src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/class/icon_bg.png"></image>
			<image src="https://qiezi-yk.oss-cn-shanghai.aliyuncs.com/customer-applet/static/class/icon_bg.png"></image>
		</view>
		<view class="record-comment">
			<view class="comment-record">
				<view>
					<image :src="state.details.commenterAvatarUrl"></image>
					<view>李潇潇同学</view>
				</view>
				<view>{{ state.details.commentContent }}</view>
				<view>{{ state.details.commenter }}</view>
			</view>
		</view>
		<view class="record-share">
			<button open-type="share">
				分享
			</Button>
		</view>
	</view>
</template>

<script setup lang="ts">
import { onLoad, onShareAppMessage } from '@dcloudio/uni-app';
import { reactive } from 'vue';
import { getClassScheduleRecords } from '@/api/my';

const state = reactive({ 
	queryData: {},
	details:{}
}) as any;
onLoad((query) => {
	state.queryData = query;
	init()
})

const init = async () => {
	const res = await getClassScheduleRecords({ scheduleId:state.queryData.scheduleId, studentId: state.queryData.studentId   })
	state.details = res.data ||{};
}

onShareAppMessage(() => {
	return {
	  title: state.details.coursePackageName,
	  path: `/pages/class-table/class-record`
	}
})
</script>

<style lang="scss">
.class-record{
	width: 100%;
	padding-bottom: 180rpx;
	overflow-y: auto;
	background-color: #F7F7F7;
	.record-header{
		display: flex;
		width: 100%;
		height: 192rpx;
		display: flex;
		align-items: center;
		border-radius: 32rpx;
		background-color: white;
		image{
			width: 120rpx;
			height: 132rpx;
			border-radius: 32rpx;
			margin-left: 30rpx;
		}
		>view{
			margin-left: 30rpx;
			>view{
				>text:nth-child(1) {
					color: #222222;
					font-weight: bold;
					font-size: 32rpx;
				}
				>text:nth-child(2) {
					color: #1CA2FF;
					font-size: 26rpx;
					padding: 0 6rpx;
					border-radius: 8rpx;
					margin-left: 20rpx;
					background-color: rgba(28, 162, 255, 0.15);
				}
			}
			>view:nth-child(2) {
				margin-top: 20rpx;
				color: rgba(153, 153, 153, 1);
				font-size: 24rpx;
			}
		}
	}
	.record-imgs{
		width: 100%;
		margin-top: 20rpx;
		background-color: white;
		overflow: hidden;
		border-radius: 20rpx;
		image{
			width: calc(100% - 60rpx);
			min-height: 460rpx;
			margin-left: 30rpx;
			border-radius: 32rpx;
			margin-top: 40rpx;
		}
		image:last-child{
			margin-bottom: 40rpx;
		}
	}
	.record-comment{
		border-radius: 32rpx;
		background-color: white;
		width: 100%;
		margin-top: 40rpx;
		.comment-record{
			padding: 30rpx;
			>view:nth-child(1) {
				display: flex;
				align-items: center;
				image{
					width: 64rpx;
					height: 64rpx;
					border-radius: 50%;
					margin-right: 20rpx;
				}
				>view{
					color: rgba(34, 34, 34, 1);
					font-weight: bold;
					font-size: 28rpx;
				}
			}
			>view:nth-child(2) {
				color: rgba(102, 102, 102, 1);
				margin-top: 20rpx;
				font-size: 26rpx;
				
			}
			>view:nth-child(3) {
				color: rgba(102, 102, 102, 1);
				font-size: 28rpx;
				margin-top: 40rpx;
				text-align: right;
				
			}
		}
	}
	.record-share{
		height: 140rpx;
		width: 100%;
		position: fixed;
		background-color: white;
		bottom: 0;
		>button{
			width: calc(100% - 60rpx);
			margin-left: 30rpx;
			color: white;
			height: 100rpx;
			display: flex;
			align-items: center;
			margin-top: 20rpx;
			font-size: 32rpx;
			border-radius: 50rpx;
			justify-content: center;
			color: white;
			background: linear-gradient(to right, rgba(106, 199, 254, 1), rgba(28, 162, 255, 1));
		}
	}
}       
</style>
