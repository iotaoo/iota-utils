# 数组 array

数组分块、去重、查找、分组、排序与差异比较。

## arrChunk

将数组按指定大小分块。

```ts
arrChunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
arrChunk([1, 2, 3], 2, { fillRemaining: true, fillValue: 0 }); // [[1, 2], [3, 0]]
```

`size` 必须是正整数；`fillRemaining` 为 `true` 且提供 `fillValue` 时最后一组才会补齐。

## uniqueBy

按指定键去重，返回新数组。`uniqBy`、`uniqueArrayByProperty` 是弃用别名。

```ts
uniqueBy([{ id: 1 }, { id: 1 }, { id: 2 }], "id");
// [{ id: 1 }, { id: 2 }]
```

## removeNullish

移除 `null` / `undefined`，保留 `0`、`""`、`false` 等假值。

```ts
removeNullish([0, null, undefined, "", false]); // [0, "", false]
```

## findByKey / filterByKeys

```ts
findByKey([{ id: 1, name: "A" }], 2, "name"); // undefined
filterByKeys([{ id: 1 }, { id: 2 }, { id: 3 }], [1, 3]); // [{ id: 1 }, { id: 3 }]
```

## groupBy / sortBy / toMap

```ts
groupBy([{ t: "a" }, { t: "b" }, { t: "a" }], "t");
// { a: [{ t: "a" }, { t: "a" }], b: [{ t: "b" }] }

sortBy([{ n: 2 }, { n: 1 }], "asc", "n"); // [{ n: 1 }, { n: 2 }]
toMap([{ id: 1, name: "A" }], "id"); // Map { 1 => { id: 1, name: "A" } }
```

## diffArray

默认返回 key 值，`full: true` 时返回完整对象。

```ts
diffArray([{ id: 1 }, { id: 2 }], [{ id: 1 }], { full: true });
// { added: [], deleted: [{ id: 2 }] }
```

## 在线运行

<Playground title="数组工具" :code="`const users = [
  { id: 1, name: 'Ann', dept: 'IT' },
  { id: 2, name: 'Bob', dept: 'HR' },
  { id: 3, name: 'Cid', dept: 'IT' },
];
return {
  unique: uniqueBy(users, 'dept'),
  grouped: groupBy(users, 'dept'),
  sorted: sortBy(users, 'desc', 'id'),
  diff: diffArray(users, [{ id: 1 }]),
};`" />
