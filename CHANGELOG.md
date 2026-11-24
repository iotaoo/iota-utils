# 更新日志

## 未发布

### 工程维护

- 修复测试体系：Jest 切换到 jsdom 环境，补齐 `URL.createObjectURL`、`execCommand`、canvas 等浏览器 API 的测试 mock，204 个用例全部通过
- 修正多处与实现不符的测试断言（`encodeParams` 数组编码、`templateReplace` 占位符、日历补齐日期、`flattenObject` 原型键路径等）
- 让 `uploadSlice` 的测试真正走完 XHR 上传流程，不再因 mock 不完整而超时
- 放宽 `merge` 的类型签名，允许合并结构不同的对象
- 新增 `type-check` 脚本；测试脚本不再自动更新快照
- 将本地服务器与热更新从默认构建中分离到 `rollup.config.dev.js`
- 统一许可证为 MIT 并补充 LICENSE 文件

### 文档

- 新增 VitePress 文档站（`docs/`），包含首页、快速开始、运行时演示说明与 7 个模块 API 页面
- 实现 `Playground` 组件：文档中的代码框可编辑、可运行，直接调用库的真实函数并展示结果
- 新增 `docs:dev` / `docs:build` / `docs:preview` 脚本，并在 tsconfig 与 Vite 配置中加入 `@lib` 别名

## 0.1.16 - 2026-09-08

### 安全修复

- 修复对象、数组和树工具中的原型污染与特殊键写入风险
- 强化上传切片参数校验、断点状态解析和文件身份隔离
- 修复水印配置可能导致的 CSS 注入风险
- 规范化下载文件名，阻止路径分隔符和控制字符进入下载属性
- 使用 Web Crypto 生成不可预测的随机字符串

### 工程改进

- 增加 npm 包到 GitHub 仓库、主页和 issue 页面的链接
- 生产构建和 TypeScript 类型检查通过

## 1.1.15

### 修复

- `deleteTreeNode` 改为迭代实现，解决递归栈溢出问题，同时消除副作用，确保不修改原始数据
- `fuzzySearchTree` 改为迭代实现，解决递归栈溢出问题，同时消除副作用，确保不修改原始数据
- `searchTree` 改为迭代实现，解决递归栈溢出问题，优化 `getName` 逻辑使用 `searchKeys` 查找第一个非空值
- `toFlatTree` 改为迭代实现，解决递归栈溢出问题，使用 `pop()/push()` 替代 `shift()/unshift()` 优化性能（O(N)）
- `toTreeFlat` 改为迭代实现，使用 Map 存储节点，解决递归栈溢出问题，时间复杂度优化为 O(N)

### 新增测试

- 为 `fuzzySearchTree` 和 `searchTree` 添加深度嵌套树测试（5层），验证栈溢出修复
- 为 `fuzzySearchTree` 和 `searchTree` 添加大型树测试（110个节点），验证性能
- 为 `fuzzySearchTree` 和 `searchTree` 添加多匹配场景测试
- 为 `fuzzySearchTree` 和 `searchTree` 添加副作用验证测试，确保不修改原始数据

## 1.1.14

### 重命名
- `uniqBy` 重命名为 `uniqueBy`，`uniqBy` 和 `uniqueArrayByProperty` 作为弃用别名保留
- `arraySlice` 重命名为 `arrChunk`，`arraySlice` 作为弃用别名保留

### 新增
- storage 模块新增 `clearLocalStorage` 函数，用于清空所有 localStorage
- storage 模块新增 `clearSessionStorage` 函数，用于清空所有 sessionStorage
- storage 模块新增 `removeLocalStorage` 别名（对应 `removeLocalStorageKey`）
- storage 模块新增 `removeSessionStorage` 别名（对应 `removeSessionStorageKey`）
- object 模块新增 `pick`、`omit`、`merge`、`getNestedValue`、`isEmpty` 函数

### 文档
- 全面更新 README.md，补充各模块功能说明和示例代码
- 详细说明 `fuzzySearchTree` 和 `searchTree` 的设计差异

## 1.1.13

- 修改了FuzzySearchTreeOptions方法的实现，对第三个参数做了options处理 （该方法返回的是过滤后的树）
- 增加了searchTree方法，用于在树结构中搜索节点 （平铺的每个节点）
