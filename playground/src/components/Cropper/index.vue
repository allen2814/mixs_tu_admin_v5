<script setup>
import { ref } from 'vue';

import CropperImg from './CropperImg.vue';

const imageSrc = ref(
  'https://cdn.tehub.com/uploads/bCChGvhsbU/u/avatar/a2885f74-5400-48a1-fa93-a0bbdb7bddd6.jpeg?imageView2/1/w/200/h/200/q/100',
);
const imageNew = ref();

const updateImageSrc = (updateImageSrc) => {
  imageNew.value = updateImageSrc;
};
</script>
<template>
  <div class="flex w-full justify-center gap-4 bg-slate-100">
    <CropperImg :image-src="imageSrc" @update-image-src="updateImageSrc" />
    <div class="flex items-center">
      <img :src="imageNew" alt="" class="h-20 w-20 rounded-full" />
    </div>
  </div>
</template>
