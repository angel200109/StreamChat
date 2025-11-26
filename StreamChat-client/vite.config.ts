import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { ArcoResolver } from 'unplugin-vue-components/resolvers';

// 移除移动端相关依赖，改用Arco Design主题配置
// https://vite.dev/config/

export default defineConfig({
  base: "./",
  plugins: [
    vue(),
    AutoImport({
      resolvers: [
        ArcoResolver({
          importStyle: false
        })
      ]
    }),
    Components({
      resolvers: [
        ArcoResolver({
          sideEffect: true
        })
      ]
    })
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
  css: {
    preprocessorOptions: {
      less: {
        modifyVars: {
          // Arco Design主题定制
          'arcoblue-6': '#165DFF',
          'primary-6': '#165DFF',
          'border-radius-medium': '8px',
          'border-radius-small': '6px',
          'color-bg-2': '#ffffff',
          'color-bg-1': '#f7f8fa'
        },
        javascriptEnabled: true
      }
    }
  },
  server: {
    host: "localhost",
    port: 8080,
    open: true,
  },
});
