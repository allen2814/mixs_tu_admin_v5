import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:layout-dashboard',
      order: -1,
      title: $t('page.story.story'),
    },
    name: 'Story',
    path: '/story',
    children: [
      {
        name: 'StoryStory',
        path: '/story',
        component: () => import('#/views/album/albumAlbum/index.vue'),
        meta: {
          affixTab: true,
          icon: 'lucide:area-chart',
          title: $t('page.story.storyStory'),
        },
      },
    ],
  },
];

export default routes;
