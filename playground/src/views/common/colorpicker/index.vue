<script lang="ts" setup>
import { ref, watch } from 'vue';

import { extractRgbValues } from './utils';

const props = defineProps<{
  coverColor: string;
}>();

const emit = defineEmits(['change']);

const defaultValue = ref(props.coverColor);

// 监听 props 变化来更新颜色
watch(
  () => props.coverColor,
  (newColor) => {
    if (newColor) {
      defaultValue.value = newColor;
    }
  },
  { immediate: true },
);

const updatePureColor = (newColor: string) => {
  const color = extractRgbValues(newColor);
  emit('change', color);
};
</script>

<template>
  <div class="flex w-full gap-1">
    <color-picker
      v-model:pure-color="defaultValue"
      picker-type="chrome"
      format="rgb"
      :debounce="200"
      @update:pure-color="updatePureColor"
    />
  </div>
</template>
