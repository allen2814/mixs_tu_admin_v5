import type { VxeGridProps } from '#/adapter/vxe-table';

import { h } from 'vue';

import { Badge, Tag } from 'ant-design-vue';

export const columns = [
  {
    cellRender: {
      name: 'CellUserInfo',
      items: [
        {
          label: 'ID',
          value: 'user_id',
        },
        {
          label: '手机号',
          value: 'name',
        },
        {
          label: '昵称',
          value: 'nickname',
        },
      ],
    },
    field: 'user_info',
    fixed: 'left',
    title: '用户信息',
    width: 200,
  },
  {
    cellRender: {
      name: 'CellInfoItems',
      items: [
        {
          label: 'IP地址',
          value: 'ip',
        },
        {
          label: '归属地',
          value: 'ip_address',
        },
      ],
    },
    field: 'ip',
    fixed: 'left',
    title: 'IP地址',
    width: 200,
  },
  {
    field: 'status',
    slots: {
      default: ({ row }) => {
        const text = row.status === 1 ? '已支付' : '未支付';
        const color = row.status === 1 ? 'green' : 'red';
        return h(Tag, { color }, () => text);
      },
    },
    title: '订单状态',
    width: 100,
  },
  {
    field: 'pay_type',
    slots: {
      default: ({ row }) => {
        const text = {
          1: '微信',
          2: '微信扫码',
          3: '支付宝',
          4: '苹果内购',
        };
        const color = {
          1: 'green',
          2: 'red',
          3: 'blue',
          4: 'purple',
        };
        return h(Badge, {
          color: color[row.pay_type as keyof typeof color],
          text: text[row.pay_type as keyof typeof text],
        });
      },
    },
    title: '支付渠道',
    width: 100,
  },
  {
    field: 'rule_type_id',
    slots: {
      default: ({ row }) => {
        const values = row.rule?.type_id ?? 2;
        const text = {
          1: '胡萝卜',
          2: '包月',
          3: '连续包月',
          4: '包年',
          5: '天',
        };
        const color = {
          1: '#c89932',
          2: '#ffd900',
          3: '#68be8d',
          4: '#00a497',
          5: '#ee827c',
        };
        return h(
          Tag,
          { color: color[values as keyof typeof color] },
          () => text[values as keyof typeof text],
        );
      },
    },
    title: '充值类型',
    width: 100,
  },
  {
    field: 'rule_category_id',
    slots: {
      default: ({ row }) => {
        const text = row.rule_category_id === 2 ? 'IOS' : 'Android';
        const color = row.rule_category_id === 2 ? '#bc64a4' : '#ffec47';
        return h(Badge, { color, text });
      },
    },
    title: '支付平台',
    width: 100,
  },
  {
    field: 'charge_info',
    slots: {
      default: 'charge_info',
    },
    title: '充值信息',
    width: 100,
  },
  {
    field: 'money',
    slots: {
      default: ({ row }) => {
        return `${(row.money / 100).toFixed(2)}元`;
      },
    },
    title: '支付金额',
    width: 100,
  },
  {
    cellRender: {
      name: 'CellInfoItems',
      items: [
        {
          label: '累计次数',
          value: 'user_recharge_count',
        },
        {
          label: '累计金额',
          utilsFormat: (value: number) => `${(value / 100).toFixed(2)}元`,
          value: 'user_recharge_amount',
        },
      ],
    },
    field: 'total',
    title: '累计充值',
    width: 220,
  },
  {
    cellRender: {
      name: 'CellInfoItems',
      items: [
        {
          label: 'ID',
          value: 'rule_id',
        },
        {
          label: '描述',
          value: 'rule.description',
        },
      ],
    },
    field: 'rule_description',
    title: '充值规则',
    width: 200,
  },
  {
    field: 'remark',
    title: '备注信息',
    width: 180,
  },
] as VxeGridProps['columns'];
