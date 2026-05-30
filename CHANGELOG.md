# 更新日志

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

