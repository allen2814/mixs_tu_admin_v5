<script lang="ts" setup>
import { computed, ref } from 'vue';

import { Badge, Image } from 'ant-design-vue';

defineOptions({ name: 'TableImage' });

const props = defineProps({
  // fallback,加载失败显示图像占位符。
  fallback: {
    default: '',
    type: String,
  },
  imgList: {
    default: () => [],
    type: [Array, String],
  },
  // 图片间距
  margin: {
    default: 4,
    type: Number,
  },
  // 简单模式下是否显示图片数量的badge
  showBadge: {
    default: false,
    type: Boolean,
  },
  // 是否简单显示（只显示第一张图片）
  simpleShow: {
    default: false,
    type: Boolean,
  },
  size: {
    default: 40,
    type: Number,
  },
});
const visible = ref(false);
const getImgList = computed(() => {
  if (Array.isArray(props.imgList)) {
    return props.imgList;
  } else if (typeof props.imgList === 'string') {
    return props.imgList.split(',').filter(Boolean);
  }
  return [];
});
const getBadgeCount = computed(() => {
  return getImgList.value.length;
});
</script>
<template>
  <Badge :count="getBadgeCount" v-if="getBadgeCount">
    <Image
      :preview="{ visible: false }"
      :width="100"
      :src="getImgList[0] as string"
      @click="visible = true"
    />
  </Badge>
  <div style="display: none">
    <Image.PreviewGroup
      :preview="{ visible, onVisibleChange: (vis) => (visible = vis) }"
    >
      <Image
        v-for="img in getImgList"
        :key="img as string"
        :src="img as string"
        :width="size"
      />
    </Image.PreviewGroup>
  </div>
</template>
