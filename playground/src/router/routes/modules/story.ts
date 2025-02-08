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
        component: () => import('#/views/story/storyStory/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.story.storyStory'),
        },
      },
      {
        name: 'StorySort',
        path: 'sort',
        component: () => import('#/views/story/storySort/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.story.storySort'),
        },
      },
      {
        name: 'StoryComment',
        path: 'comment',
        component: () => import('#/views/story/storyComment/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.story.storyComment'),
        },
      },
    ],
  },
];

export default routes;
