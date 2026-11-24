# 树结构 tree

树与扁平结构互转、节点查找、搜索和删除。所有相关函数均为迭代实现，避免深层嵌套导致的栈溢出，且不修改原始数据。

## toFlatTree / toTreeFlat

```ts
toFlatTree([{ id: "1", title: "Root", children: [{ id: "1-1", title: "Child" }] }]);
// [
//   { id: "1", title: "Root", parentId: "root" },
//   { id: "1-1", title: "Child", parentId: "1" }
// ]

toTreeFlat([
  { id: "1", parentId: null, title: "Root" },
  { id: "1-1", parentId: "1", title: "Child" },
], null);
```

`toFlatTree` 的第二个参数可指定根节点的 `parentId`，默认是 `"root"`。

## findTreeNode / deleteTreeNode

默认按 `id` 匹配，可传第三个参数指定键名。

```ts
findTreeNode(tree, "1-1");
deleteTreeNode(tree, "1-1"); // 返回新数组，不修改原数据
```

## fuzzySearchTree / searchTree

| 函数 | 返回 | 保留层级 | 场景 |
| --- | --- | --- | --- |
| `fuzzySearchTree` | 树结构 | 是 | 树组件搜索过滤 |
| `searchTree` | 平铺数组（含 `fullPath`） | 否 | 搜索结果列表 |

```ts
fuzzySearchTree(tree, "Child", { labelKey: "title", childrenKey: "children" });
searchTree(tree, "Child", { nameKey: "title", buildFullPath: true });
```

## deepClone

递归深拷贝，原型键会作为普通数据属性保留，不会污染原型。

## 在线运行

<Playground title="树工具" :code="`const tree = [
  { id: '1', title: 'Root', children: [
    { id: '1-1', title: 'Child One' },
    { id: '1-2', title: 'Child Two' },
  ]},
];
return {
  flat: toFlatTree(tree),
  found: findTreeNode(tree, '1-2'),
  fuzzy: fuzzySearchTree(tree, 'One'),
  searched: searchTree(tree, 'Child', { nameKey: 'title', buildFullPath: true }),
  removed: deleteTreeNode(tree, '1-1'),
};`" />
