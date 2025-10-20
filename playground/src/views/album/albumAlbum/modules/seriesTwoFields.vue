<script lang="ts" setup>
import type { SelectOption } from '@vben/types';

import { onMounted, ref } from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Input, Select } from 'ant-design-vue';

import { getAlbumSeriesListApi } from '#/api';

const emit = defineEmits(['blur', 'change']);

const modelValue = defineModel<[string, string]>({
  default: () => [undefined, undefined],
});
const series = ref<SelectOption[]>([]);
const searchKeyword = ref<string>('');

// 防抖搜索函数，500毫秒延迟
const debouncedSearch = useDebounceFn(async (keyword: string) => {
  try {
    series.value = await getAlbumSeriesListApi({ keyword });
  } catch (error) {
    console.error('搜索剧集失败:', error);
  }
}, 500);

// 搜索处理函数
function handleSearch(value: string) {
  searchKeyword.value = value;
  debouncedSearch(value);
}

onMounted(async () => {
  series.value = await getAlbumSeriesListApi({});
});

function onChange() {
  emit('change', modelValue.value);
}
</script>
<template>
  <div class="flex w-full gap-1">
    <Select
      v-model:value="modelValue[0]"
      class="w-[200px]"
      placeholder="剧集"
      allow-clear
      show-search
      :filter-option="false"
      :class="{ 'valid-success': !!modelValue[0] }"
      :options="series"
      @blur="emit('blur')"
      @change="onChange"
      @search="handleSearch"
    />
    <Input
      class="w-[150px]"
      v-model:value="modelValue[1]"
      placeholder="输入季"
      @change="onChange"
      @blur="emit('blur')"
      :class="{ 'valid-success': !!modelValue[1] }"
    />
  </div>
</template>
