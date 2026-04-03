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
    ],
  },
];

export default routes;
