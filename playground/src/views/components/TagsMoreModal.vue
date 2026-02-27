<script lang="ts" setup>
import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { Tag } from 'ant-design-vue';

const data = ref<{ tags?: string | string[]; title?: string }>({});

const tagList = computed(() => {
  const raw = data.value.tags;
  if (Array.isArray(raw)) return raw;
  if (typeof raw === 'string' && raw)
    return raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  return [];
});

const modalTitle = computed(() => data.value.title ?? '全部标签');

const [Modal, modalApi] = useVbenModal({
  draggable: true,
  onCancel() {
    modalApi.close();
  },
  onOpenChange: (isOpen: boolean) => {
    if (isOpen) {
      const init = modalApi.getData<{
        tags?: string | string[];
        title?: string;
      }>();
      data.value = init ?? {};
    }
  },
  showConfirmButton: false,
});
</script>

<template>
  <Modal destroy-on-close :title="modalTitle" class="w-[480px]">
    <div class="max-h-[60vh] overflow-y-auto py-2">
      <div v-if="tagList.length > 0" class="flex flex-wrap gap-2">
        <Tag
          v-for="(name, index) in tagList"
          :key="index"
          color="#f9778e"
          class="!mr-0 !mt-1"
        >
          {{ name }}
        </Tag>
      </div>
      <div v-else class="text-gray-400">暂无标签</div>
    </div>
  </Modal>
</template>
