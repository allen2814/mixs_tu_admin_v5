import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:layout-dashboard',
      order: -1,
      title: $t('page.system.system'),
    },
    name: 'System',
    path: '/system',
    children: [
      {
        name: 'SystemAttachment',
        path: 'attachment',
        component: () => import('#/views/system/systemAttachment/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.system.systemAttachment'),
        },
      },
      {
        name: 'SystemNotify',
        path: 'notify',
        component: () => import('#/views/system/systemNotify/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.system.systemNotify'),
        },
      },
      {
        name: 'SystemCrontab',
        path: 'crontab',
        component: () => import('#/views/system/systemCrontab/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.system.systemCrontab'),
        },
      },
      {
        name: 'SystemCode',
        path: 'code',
        component: () => import('#/views/system/systemCode/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.system.systemCode'),
        },
      },
      {
        name: 'SystemRedeem',
        path: 'redeem',
        component: () => import('#/views/system/systemRedeem/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.system.systemRedeem'),
        },
      },
    ],
  },
];

export default routes;
