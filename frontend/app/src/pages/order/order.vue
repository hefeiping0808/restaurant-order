<template>
	
  <view class="container">
		<view>
			<u-notice-bar :text="dataNotice"></u-notice-bar>
			<view class="info">
				<u-avatar :src="dataIcon" class="icon" size="80"></u-avatar>
				<view class="title">
					晴天小店
				</view>
			</view>
		</view>
		
		<view class="list">
			<u-sidebar value="dataCategoryActive" @change="funcCategoryChange">
					<u-sidebar-item :label="item.label" :value="item.value" v-for="(item, index) in dataCategory" :key="index"/>
			</u-sidebar>
				
				<view class="content">
					
				</view>
		</view>
	</view>
</template>

<script setup>
	import { ref } from 'vue';
	// 商户头像
	const dataIcon = ref('http://img.sunnystudio.site/sunnystudio.jpg');
	// 公告
	const dataNotice = ref('测试测试 ');
	// 分类
	const dataCategory = ref([
		{ value: 'remen', label: '热门' }, { value: 'sucai', label: '素菜' }, 
		{ value: 'kaochuan', label: '烤串' }, { value: 'jiushui', label: '酒水' }, { value: 'shenghao', label: '生蚝' }, 
	]);
	// 
	const dataCategoryActive = ref(0);

	// 切换分类回调
	const funcCategoryChange = (item) => {
		console.log('切换到:', item)
		// 这里可以加载对应分类的数据
	}
</script>

<style lang="scss" scoped>
	.container{
		height: 100vh;
		width: 100vw;
		display: flex;
		flex-direction: column;
		// 分类列表
		.list {
			display: flex;
			flex: 1;
		}
		// 顶部信息
		.info{
			padding: 2rem;
			height: 10vh;
			display: flex;
			background-color: aliceblue;
			.icon{
				height: 100%;
				width: 20vw;
			}
			.title{
				flex: 1;
			}
		}
	}


	.sidebar {
		width: 200px;
	}

	.content {
		flex: 1;
		padding: 20px;
	}
</style>
