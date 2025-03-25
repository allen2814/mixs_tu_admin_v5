<script lang="ts" setup>
import { InputNumber } from 'ant-design-vue';

const emit = defineEmits(['blur', 'change']);

const modelValue = defineModel<[string | undefined, string | undefined]>({
  default: () => [undefined, undefined],
});

function onChange() {
  emit('change', modelValue.value);
}
</script>
<template>
  <div class="flex w-full gap-1">
    <div class="flex items-center">
      <InputNumber
        class="w-[150px]"
        v-model:value="modelValue[0]"
        placeholder="输入年"
        @change="onChange"
        @blur="emit('blur')"
        :class="{ 'valid-success': !!modelValue[0] }"
      />
      <span class="ml-1">年</span>
    </div>
    <div class="flex items-center">
      <InputNumber
        class="w-[150px]"
        v-model:value="modelValue[1]"
        placeholder="输入月"
        @change="onChange"
        @blur="emit('blur')"
        :class="{ 'valid-success': !!modelValue[1] }"
      />
      <span class="ml-1">月</span>
    </div>
  </div>
</template>
