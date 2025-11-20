<script setup lang="ts">
import type { DistributionWithdrawInfo } from './typings';

import type { VbenFormProps } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Page, useVbenModal } from '@vben/common-ui';

import { Alert, Button } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getDistributionWithdrawListApi } from '#/api';
import { useActivatedReload } from '#/utils';

import ExtraModal from './components/modal.vue';
import { filterSchema } from './formData';
import { columns } from './tableData';

const { type } = defineProps<{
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
  row: DistributionWithdrawInfo & { account?: any; account_type?: number },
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

const gridOptions: VxeGridProps<DistributionWithdrawInfo> = {
  columns,
  height: 'auto',
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        const params = {
          page: page.currentPage,
          pageSize: page.pageSize,
          ...formValues,
          type,
        };
        const res = await getDistributionWithdrawListApi(params);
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

const openModal = (row?: DistributionWithdrawInfo) => {
  modalApi.setData({
    reload: gridApi.query,
    row,
  });
  modalApi.open();
};

// 组件激活时（keep-alive 切换回来时）重新请求数据
useActivatedReload(gridApi);
</script>

<template>
  <Page auto-content-height>
    <Alert
      message="注意！"
      description="往期学员打款仅需计算个税，无须真实打款操作！！！"
      type="error"
      show-icon
      v-if="type === '3'"
    />
    <Grid>
      <template #accountInfo="{ row }">
        <component :is="() => renderAccountInfo(row)" />
      </template>
      <template #action="{ row }">
        <Button
          type="link"
          class="anticon"
          :disabled="row.status === 1"
          @click="openModal(row)"
          v-access:code="['distribution:withdraw:update']"
        >
          {{ row.status === 1 ? '已打款' : '打款' }}
        </Button>
      </template>
    </Grid>
    <Modal />
  </Page>
</template>

<style scoped lang="less">
.anticon {
  font-weight: 550;
  font-size: 15px;
}
</style>
