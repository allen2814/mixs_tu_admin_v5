<script setup lang="ts">
import { nextTick, ref } from 'vue';

import { Card } from 'ant-design-vue';

import TableItem from './component/tableItem.vue';

const key = ref('2');
const tableRef = ref<InstanceType<typeof TableItem> | null>(null);

// 缓存每个 Tab 的筛选项
const filterCache = ref<Record<string, Record<string, any>>>({
  '1': {},
  '2': {},
});

const tabList = [
  {
    key: '2',
    tab: '实体卡',
  },
  {
    key: '1',
    tab: '虚拟卡',
  },
];

async function onTabChange(value: string) {
  // 保存当前 Tab 的筛选项
  if (tableRef.value?.formApi) {
    try {
      const currentValues = await tableRef.value.formApi.getValues();
      filterCache.value[key.value] = currentValues || {};
    } catch (error) {
      console.error('获取表单值失败:', error);
    }
  }

  // 切换 Tab
  key.value = value;

  // 恢复目标 Tab 的筛选项并重新请求
  await nextTick();
  if (tableRef.value?.formApi) {
    try {
      const cachedValues = filterCache.value[value] || {};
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
</script>

<template>
  <div class="p-2">
    <Card :tab-list="tabList" :active-tab-key="key" @tab-change="onTabChange">
      <component :is="TableItem" :active-key="key" ref="tableRef" />
    </Card>
  </div>
</template>
