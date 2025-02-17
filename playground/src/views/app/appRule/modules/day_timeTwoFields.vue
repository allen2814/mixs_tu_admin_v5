<script lang="ts" setup>
import { InputNumber, Select } from 'ant-design-vue';

const emit = defineEmits(['blur', 'change']);

const modelValue = defineModel<[string, string]>({
  default: () => [1, 1],
});

function onChange() {
  emit('change', modelValue.value);
}
</script>
<template>
  <div class="flex w-full gap-1">
    <InputNumber
      class="w-[200px]"
      v-model:value="modelValue[0]"
      placeholder="输入时长数"
      @change="onChange"
      @blur="emit('blur')"
      :class="{ 'valid-success': !!modelValue[0] }"
    />
    <Select
      v-model:value="modelValue[1]"
      class="w-[200px]"
      placeholder="类型"
      allow-clear
      :class="{ 'valid-success': !!modelValue[1] }"
      :options="[
        {
          label: '天',
          value: 1,
        },
        {
          label: '小时',
          value: 2,
        },
        {
          label: '分钟',
          value: 3,
        },
      ]"
      @blur="emit('blur')"
      @change="onChange"
    />
  </div>
</template>
