<script lang="ts" setup>
import { Select, TimePicker } from 'ant-design-vue';

const emit = defineEmits(['blur', 'change']);

const modelValue = defineModel<[string | undefined, string | undefined]>({
  default: () => [undefined, undefined],
});
const weekOption = [
  { label: '每周一', value: '1' },
  { label: '每周二', value: '2' },
  { label: '每周三', value: '3' },
  { label: '每周四', value: '4' },
  { label: '每周五', value: '5' },
  { label: '每周六', value: '6' },
  { label: '每周日', value: '7' },
];

function onChange() {
  emit('change', modelValue.value);
}
</script>
<template>
  <div class="flex w-full gap-1">
    <Select
      v-model:value="modelValue[0]"
      class="w-[200px]"
      placeholder="周期"
      allow-clear
      :class="{ 'valid-success': !!modelValue[0] }"
      :options="weekOption"
      @blur="emit('blur')"
      @change="onChange"
    />
    <TimePicker
      class="w-[150px]"
      v-model:value="modelValue[1]"
      @change="onChange"
      @blur="emit('blur')"
      :class="{ 'valid-success': modelValue[1] }"
      format="HH:mm"
      value-format="HH:mm"
    />
  </div>
</template>
