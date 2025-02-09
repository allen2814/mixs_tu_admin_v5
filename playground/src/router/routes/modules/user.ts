import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:layout-dashboard',
      order: -1,
      title: $t('page.user.user'),
    },
    name: 'User',
    path: '/user',
    children: [
      {
        name: 'UserUser',
        path: '/user',
        component: () => import('#/views/user/userUser/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.user.userUser'),
        },
      },
      {
        name: 'UserFeedback',
        path: 'feedback',
        component: () => import('#/views/user/userFeedback/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.user.userFeedback'),
        },
      },
    ],
  },
];

export default routes;
