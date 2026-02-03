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
        path: 'story',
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
        name: 'StoryBookList',
        path: 'book-list',
        component: () => import('#/views/story/storyBookList/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.story.storyBookList'),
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
      {
        name: 'StorySaving',
        path: 'saving',
        component: () => import('#/views/story/storySaving/index.vue'),
        meta: {
          hideInMenu: true,
          icon: 'lucide:area-chart',
          title: '明细',
        },
      },
      {
        name: 'StoryWithdraw',
        path: 'withdraw',
        component: () => import('#/views/story/storyWithdraw/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: '创作者打款',
        },
      },
    ],
  },
];

export default routes;
