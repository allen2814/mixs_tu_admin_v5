import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Tooltip } from 'ant-design-vue';

import { renderTag } from '#/views/common/tag';

export const columns = [
  {
    cellRender: {
      name: 'CellInfoItems',
      items: [
        {
          label: '姓名',
          value: 'account.real_name',
        },
        {
          label: '手机',
          value: 'spread.mobile',
        },
        {
          label: 'ID',
          value: 'user_id',
        },
      ],
    },
    field: 'spread.nickname',
    fixed: 'left',
    title: '达人信息',
    width: 200,
  },
  {
    field: 'transaction_id',
    title: '交易流水号',
    width: 200,
  },
  {
    field: 'account_type',
    formatter: ({ row }) => {
      if (!row.account_type) {
        return '';
      }
      return row.account_type === 1 ? '支付宝' : '银行卡';
    },
    title: '到账方式',
    width: 200,
  },
  {
    field: 'account',
    slots: {
      default: 'accountInfo',
    },
    title: '到账信息',
    width: 300,
  },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const textMap = {
          1: '提现成功',
          2: '提现失败',
          3: '已取消',
          4: '审核成功-待打款',
        };
        const colorMap = {
          1: 'success',
          2: 'error',
          3: 'default',
          4: 'warning',
        };
        const tag = renderTag(row.status, textMap, colorMap);
        // 如果是提现失败，用Tooltip包裹Tag显示原因
        if (row.status === 2 && row.review_remark) {
          return h(
            Tooltip,
            { title: row.review_remark },
            {
              default: () => tag,
            },
          );
        }
        return tag;
      },
    },
    title: '状态',
    width: 200,
  },
  {
    field: 'apply_amount',
    formatter: ({ row }) => {
      return Number(row.apply_amount / 100).toFixed(2);
    },
    title: '申请提现金额',
    width: 200,
  },
  {
    field: 'actual_amount',
    formatter: ({ row }) => {
      return Number(row.actual_amount / 100).toFixed(2);
    },
    title: '实际到账金额',
    width: 200,
  },
  {
    field: 'fee',
    formatter: ({ row }) => {
      return Number(row.fee / 100).toFixed(2);
    },
    title: '手续费',
    width: 200,
  },
  {
    field: 'tax',
    formatter: ({ row }) => {
      return Number(row.tax / 100).toFixed(2);
    },
    title: '个人扣税',
    width: 200,
  },
  {
    field: 'review_time',
    title: '审核时间',
    width: 200,
  },
  {
    field: 'review_remark',
    title: '审核备注',
    width: 200,
  },
  {
    field: 'reconciliation_status',
    formatter: ({ row }) => {
      const statusMap = {
        0: '未对账',
        1: '对账成功',
        2: '对账失败',
      };
      return statusMap[row.reconciliation_status as keyof typeof statusMap];
    },
    title: '对账状态',
    width: 200,
  },
  {
    field: 'reconciliation_time',
    title: '对账时间',
    width: 200,
  },
  {
    field: 'reconciliation_remark',
    title: '对账备注',
    width: 200,
  },
  {
    field: 'action',
    fixed: 'right',
    slots: {
      default: 'action',
    },
    title: '操作',
    width: 200,
  },
] as VxeGridProps['columns'];
