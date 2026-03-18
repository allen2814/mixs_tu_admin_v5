import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:layout-dashboard',
      order: -1,
      title: $t('page.app.app'),
    },
    name: 'App',
    path: '/app',
    children: [
      {
        name: 'AppVersion',
        path: 'version',
        component: () => import('#/views/app/appVersion/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appVersion'),
        },
      },
      {
        name: 'AppNotify',
        path: 'notify',
        component: () => import('#/views/app/appNotify/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appNotify'),
        },
      },
      {
        name: 'AppSensitive',
        path: 'sensitive',
        component: () => import('#/views/app/appSensitive/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appSensitive'),
        },
      },
      {
        name: 'AppActivity',
        path: 'activity',
        component: () => import('#/views/app/appActivity/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appActivity'),
        },
      },
      {
        name: 'AppRule',
        path: 'rule',
        component: () => import('#/views/app/appRule/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appRule'),
        },
      },
      {
        name: 'AppAward',
        path: 'award',
        component: () => import('#/views/app/appAward/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appAward'),
        },
      },
      {
        name: 'AppCustomer',
        path: 'customer',
        component: () => import('#/views/app/appCustomer/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: '客服管理',
        },
      },
      {
        name: 'AppRules',
        path: 'rules',
        component: () => import('#/views/app/appRules/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: '规则配置',
        },
      },
      {
        name: 'AppRulesConfig',
        path: 'rules-config',
        component: () => import('#/views/app/appRulesConfig/index.vue'),
        meta: {
          icon: 'lucide:credit-card',
          title: '模板配置',
        },
      },
      {
        name: 'AppRulesDetail',
        path: 'rules-detail',
        component: () =>
          import('#/views/app/appRulesConfig/component/configDetail.vue'),
        meta: {
          hideInMenu: true,
          icon: 'lucide:credit-card',
          title: '充值详情',
        },
      },
      {
        name: 'AppDecorate',
        path: 'decorate',
        component: () => import('#/views/app/appDecorate/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: '装扮管理',
        },
      },
      {
        name: 'AppWallpaperCategory',
        path: 'wallpaper-category',
        component: () => import('#/views/app/appWallpaperCategory/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appWallpaperCategory'),
        },
      },
      {
        name: 'AppWallpaper',
        path: 'wallpaper',
        component: () => import('#/views/app/appWallpaper/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appWallpaper'),
        },
      },
      {
        name: 'AppRingtoneCategory',
        path: 'ringtone-category',
        component: () => import('#/views/app/appRingtoneCategory/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appRingtoneCategory'),
        },
      },
      {
        name: 'AppRingtone',
        path: 'ringtone',
        component: () => import('#/views/app/appRingtone/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appRingtone'),
        },
      },
      {
        name: 'AppPopup',
        path: 'popup',
        component: () => import('#/views/app/appPopup/index.vue'),
        meta: {
          icon: 'lucide:area-chart',
          title: $t('page.app.appPopup'),
        },
      },
    ],
  },
];

export default routes;
