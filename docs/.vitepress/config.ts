import { defineConfig } from "vitepress";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  title: "iota-utools",
  description: "TypeScript 工具函数库 — 数组、对象、树、存储、上传下载等",
  base: "/iota-utils/",
  vite: {
    resolve: {
      alias: {
        "@lib": fileURLToPath(new URL("../../src", import.meta.url)),
      },
    },
  },
  themeConfig: {
    nav: [
      { text: "首页", link: "/" },
      { text: "指南", link: "/guide/getting-started" },
      { text: "运行时演示", link: "/guide/playground" },
    ],
    sidebar: [
      {
        text: "指南",
        items: [
          { text: "快速开始", link: "/guide/getting-started" },
          { text: "运行时演示说明", link: "/guide/playground" },
        ],
      },
      {
        text: "API",
        items: [
          { text: "数组 array", link: "/api/array" },
          { text: "对象 object", link: "/api/object" },
          { text: "字符串 string", link: "/api/string" },
          { text: "树结构 tree", link: "/api/tree" },
          { text: "类型与通用 utools", link: "/api/utools" },
          { text: "日期 date", link: "/api/date" },
          { text: "UUID", link: "/api/uuid" },
        ],
      },
    ],
    socialLinks: [{ icon: "github", link: "https://github.com/iotaoo/iota-utils" }],
    footer: {
      message: "MIT License · iota-utools",
    },
    search: { provider: "local" },
  },
});
