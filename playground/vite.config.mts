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
            rewrite: (path) => path.replace(/^\/basic-api\/behavior/, ''),
            target: 'http://192.168.8.79:9006/behavior',
            ws: true,
          },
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
