<script lang="ts" setup>
import { computed } from 'vue';

import { Input } from 'ant-design-vue';

interface Props {
  code?: string;
  label: string;
  url?: string;
}

const props = defineProps<Props>();

const emit = defineEmits(['update:code', 'update:url', 'change']);

const urlValue = computed({
  get: () => props.url || '',
  set: (val) => {
    emit('update:url', val);
    emit('change', { code: props.code, url: val });
  },
});

const codeValue = computed({
  get: () => props.code || '',
  set: (val) => {
    emit('update:code', val);
    emit('change', { code: val, url: props.url });
  },
});
</script>
<template>
  <div class="flex items-center gap-3">
    <div class="flex-1">
      <Input
        v-model:value="urlValue"
        :placeholder="`请输入${label}地址`"
        allow-clear
        size="large"
        @change="emit('change', { code: codeValue, url: urlValue })"
      />
    </div>
    <div class="w-36">
      <Input
        v-model:value="codeValue"
        placeholder="提取码（可选）"
        allow-clear
        size="large"
        @change="emit('change', { code: codeValue, url: urlValue })"
      />
    </div>
  </div>
</template>
