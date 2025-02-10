<script lang="ts" setup>
import type { SelectOption } from '@vben/types';

import { onMounted, ref } from 'vue';

import { Input, Select } from 'ant-design-vue';

import { getAlbumSeriesListApi } from '#/api';

const emit = defineEmits(['blur', 'change']);

const modelValue = defineModel<[string, string]>({
  default: () => [undefined, undefined],
});
const series = ref<SelectOption[]>([]);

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
      :class="{ 'valid-success': !!modelValue[0] }"
      :options="series"
      @blur="emit('blur')"
      @change="onChange"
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
