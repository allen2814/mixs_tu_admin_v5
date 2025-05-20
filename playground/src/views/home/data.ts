import type { WorkbenchProjectItem } from '@vben/common-ui';

export const Items: WorkbenchProjectItem[] = [
  {
    color: '#f6ad49',
    content: '',
    group: '',
    icon: 'solar:wallet-money-outline',
    key: 'estimate',
    title: '今日预计扣费',
  },
  {
    color: '#3fb27f',
    content: '',
    group: '',
    icon: 'solar:money-bag-broken',
    key: 'estimate_total',
    title: '未来30天预计扣费',
  },
  {
    color: '#e18525',
    content: '',
    group: '',
    icon: 'ri:money-cny-circle-line',
    key: 'vip_money',
    title: '昨日实际扣费',
  },
  {
    color: '#bf0c2c',
    content: '',
    group: '',
    icon: 'icon-park:water-rate',
    key: 'rate',
    title: '昨日扣款成功率',
    unit: '%',
  },
  {
    color: '#00d8ff',
    content: '',
    group: '',
    icon: 'bx:bxl-react',
    key: 'earnings_total',
    title: '当月累计毛利',
  },
  {
    arrayContent: [
      {
        key: 'total',
        label: '总',
        valueContent: '',
      },
      {
        key: 'android',
        label: 'Android',
        valueContent: '',
      },
      {
        key: 'ios',
        label: 'IOS',
        valueContent: '',
      },
    ],
    color: '',
    content: '',
    group: '',
    icon: 'solar:wallet-money-outline',
    title: '连续包月用户数',
  },
  {
    arrayContent: [
      {
        key: 'android_add',
        label: 'Android',
        valueContent: '',
      },
      {
        key: 'ios_add',
        label: 'IOS',
        valueContent: '',
      },
    ],
    color: '#3fb27f',
    content: '',
    group: '',
    icon: 'solar:money-bag-broken',
    title: '昨日新增连续包月',
  },
  {
    arrayContent: [
      {
        key: 'android_lose',
        label: 'Android',
        valueContent: '',
      },
      {
        key: 'ios_lose',
        label: 'IOS',
        valueContent: '',
      },
    ],
    color: '#e18525',
    content: '',
    group: '',
    icon: 'ri:money-cny-circle-line',
    title: '昨日流失连续包月',
  },
  {
    color: '#bf0c2c',
    content: '',
    group: '',
    icon: 'icon-park:water-rate',
    key: 'lost_rate',
    title: '昨日流失率',
    unit: '%',
  },
  {
    arrayContent: [
      {
        key: 'android_month_add',
        label: 'Android',
        valueContent: '',
      },
      {
        key: 'android_month_add',
        label: 'IOS',
        valueContent: '',
      },
    ],
    color: '#00d8ff',
    content: '',
    group: '',
    icon: 'bx:bxl-react',
    title: '较上月新增',
  },
  {
    arrayContent: [
      {
        key: 'total',
        label: '总',
        valueContent: '',
      },
      {
        key: 'svip_android',
        label: 'Android',
        valueContent: '',
      },
      {
        key: 'svip_ios',
        label: 'IOS',
        valueContent: '',
      },
    ],
    color: '#EBD94E',
    content: '',
    group: '',
    icon: 'ion:logo-javascript',
    title: 'SVIP包月用户数',
  },
  {
    arrayContent: [
      {
        key: 'svip_android_add',
        label: 'Android',
        valueContent: '',
      },
      {
        key: 'svip_ios_add',
        label: 'IOS',
        valueContent: '',
      },
    ],
    color: '#EBD94E',
    content: '',
    group: '',
    icon: 'ion:logo-javascript',
    title: '昨日新增SVIP包月',
  },
  {
    arrayContent: [
      {
        key: 'svip_android_lose',
        label: 'Android',
        valueContent: '',
      },
      {
        key: 'svip_ios_lose',
        label: 'IOS',
        valueContent: '',
      },
    ],
    color: '#EBD94E',
    content: '',
    group: '',
    icon: 'ion:logo-javascript',
    title: '昨日流失SVIP包月',
  },
  {
    color: '#EBD94E',
    content: '',
    group: '',
    icon: 'ion:logo-javascript',
    key: 'svip_lost_rate',
    title: 'SVIP昨日流失率',
    unit: '%',
  },
  {
    arrayContent: [
      {
        key: 'svip_android_month_add',
        label: 'Android',
        valueContent: '',
      },
      {
        key: 'svip_ios_month_add',
        label: 'IOS',
        valueContent: '',
      },
    ],
    color: '#EBD94E',
    content: '',
    group: '',
    icon: 'ion:logo-javascript',
    title: 'SVIP较上月新增',
  },
];
