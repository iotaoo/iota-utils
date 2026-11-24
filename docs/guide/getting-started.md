# 快速开始

## 安装

::: code-group

```bash [npm]
npm install iota-utools
```

```bash [yarn]
yarn add iota-utools
```

```bash [pnpm]
pnpm add iota-utools
```

:::

## 使用

库同时提供 ESM 与 CJS 产物，并附带完整类型定义：

```ts
import { getTypeof, setLocalStorage, catchError } from "iota-utools";

getTypeof([]); // 'array'

setLocalStorage("user", { name: "John" });

const [err, data] = await catchError(() => fetch("/api/data"));
```

## 功能模块

| 模块 | 说明 |
| --- | --- |
| array | 分块、去重、分组、排序、差异比较 |
| object | 扁平化、pick/omit、深度合并、安全读取 |
| string | 模板替换、URL 参数编解码 |
| tree | 树与扁平结构互转、搜索、查找、删除 |
| utools | 类型判断、异步错误处理、防抖节流、剪贴板 |
| date | 月历生成 |
| uuid | UUID 与随机字符串 |
| storage | localStorage/sessionStorage 封装与监听 |
| down / upload | 文件下载与切片上传 |
| watermark | Canvas 页面水印 |

## 浏览器兼容性

Chrome 60+ · Firefox 55+ · Safari 12+ · Edge 79+

`storage`、`down`、`upload`、`watermark` 与剪贴板相关函数依赖浏览器环境，需在浏览器中调用。
