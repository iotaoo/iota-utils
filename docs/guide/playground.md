# 运行时演示说明

本站点不只是静态文档——每个示例都是一个**真实的、可编辑的代码运行器**。

## VitePress 能不能直接跑运行时？

**可以，但要区分两类能力。**

### 1. Vue 组件层面：原生支持

VitePress 会把每个 Markdown 文件编译成 Vue 单文件组件，因此你可以直接在 `.md` 里写 `<script setup>`、使用插值、响应式变量和任意 Vue 组件。本站点把这个能力封装成了 `Playground` 组件：

- 页面里的代码框内容可以修改
- 点击「运行」后，代码会在浏览器中真实执行
- 库的**全部导出函数**已注入执行环境，可以直接按名字调用
- 支持 `async`，可以用 `await`

::: tip 试试看
把下面示例里的数组改一改，再点「运行」。
:::

<Playground title="数组分块" :code="`return arrChunk([1, 2, 3, 4, 5], 2);`" />

<Playground title="分组与排序" :code="`const users = [{ name: 'Ann', age: 30 }, { name: 'Bob', age: 20 }];
return { grouped: groupBy(users, 'name'), sorted: sortBy(users, 'asc', 'age') };`" />

<Playground title="异步错误处理" :code="`const [err, data] = await catchError(async () => {
  return Promise.resolve('ok');
});
return { err, data };`" />

### 2. 库函数层面：取决于函数是否依赖浏览器 API

| 类别 | 函数举例 | 能否在文档里直接跑 | 说明 |
| --- | --- | --- | --- |
| 纯函数 | `arrChunk`、`groupBy`、`flattenObject`、`toFlatTree`、`generateUUID`、`catchError` | ✅ 能 | 不碰 DOM / BOM，SSR 与浏览器都能执行 |
| 浏览器 API | `setLocalStorage`、`downFile`、`uploadSlice`、`watermark.set`、`copyText` | ⚠️ 需客户端 | 构建时 VitePress 会在 Node 里做 SSR 预渲染，直接访问 `window`/`document` 会报错 |

对于第二类，VitePress 提供了标准的规避方式：

- 用 `<ClientOnly>` 包裹组件，使其只在浏览器端渲染
- 把浏览器 API 调用放到 `onMounted` 里
- 用 `defineClientComponent` 动态导入

本项目的 `Playground` 组件只做纯粹的 `new Function` 执行，且在用户点击时才运行，因此不会在 SSR 阶段触碰浏览器 API；但当你在代码框里调用 `setLocalStorage` 之类函数时，因为点击发生在浏览器，依然可以正常运行。

## 结论

> VitePress 本身是**静态站点生成器**，产物是静态 HTML/JS，不提供服务端运行时；
> 但它基于 Vue，**文档页面天然就是一个可运行的前端应用**——配合本项目的 `Playground` 组件，你可以在文档里直接调用库的真实函数并看到结果，无需额外的 playground 服务。

需要演示副作用型函数（例如下载文件、加水印）时，直接在代码框里调用即可，但要注意它们会真实操作当前页面。
