import { createApp, watchEffect } from 'vue';

import { registerAccessDirective } from '@vben/access';
import { initTippy, registerLoadingDirective } from '@vben/common-ui';
import { MotionPlugin } from '@vben/plugins/motion';
import { preferences } from '@vben/preferences';
import { initStores, useAccessStore } from '@vben/stores';
import '@vben/styles';
import '@vben/styles/antd';

import { VueQueryPlugin } from '@tanstack/vue-query';
import { useTitle } from '@vueuse/core';
import Cookies from 'js-cookie';
import ColorPicker from 'vue3-colorpicker';

import { $t, setupI18n } from '#/locales';
import { router } from '#/router';

import { initComponentAdapter } from './adapter/component';
import App from './app.vue';

import 'vue3-colorpicker/style.css';

/**
 * 初始化跨标签页token同步
 */
function initCrossTabTokenSync() {
  const accessStore = useAccessStore();

  // 监听storage事件
  const handleStorageChange = (e: StorageEvent) => {
    if (e.key === 'vben_token_sync' && e.newValue) {
      try {
        const syncData = JSON.parse(e.newValue);
        if (
          syncData.type === 'TOKEN_CHANGE' && // 处理来自其他标签页的token变化
          accessStore.accessToken !== syncData.token
        ) {
          accessStore.setAccessToken(syncData.token);

          // 同步更新Cookies
          if (syncData.token) {
            Cookies.set('accessToken', syncData.token, { domain: 'mixs.cn' });
          } else {
            Cookies.remove('accessToken', { domain: 'mixs.cn' });
            // 如果token被清空，说明用户在其他标签页退出了登录
            accessStore.setLoginExpired(true);
            // 跳转到登录页
            router.replace('/auth/login');
          }
        }
      } catch (error) {
        console.error('Failed to parse token sync data:', error);
      }
    }
  };

  window.addEventListener('storage', handleStorageChange);

  return () => {
    window.removeEventListener('storage', handleStorageChange);
  };
}

async function bootstrap(namespace: string) {
  // 初始化组件适配器
  await initComponentAdapter();

  // // 设置弹窗的默认配置
  // setDefaultModalProps({
  //   fullscreenButton: false,
  // });
  // // 设置抽屉的默认配置
  // setDefaultDrawerProps({
  //   // zIndex: 1020,
  // });

  const app = createApp(App);

  // 注册v-loading指令
  registerLoadingDirective(app, {
    loading: 'loading', // 在这里可以自定义指令名称，也可以明确提供false表示不注册这个指令
    spinning: 'spinning',
  });

  // 国际化 i18n 配置
  await setupI18n(app);

  // 配置 pinia-tore
  await initStores(app, { namespace });

  // 初始化跨标签页token同步
  const cleanupCrossTabSync = initCrossTabTokenSync();

  // 安装颜色选择器
  app.use(ColorPicker);

  // 安装权限指令
  registerAccessDirective(app);

  // 初始化 tippy
  initTippy(app);

  // 配置路由及路由守卫
  app.use(router);

  // 配置@tanstack/vue-query
  app.use(VueQueryPlugin);

  // 配置Motion插件
  app.use(MotionPlugin);

  // 动态更新标题
  watchEffect(() => {
    if (preferences.app.dynamicTitle) {
      const routeTitle = router.currentRoute.value.meta?.title;
      const pageTitle =
        (routeTitle ? `${$t(routeTitle)} - ` : '') + preferences.app.name;
      useTitle(pageTitle);
    }
  });

  app.mount('#app');

  // 应用卸载时清理事件监听器
  app.unmount = () => {
    cleanupCrossTabSync();
    app.unmount();
  };
}

export { bootstrap };
