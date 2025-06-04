<script setup lang="ts">
import type { VbenFormProps } from '@vben/common-ui';

import type { AppRulesInfo } from './typings';

import type { VxeGridProps } from '#/adapter/vxe-table';

import { useRouter } from 'vue-router';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getAppRulesListApi } from '#/api';

import { filterSchema } from './formData';
import { columns } from './tableData';

const router = useRouter();

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<AppRulesInfo> = {
  columns,
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const result = await getAppRulesListApi({
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
        });

        return result;
      },
    },
  },
};

const [Grid] = useVbenVxeGrid({ formOptions, gridOptions });

// 编辑规则 - 跳转到配置详情页
const handleEditRule = (row: AppRulesInfo) => {
  router.push({
    name: 'AppRulesDetail',
    params: {
      activeKey: row.recharge_type?.toString() || '1',
      configName: row.name || '',
      ruleId: row.id?.toString() || '',
      ruleModule: JSON.stringify(row.rule_module || {}),
    },
  });
};

// 创建新规则 - 跳转到配置页面
const handleCreateRule = () => {
  router.push({
    name: 'AppRulesConfig',
    params: {
      activeKey: '1', // 默认选择第一个tab
    },
  });
};
</script>

<template>
  <div class="p-2">
    <Page auto-content-height>
      <Grid>
        <template #toolbar-tools>
          <Button type="primary" @click="handleCreateRule"> 创建规则 </Button>
        </template>
        <template #action="{ row }">
          <Button
            key="list-app-activity-update"
            class="anticon"
            type="link"
            @click="handleEditRule(row)"
            v-access:code="['featured:activity:update']"
          >
            编辑
          </Button>
        </template>
      </Grid>
    </Page>
  </div>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
