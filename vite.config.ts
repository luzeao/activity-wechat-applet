import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

// https://vitejs.dev/config/
export default defineConfig({
  css: {
    preprocessorOptions: {
      sass: {
        api: 'modern', // 或者 'modern-compiler'
      },
    },
  },
  build: {
    // 开发阶段启用源码映射：https://uniapp.dcloud.net.cn/tutorial/migration-to-vue3.html#需主动开启-sourcemap
    sourcemap: process.env.NODE_ENV === 'development',
  },
  plugins: [uni()],
  // vite服务器配置
  server: {
    // 代码配置
    proxy: {
      // 源地址：https://m.douyu.com/api/home/mix
      // 识别信息
      '/api': {
        // 源地址 域名或者 接口的公共部分
        target: 'http://47.100.82.115:8003',
        // 是否改变域名
        changeOrigin: true,
        // 路径重写
        rewrite: (path) => {
          // 将识别标识再替换到  组合成完整的接口地址
          return path.replace(/^\/api/, '')
        },
      },
    },
  },
})
