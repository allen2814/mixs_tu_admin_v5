<script lang="ts" setup>
import { computed } from 'vue';

import { Input, message } from 'ant-design-vue';

interface Props {
  code?: string;
  label: string;
  url?: string;
}

const props = defineProps<Props>();

const emit = defineEmits(['update:code', 'update:url', 'change']);

// 检查 URL 是否包含 query 参数
const hasQueryParams = (url: string): boolean => {
  if (!url) return false;
  return url.includes('?');
};

// 移除 URL 中的 query 参数（? 及其后面的内容）
const removeQueryParams = (url: string): string => {
  if (!url) return url;
  const index = url.indexOf('?');
  if (index !== -1) {
    return url.slice(0, index);
  }
  return url;
};

const urlValue = computed({
  get: () => props.url || '',
  set: (val) => {
    // 检查是否包含 query 参数
    if (hasQueryParams(val)) {
      message.warning(
        `${props.label}地址不能包含查询参数（?及后面的内容），已自动移除`,
      );
    }
    // 自动移除 query 参数
    const cleanedUrl = removeQueryParams(val);
    emit('update:url', cleanedUrl);
    emit('change', { code: props.code, url: cleanedUrl });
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
        @blur="
          () => {
            // 确保在失焦时也清理 query 参数
            if (hasQueryParams(urlValue)) {
              message.warning(
                `${props.label}地址不能包含查询参数（?及后面的内容），已自动移除`,
              );
            }
            const cleanedUrl = removeQueryParams(urlValue);
            if (cleanedUrl !== urlValue) {
              emit('update:url', cleanedUrl);
              emit('change', { code: codeValue, url: cleanedUrl });
            }
          }
        "
        @change="emit('change', { code: codeValue, url: urlValue })"
      />
    </div>
    <div class="w-40">
      <Input
        v-model:value="codeValue"
        placeholder="请输入提取码"
        allow-clear
        size="large"
        @change="emit('change', { code: codeValue, url: urlValue })"
      />
    </div>
  </div>
</template>
