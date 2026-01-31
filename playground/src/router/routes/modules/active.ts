import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:gift',
      order: 0,
      title: $t('page.active.active'),
    },
    name: 'Active',
    path: '/active',
    children: [
      {
        name: 'ActiveQuestion',
        path: 'question',
        component: () => import('#/views/active/activeQuestion/index.vue'),
        meta: {
          icon: 'lucide:help-circle',
          title: $t('page.active.activeQuestion'),
        },
      },
    ],
  },
];

export default routes;
