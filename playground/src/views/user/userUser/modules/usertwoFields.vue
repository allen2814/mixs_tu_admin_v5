<script lang="ts" setup>
import { InputNumber, Select } from 'ant-design-vue';

const emit = defineEmits(['blur', 'change']);

const modelValue = defineModel<[string, string]>({
  default: () => ['add', 0],
});

function onChange() {
  emit('change', modelValue.value);
}
</script>
<template>
  <div class="flex w-full gap-1">
    <Select
      v-model:value="modelValue[0]"
      class="w-[150px]"
      placeholder="类型"
      :class="{ 'valid-success': !!modelValue[0] }"
      :options="[
        {
          label: '增加',
          value: 'add',
        },
        {
          label: '减少',
          value: 'reduce',
        },
      ]"
      @blur="emit('blur')"
      @change="onChange"
    />
    <InputNumber
      class="w-[150px]"
      v-model:value="modelValue[1]"
      placeholder="输入数量"
      :min="0"
      @change="onChange"
      @blur="emit('blur')"
      :class="{ 'valid-success': !!modelValue[1] }"
    />
  </div>
</template>
