//cropperImg.vue
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';

import { Button } from 'ant-design-vue';
import Cropper from 'cropperjs';

import 'cropperjs/dist/cropper.css';

const props = defineProps({
  aspectRatio: {
    default: 1,
    type: Number,
  },
  autoCropArea: {
    default: 0.8,
    type: Number,
  },
  // 图片地址
  imageSrc: {
    required: true,
    type: String,
  },
  // viewMode: 视图控制
  viewMode: {
    default: 1,
    type: Number,
  },
});

// 定义方法
const emit = defineEmits(['updateImageSrc']);

const defaultOptions = {
  aspectRatio: 1,
  autoCrop: true,
  background: true,
  center: true,
  checkCrossOrigin: true,
  checkOrientation: true,
  cropBoxMovable: true,
  cropBoxResizable: true,
  guides: true,
  highlight: true,
  modal: true,
  movable: true,
  responsive: true,
  restore: true,
  rotatable: true,
  scalable: true,
  toggleDragModeOnDblclick: true,
  zoomable: true,
  zoomOnTouch: true,
  zoomOnWheel: true,
};

// 绑定图片的dom对象
const imageRef = ref(null);
let cropper = null;
// 使用Cropper构造函数创建裁剪器实例，并将图片元素和一些裁剪选项传入
onMounted(() => {
  cropper = new Cropper(imageRef.value, {
    ...defaultOptions,
    aspectRatio: props.aspectRatio,
    autoCropArea: props.autoCropArea,
    viewMode: props.viewMode,
  });
});
// 在cropImage函数中，获取裁剪后的图片数据URL，并使用emit方法触发updateImageSrc事件，
// 将裁剪后的图片数据URL传递给父组件。
const cropImage = () => {
  const canvas = cropper.getCroppedCanvas();
  const croppedImage = canvas.toDataURL();
  emit('updateImageSrc', croppedImage);
};
// 销毁
onBeforeUnmount(() => {
  cropper.destroy();
});
</script>
<template>
  <div class="flex flex-col justify-center gap-4">
    <img ref="imageRef" :src="imageSrc" alt="image" />
    <Button @click="cropImage" type="primary" class="w-1/2">确认裁剪</Button>
  </div>
</template>

<style lang="less">
.cropper-view-box,
.cropper-face {
  border-radius: 50%;
}
</style>
