import { defineConfig } from '@vben/vite-config';

export default defineConfig(async () => {
  return {
    application: {},
    vite: {
      server: {
        open: true,
        proxy: {
          '/basic-api/behavior': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/basic-api/, ''),
            target: 'http://121.40.198.105:10011',
            ws: true,
          },
          // 测试环境
          // '/basic-api/behavior': {
          //   changeOrigin: true,
          //   rewrite: (path) => path.replace(/^\/basic-api/, ''),
          //   target: 'http://121.40.198.105:10010',
          //   ws: true,
          // },
          // eslint-disable-next-line perfectionist/sort-objects
          '/basic-api': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/basic-api/, ''),
            target: 'http://dev.manage.mixs.cn/basic-api',
            ws: true,
          },
        },
      },
    },
  };
}) as any;
