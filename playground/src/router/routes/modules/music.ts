import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:layout-dashboard',
      order: -1,
      title: $t('page.music.music'),
    },
    name: 'Music',
    path: '/music',
    children: [
      {
        name: 'MusicMusic',
        path: '/music',
        component: () => import('#/views/album/albumAlbum/index.vue'),
        meta: {
          affixTab: true,
          icon: 'lucide:area-chart',
          title: $t('page.music.musicMusic'),
        },
      },
    ],
  },
];

export default routes;
