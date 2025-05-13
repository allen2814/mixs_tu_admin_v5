import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:layout-dashboard',
      order: -1,
      title: $t('page.permission.permission'),
    },
    name: 'Permission',
    path: '/permission',
    children: [
      {
        name: 'PermissionUser',
        path: 'user',
        component: () => import('#/views/permission/permissionUser/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.permission.permissionUser'),
        },
      },
      {
        name: 'PermissionRole',
        path: 'role',
        component: () => import('#/views/permission/permissionRole/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.permission.permissionRole'),
        },
      },
      {
        name: 'PermissionDept',
        path: 'dept',
        component: () => import('#/views/permission/permissionDept/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.permission.permissionDept'),
        },
      },
      {
        name: 'PermissionMenu',
        path: 'menu',
        component: () =>
          import('#/views/permission/permissionMenu/tableItem.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.permission.permissionMenu'),
        },
      },
      {
        name: 'PermissionPost',
        path: 'post',
        component: () => import('#/views/permission/permissionPost/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.permission.permissionPost'),
        },
      },
    ],
  },
];

export default routes;
