<template>
	
  <view class="home"></view>
	<view class="bottom">
		<u-icon
		  label="扫码点餐"
		  size="80"
		  name="scan"
			label-pos="bottom"
			color="white"
			label-color="white"
			label-size="24"
			@click="funcScan"
		></u-icon>
	</view>
</template>

<script setup>
	import { ref } from 'vue'
	const funcScan = async () => {
		console.log(111);
		uni.switchTab({
			url: '/pages/order/order'
		})
		// uni.$u.showToast({
		//   title: "全局提示",
		// });
		// 只允许通过相机扫码
		// uni.scanCode({
		// 	onlyFromCamera: true,
		// 	success: function (res) {
		// 		console.log('条码类型：' + res.scanType);
		// 		console.log('条码内容：' + res.result);
		// 	}
		// });
	}
</script>

<style lang="scss">
	.home{
		width: 100vw;
		height: 100vh;
		background: linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.8), rgba(0,0,0,1));
		background-image: url('http://img.sunnystudio.site/bg/order.jpg');
		background-size: cover;
		background-position: center;
		
	}
		
	.bottom{
		display: flex;
		align-items: flex-end;
		justify-content: center;
		padding-bottom: 15vh;
		
		
		position: absolute;
		left: 0;
		bottom: 0;
		width: 100vw;
		height: 100vh; // 只覆盖底部区域，可根据需要调整高度
		z-index: 99;
		// pointer-events: none;
		background: linear-gradient(
				to top,
				rgba(0, 0, 0, 1) 0%,
				rgba(0, 0, 0, 1) 20%,
				rgba(0, 0, 0, 0.8) 30%,
				rgba(0, 0, 0, 0.6) 40%,
				rgba(0, 0, 0, 0.4) 50%,
				rgba(0, 0, 0, 0.2) 60%,
				rgba(0, 0, 0, 0) 70%,

		);
	}
</style>
