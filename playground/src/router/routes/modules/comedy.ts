import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:film',
      order: 20,
      title: '漫剧',
    },
    name: 'Comedy',
    path: '/comedy',
    children: [
      {
        name: 'ComedyCategory',
        path: 'category',
        component: () => import('#/views/comedy/comedyCategory/index.vue'),
        meta: {
          icon: 'lucide:folder-tree',
          title: '分类管理',
        },
      },
      {
        name: 'ComedyList',
        path: 'list',
        component: () => import('#/views/comedy/comedyList/index.vue'),
        meta: {
          icon: 'lucide:list-video',
          title: '漫剧列表',
        },
      },
      {
        name: 'ComedyBarrage',
        path: 'barrage',
        component: () => import('#/views/comedy/comedyBarrage/index.vue'),
        meta: {
          icon: 'lucide:message-square-text',
          title: '弹幕管理',
        },
      },
      {
        name: 'ComedyComment',
        path: 'comment',
        component: () => import('#/views/comedy/comedyComment/index.vue'),
        meta: {
          icon: 'lucide:message-circle',
          title: '评论管理',
        },
      },
      {
        name: 'ComedyHeat',
        path: 'heat',
        component: () => import('#/views/comedy/comedyHeat/index.vue'),
        meta: {
          icon: 'lucide:flame',
          title: '热度值',
        },
      },
    ],
  },
];

export default routes;
