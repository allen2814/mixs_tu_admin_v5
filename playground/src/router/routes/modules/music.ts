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
        path: 'music',
        component: () => import('#/views/music/musicMusic/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.music.musicMusic'),
        },
      },
      {
        name: 'MusicAlbum',
        path: 'album',
        component: () => import('#/views/music/musicAlbum/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.music.musicAlbum'),
        },
      },
      {
        name: 'MusicRec',
        path: 'rec',
        component: () => import('#/views/music/musicRec/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.music.musicRec'),
        },
      },
    ],
  },
];

export default routes;
