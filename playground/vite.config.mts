import { defineConfig } from '@vben/vite-config';

export default defineConfig(async () => {
  return {
    application: {},
    vite: {
      server: {
        open: true,
        proxy: {
          '/basic-api': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/basic-api/, ''),
            target: 'http://manage.mixs.cn/basic-api',
            ws: true,
          },
        },
      },
    },
  };
}) as any;
