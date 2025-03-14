import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:layout-dashboard',
      order: -1,
      title: $t('page.community.community'),
    },
    name: 'Community',
    path: '/community',
    children: [
      {
        name: 'CommunityTopic',
        path: 'topic',
        component: () => import('#/views/community/communityTopic/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.community.communityTopic'),
        },
      },
      {
        name: 'CommunityTopicComment',
        path: 'topicComment',
        component: () =>
          import('#/views/community/communityTopicComment/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.community.communityTopicComment'),
        },
      },
    ],
  },
];

export default routes;
