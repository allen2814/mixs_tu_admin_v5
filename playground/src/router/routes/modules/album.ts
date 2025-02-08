import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:layout-dashboard',
      order: -1,
      title: $t('page.album.album'),
    },
    name: 'Album',
    path: '/album',
    children: [
      {
        name: 'AlbumAlbum',
        path: '/album',
        component: () => import('#/views/album/albumAlbum/index.vue'),
        meta: {
          affixTab: true,
          icon: 'lucide:area-chart',
          title: $t('page.album.albumAlbum'),
        },
      },
      {
        name: 'AlbumSort',
        path: '/sort',
        component: () => import('#/views/album/albumSort/index.vue'),
        meta: {
          affixTab: true,
          icon: 'lucide:area-chart',
          title: $t('page.album.albumSort'),
        },
      },
      {
        name: 'AlbumComment',
        path: '/comment',
        component: () => import('#/views/album/albumComment/index.vue'),
        meta: {
          affixTab: true,
          icon: 'lucide:area-chart',
          title: $t('page.album.albumComment'),
        },
      },
      {
        name: 'AlbumCommentLibrary',
        path: '/comment/library',
        component: () => import('#/views/album/albumCommentLibrary/index.vue'),
        meta: {
          affixTab: true,
          icon: 'lucide:area-chart',
          title: $t('page.album.albumCommentLibrary'),
        },
      },
    ],
  },
];

export default routes;
