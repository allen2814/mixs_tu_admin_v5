<script setup lang="ts">
import type { DistributionCheckInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Page, useVbenDrawer, useVbenModal } from '@vben/common-ui';

import { Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionCheckListApi } from '#/api';
import { createTabTableReload, useActivatedReload } from '#/utils';

import ExtraDrawer from './components/drawer.vue';
import ExtraModal from './components/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const props = defineProps<{
  type: string;
}>();

function getDeepValue(row: any, field: string) {
  const arr = field.split('.');
  if (Array.isArray(arr)) {
    let lastAcc = row;
    for (const key of arr) {
      if (lastAcc && key in lastAcc) {
        lastAcc = lastAcc[key];
      } else {
        return { value: '' };
      }
    }
    return { value: lastAcc };
  }
  return { value: row[field] };
}

function renderAccountInfo(
  row: DistributionCheckInfo & { account?: any; account_type?: number },
) {
  if (!row.account) {
    return h('div', { class: 'text-center' }, '');
  }

  const items: Array<{ label: string; value: string }> = [];

  if (row.account_type === 1) {
    // 支付宝
    items.push({
      label: '支付宝',
      value: 'account.alipay',
    });
  } else {
    // 银行卡
    if (row.account.bank_account_number) {
      items.push({
        label: '卡号',
        value: 'account.bank_account_number',
      });
    }
    if (row.account.bank_name) {
      items.push({
        label: '银行',
        value: 'account.bank_name',
      });
    }
    if (row.account.real_name) {
      items.push({
        label: '姓名',
        value: 'account.real_name',
      });
    }
    if (row.account.sub_bank_name) {
      items.push({
        label: '支行',
        value: 'account.sub_bank_name',
      });
    }
  }

  return h(
    'div',
    { class: 'text-center' },
    items.map((item) => {
      const deepValue = getDeepValue(row, item.value);
      return h('div', {}, [
        h('span', { class: 'text-gray-400' }, `${item.label}: `),
        h('span', { class: 'whitespace-pre-wrap' }, deepValue.value || ''),
      ]);
    }),
  );
}

const formOptions: VbenFormProps = {
  collapsed: false,
  schema: filterSchema,
  showCollapseButton: true,
  submitOnEnter: true,
};

const gridOptions: VxeGridProps<DistributionCheckInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const params = {
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
          type: props.type,
        };
        const res = await getDistributionCheckListApi(params);
        return res;
      },
    },
    sort: true,
  },
};
const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

const [Modal, modalApi] = useVbenModal({
  connectedComponent: ExtraModal,
});

const [Drawer, drawerApi] = useVbenDrawer({
  connectedComponent: ExtraDrawer,
});

const openModal = (row?: DistributionCheckInfo) => {
  modalApi.setData({
    reload: gridApi.query,
    row,
  });
  modalApi.open();
};

const openDrawer = (row?: DistributionCheckInfo) => {
  drawerApi.setData({
    reload: gridApi.query,
    row,
  });
  drawerApi.open();
};

const reloadOnTabChange = createTabTableReload(gridApi);
useActivatedReload(gridApi);

defineExpose({
  reload: gridApi.query,
  reloadOnTabChange,
});
</script>

<template>
  <Page auto-content-height>
    <Grid>
      <template #accountInfo="{ row }">
        <component :is="() => renderAccountInfo(row)" />
      </template>
      <template #action="{ row }">
        <Button type="link" class="anticon" @click="openDrawer(row)">
          订单查看
        </Button>
        <Button
          type="link"
          class="anticon"
          :disabled="row.reconciliation_status !== 0"
          @click="openModal(row)"
          v-access:code="['distribution:withdrawCheck:check']"
        >
          {{ row.reconciliation_status === 0 ? '审核' : '已审核' }}
        </Button>
      </template>
    </Grid>
    <Modal />
    <Drawer />
  </Page>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
