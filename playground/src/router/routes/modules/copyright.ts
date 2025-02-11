import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:layout-dashboard',
      order: -1,
      title: $t('page.copyright.copyright'),
    },
    name: 'Copyright',
    path: '/copyright',
    children: [
      {
        name: 'CopyrightAlbum',
        path: 'album',
        component: () => import('#/views/copyright/copyrightAlbum/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.copyright.copyrightAlbum'),
        },
      },
      {
        name: 'CopyrightStory',
        path: 'story',
        component: () => import('#/views/copyright/copyrightStory/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.copyright.copyrightStory'),
        },
      },
      {
        name: 'CopyrightRec',
        path: 'music',
        component: () => import('#/views/copyright/copyrightMusic/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.copyright.copyrightMusic'),
        },
      },
    ],
  },
];

export default routes;
