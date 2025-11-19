<script setup lang="ts">
import { nextTick, ref } from 'vue';

import { useAccess } from '@vben/access';

import { Card } from 'ant-design-vue';

import Table from './table.vue';

const activeKey = ref<string>('1');
const tableRef = ref<InstanceType<typeof Table> | null>(null);

// 缓存每个 Tab 的筛选项
const filterCache = ref<Record<string, Record<string, any>>>({
  '1': {},
  '2': {},
  '3': {},
});

async function handleTabChange(e: string) {
  // 保存当前 Tab 的筛选项
  if (tableRef.value?.formApi) {
    try {
      const currentValues = await tableRef.value.formApi.getValues();
      filterCache.value[activeKey.value] = currentValues || {};
    } catch (error) {
      console.error('获取表单值失败:', error);
    }
  }

  // 切换 Tab
  activeKey.value = e;

  // 恢复目标 Tab 的筛选项并重新请求
  await nextTick();
  if (tableRef.value?.formApi) {
    try {
      const cachedValues = filterCache.value[e] || {};
      await tableRef.value.formApi.setValues(cachedValues, false);
      // 设置最新提交值，确保 reload 使用正确的表单值
      tableRef.value.formApi.setLatestSubmissionValues(cachedValues);
      // 触发重新请求
      await tableRef.value.reload();
    } catch (error) {
      console.error('恢复筛选项失败:', error);
      // 如果恢复失败，仍然触发请求
      tableRef.value.reload();
    }
  }
}

const { hasAccessByCodes } = useAccess();
const hasAccess = hasAccessByCodes(['distribution:withdraw:payself']);
const tabList = [
  {
    key: '1',
    tab: '真实',
  },
  {
    key: '2',
    tab: '目标学员',
  },
  {
    disabled: !hasAccess,
    key: '3',
    tab: '企业内部',
  },
].filter((item) => !item.disabled);
</script>

<template>
  <div class="p-2">
    <Card
      :tab-list="tabList"
      :active-tab-key="activeKey"
      @tab-change="handleTabChange"
    >
      <component :is="Table" :type="activeKey" ref="tableRef" />
    </Card>
  </div>
</template>
