import { defineConfig } from '@vben/vite-config';

export default defineConfig(async () => {
  return {
    application: {},
    vite: {
      server: {
        open: true, // 项目启动后，自动打开
        proxy: {
          '/basic-api': {
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/basic-api/, ''),
            target: 'http://dev.manage.xiread.cn/basic-api',
            ws: true,
          },
        },
      },
    },
  };
});
