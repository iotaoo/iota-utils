---
layout: home

hero:
  name: iota-utools
  text: 轻量、可靠的 TypeScript 工具函数库
  tagline: 数组 · 对象 · 树 · 存储 · 上传下载 · 通用工具
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 在线运行示例
      link: /guide/playground

features:
  - icon: 🧩
    title: 模块化按需引入
    details: 11 个独立模块，preserveModules 构建，只打包你用到的函数。
  - icon: 🔒
    title: 类型安全
    details: 完整的 TypeScript 类型定义，strict 模式编译。
  - icon: ▶️
    title: 文档即运行时
    details: 文档页面内置可编辑代码框，直接调用库的真实函数并查看结果。
  - icon: 🛡️
    title: 安全加固
    details: 原型污染防护、CSS 注入防护、文件名规范化与 Web Crypto 随机源。
---

## 安装

```bash
npm install iota-utools
```

## 一行体验

```ts
import { getTypeof, arrChunk } from "iota-utools";

getTypeof([]);            // 'array'
arrChunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
```

想直接改代码看结果？前往 [运行时演示](/guide/playground)。
