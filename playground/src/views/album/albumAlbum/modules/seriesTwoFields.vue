<script lang="ts" setup>
import type { SelectOption } from '@vben/types';

import { onMounted, ref } from 'vue';

import { useDebounceFn } from '@vueuse/core';
import { Input, Select } from 'ant-design-vue';

import { getAlbumSeriesListApi } from '#/api';

const emit = defineEmits(['blur', 'change']);

const modelValue = defineModel<[number | string | undefined, string]>({
  default: () => [undefined, ''],
});
const series = ref<SelectOption[]>([]);
const searchKeyword = ref<string>('');

// 防抖搜索函数，500毫秒延迟
const debouncedSearch = useDebounceFn(async (keyword: string) => {
  try {
    const result = await getAlbumSeriesListApi({ keyword });
    series.value = Array.isArray(result) ? result : [];
  } catch (error) {
    console.error('搜索剧集失败:', error);
    series.value = [];
  }
}, 500);

// 搜索处理函数
function handleSearch(value: string) {
  searchKeyword.value = value;
  debouncedSearch(value);
}

onMounted(async () => {
  try {
    const result = await getAlbumSeriesListApi({});
    series.value = Array.isArray(result) ? result : [];
  } catch (error) {
    console.error('获取剧集列表失败:', error);
    series.value = [];
  }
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
