<script lang="ts" setup>
import { computed, ref, watch } from 'vue';

import { InputNumber, Select } from 'ant-design-vue';

const props = withDefaults(defineProps<{ modelValue?: [string, number] }>(), {
  modelValue: () => ['add', 0] as [string, number],
});

const emit = defineEmits<{
  blur: [];
  change: [value: [string, number]];
  'update:modelValue': [value: [string, number]];
}>();

const current = computed(() => props.modelValue ?? ['add', 0]);

// 用本地 ref 绑定 Select，表单值变化时同步进来
const selectValue = ref(current.value[0]);
watch(
  () => current.value[0],
  (v) => {
    selectValue.value = v;
  },
  { immediate: true },
);

function updateModel(type: string, num: number) {
  const next: [string, number] = [type, num];
  emit('update:modelValue', next);
  emit('change', next);
}

function onSelectChange() {
  updateModel(selectValue.value, current.value[1]);
}

const numberValue = computed({
  get: () => current.value[1],
  set: (val: null | number) => {
    updateModel(current.value[0], val ?? 0);
  },
});
</script>
<template>
  <div class="flex w-full gap-1">
    <Select
      v-model:value="selectValue"
      class="w-[150px]"
      placeholder="类型"
      :class="{ 'valid-success': !!selectValue }"
      :options="[
        { label: '增加', value: 'add' },
        { label: '减少', value: 'reduce' },
      ]"
      @blur="emit('blur')"
      @change="onSelectChange"
    />
    <InputNumber
      v-model:value="numberValue"
      class="w-[150px]"
      placeholder="输入数量"
      :min="0"
      :class="{ 'valid-success': numberValue != null }"
      @blur="emit('blur')"
    />
  </div>
</template>
