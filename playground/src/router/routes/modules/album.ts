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
        path: 'sort',
        component: () => import('#/views/album/albumSort/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.album.albumSort'),
        },
      },
      {
        name: 'AlbumComment',
        path: 'comment',
        component: () => import('#/views/album/albumComment/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.album.albumComment'),
        },
      },
      {
        name: 'AlbumCommentLibrary',
        path: 'comment/library',
        component: () => import('#/views/album/albumCommentLibrary/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.album.albumCommentLibrary'),
        },
      },
      {
        name: 'AlbumBarrage',
        path: 'barrage',
        component: () => import('#/views/album/albumBarrage/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.album.albumBarrage'),
        },
      },
      {
        name: 'AlbumGroup',
        path: 'group',
        component: () => import('#/views/album/albumGroup/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.album.albumGroup'),
        },
      },
      {
        name: 'AlbumCv',
        path: 'cv',
        component: () => import('#/views/album/albumCv/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.album.albumCv'),
        },
      },
      {
        name: 'AlbumTeam',
        path: 'team',
        component: () => import('#/views/album/albumTeam/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.album.albumTeam'),
        },
      },
      {
        name: 'AlbumConsume',
        path: 'consume',
        component: () => import('#/views/album/albumConsume/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.album.albumConsume'),
        },
      },
      {
        name: 'AlbumRank',
        path: 'rank',
        component: () => import('#/views/album/albumRank/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.album.albumRank'),
        },
      },
      // {
      //   name: 'AlbumSurge',
      //   path: 'surge',
      //   component: () => import('#/views/album/albumSurge/index.vue'),
      //   meta: {
      //     icon: 'lucide:area-chart',
      //     title: $t('page.album.albumSurge'),
      //   },
      // },
      {
        name: 'AlbumCvtheater',
        path: 'cvtheater',
        component: () => import('#/views/album/albumCvtheater/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.album.albumCvtheater'),
        },
      },
      {
        name: 'AlbumFeatured',
        path: 'featured',
        component: () => import('#/views/album/albumFeatured/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.album.albumFeatured'),
        },
      },
      {
        name: 'AlbumHeat',
        path: 'heat',
        component: () => import('#/views/album/albumHeat/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.album.albumHeat'),
        },
      },
    ],
  },
];

export default routes;
