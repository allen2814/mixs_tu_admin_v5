<script setup lang="ts">
import { computed, ref } from 'vue';

import { useAccess } from '@vben/access';
import { Check, X } from '@vben/icons';

import { Button, InputNumber, message, Tooltip } from 'ant-design-vue';

import { updateSortApi } from '#/api';

const { authCode, field, id, path, query, row } = defineProps<{
  authCode: string[];
  field: string;
  id: number;
  path: string;
  query: (...args: any[]) => Promise<any>;
  row: Record<string, any>;
}>();

const emit = defineEmits<{
  (e: 'update:sortOrder', value: number): void;
}>();

// 使用权限
const { hasAccessByCodes } = useAccess();

const isEditing = ref(false);
const tempSortValue = ref<number>();

const startEditing = () => {
  tempSortValue.value = row[field];
  isEditing.value = true;
};

const handleSortChange = (value: number) => {
  tempSortValue.value = value;
};

const confirmSort = async () => {
  if (tempSortValue.value !== undefined) {
    emit('update:sortOrder', tempSortValue.value);
  }
  try {
    await updateSortApi({
      id,
      params: { [field]: tempSortValue.value },
      path,
    });
    isEditing.value = false;
    query();
    message.success('操作成功');
  } catch {
    message.error('操作失败');
  } finally {
    isEditing.value = false;
    query();
  }
};

const cancelSort = () => {
  tempSortValue.value = row[field];
  isEditing.value = false;
};
const value = computed(() => {
  return tempSortValue.value ?? row[field];
});
</script>

<template>
  <div>
    <template v-if="hasAccessByCodes(authCode)">
      <div class="flex items-center" v-if="isEditing">
        <InputNumber
          :value="tempSortValue"
          @change="(value) => handleSortChange(value as number)"
          @press-enter="confirmSort"
        />
        <Button type="link" size="small" class="ml-1" @click="confirmSort">
          <template #icon>
            <Check />
          </template>
        </Button>
        <Button
          type="link"
          danger
          size="small"
          class="ml-1"
          @click="cancelSort"
        >
          <template #icon>
            <X />
          </template>
        </Button>
      </div>
      <template v-else>
        <Tooltip title="点击编辑">
          <span class="sort-value-clickable" @click="startEditing">
            {{ value }}
          </span>
        </Tooltip>
      </template>
    </template>
    <template v-else>
      <span>
        {{ value }}
      </span>
    </template>
  </div>
</template>

<style scoped lang="less">
.sort-value-clickable {
  cursor: pointer;
  color: #1890ff;
}
</style>
