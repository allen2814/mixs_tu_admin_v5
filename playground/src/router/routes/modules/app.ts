import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:layout-dashboard',
      order: -1,
      title: $t('page.app.app'),
    },
    name: 'App',
    path: '/app',
    children: [
      {
        name: 'AppVersion',
        path: 'version',
        component: () => import('#/views/app/appVersion/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appVersion'),
        },
      },
      {
        name: 'AppNotify',
        path: 'notify',
        component: () => import('#/views/app/appNotify/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appNotify'),
        },
      },
      {
        name: 'AppSensitive',
        path: 'sensitive',
        component: () => import('#/views/app/appSensitive/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appSensitive'),
        },
      },
      {
        name: 'AppActivity',
        path: 'activity',
        component: () => import('#/views/app/appActivity/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appActivity'),
        },
      },
      {
        name: 'AppRule',
        path: 'rule',
        component: () => import('#/views/app/appRule/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appRule'),
        },
      },
      {
        name: 'AppConsume',
        path: 'consume',
        component: () => import('#/views/app/appConsume/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appConsume'),
        },
      },
      {
        name: 'AppAward',
        path: 'award',
        component: () => import('#/views/app/appAward/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appAward'),
        },
      },
    ],
  },
];

export default routes;
